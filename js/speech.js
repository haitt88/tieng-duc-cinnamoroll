/**
 * Speech: TTS (speechSynthesis) + STT (Web Speech API / SpeechRecognition)
 */
const Speech = (() => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  let recognition = null;
  let supported = !!SpeechRecognition;
  let listening = false;
  let onResultCb = null;
  let onErrorCb = null;
  let onEndCb = null;

  function init() {
    if (!supported) return false;
    recognition = new SpeechRecognition();
    recognition.lang = "de-DE";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const results = [];
      for (let i = 0; i < event.results.length; i++) {
        for (let j = 0; j < event.results[i].length; j++) {
          results.push(event.results[i][j].transcript);
        }
      }
      const best = event.results[0][0].transcript;
      if (onResultCb) onResultCb(best, results);
    };

    recognition.onerror = (event) => {
      listening = false;
      if (onErrorCb) onErrorCb(event.error || "error");
    };

    recognition.onend = () => {
      listening = false;
      if (onEndCb) onEndCb();
    };

    return true;
  }

  function isSupported() {
    return supported;
  }

  function isListening() {
    return listening;
  }

  function start({ onResult, onError, onEnd } = {}) {
    if (!supported) {
      if (onError) onError("unsupported");
      return false;
    }
    if (!recognition) init();
    onResultCb = onResult || null;
    onErrorCb = onError || null;
    onEndCb = onEnd || null;
    try {
      recognition.abort();
    } catch (_) { /* ignore */ }
    try {
      recognition.start();
      listening = true;
      return true;
    } catch (e) {
      listening = false;
      if (onError) onError(String(e.message || e));
      return false;
    }
  }

  function stop() {
    if (recognition && listening) {
      try {
        recognition.stop();
      } catch (_) { /* ignore */ }
    }
    listening = false;
  }

  /** Normalize German text for fuzzy compare */
  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // strip combining marks
      .replace(/ä/g, "a")
      .replace(/ö/g, "o")
      .replace(/ü/g, "u")
      .replace(/ß/g, "ss")
      .replace(/ae/g, "a")
      .replace(/oe/g, "o")
      .replace(/ue/g, "u")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Score how well heard matches expected / accept list.
   * Returns { ok: boolean, score: 0-1, level: 'ok'|'mid'|'no' }
   */
  function match(heard, expected, acceptList) {
    const h = normalize(heard);
    if (!h) return { ok: false, score: 0, level: "no" };

    const candidates = [expected, ...(acceptList || [])].map(normalize).filter(Boolean);

    let best = 0;
    for (const c of candidates) {
      if (!c) continue;
      if (h === c) {
        best = 1;
        break;
      }
      if (h.includes(c) || c.includes(h)) {
        best = Math.max(best, 0.9);
        continue;
      }
      // token overlap
      const ht = new Set(h.split(" "));
      const ct = c.split(" ");
      const hit = ct.filter((t) => ht.has(t)).length;
      const ratio = hit / Math.max(ct.length, 1);
      best = Math.max(best, ratio * 0.85);
      // Levenshtein-ish for short words
      if (c.length <= 12 && h.length <= 16) {
        const d = levenshtein(h, c);
        const sim = 1 - d / Math.max(h.length, c.length, 1);
        best = Math.max(best, sim);
      }
    }

    if (best >= 0.72) return { ok: true, score: best, level: "ok" };
    if (best >= 0.45) return { ok: false, score: best, level: "mid" };
    return { ok: false, score: best, level: "no" };
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  /** Text-to-speech in German */
  function speak(text, { rate = 0.85, pitch = 1.05 } = {}) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    u.rate = rate;
    u.pitch = pitch;
    // Prefer a German voice if available
    const voices = window.speechSynthesis.getVoices();
    const de = voices.find((v) => /^de(-|_)/i.test(v.lang)) ||
               voices.find((v) => /german|deutsch/i.test(v.name));
    if (de) u.voice = de;
    window.speechSynthesis.speak(u);
  }

  // Chrome loads voices async
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  init();

  return {
    isSupported,
    isListening,
    start,
    stop,
    speak,
    match,
    normalize
  };
})();
