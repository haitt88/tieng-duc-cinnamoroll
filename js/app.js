/**
 * Tiếng Đức A1 cùng Cinnamoroll — main app logic
 */
(() => {
  "use strict";

  const STORAGE_KEY = "cinnamoroll-deutsch-a1";

  // ---------- State ----------
  const state = {
    currentLektion: 1,
    learnIndex: 0,
    practiceIndex: 0,
    practiceFailCount: 0,
    practicePassed: false,
    testIndex: 0,
    testCorrect: 0,
    testAnswered: false,
    orderPicked: [],
    orderBank: [],
    progress: loadProgress()
  };

  const PRACTICE_SELF_OK_AFTER = 3;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) { /* ignore */ }
    return { completed: {}, badges: 0 };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) { /* ignore */ }
  }

  function isCompleted(id) {
    return !!state.progress.completed[id];
  }

  function markCompleted(id) {
    if (!state.progress.completed[id]) {
      state.progress.completed[id] = true;
      state.progress.badges = Object.keys(state.progress.completed).length;
      saveProgress();
      return true; // new badge
    }
    return false;
  }

  function getLektion(id) {
    return APP_DATA.lektions.find((l) => l.id === id);
  }

  // ---------- DOM helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function showScreen(id) {
    $$(".screen").forEach((s) => s.classList.remove("active"));
    const el = document.getElementById(id);
    if (el) el.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setMascot(imgEl, mood) {
    if (!imgEl) return;
    const map = {
      normal: "images/cinnamoroll.png",
      happy: "images/cinnamoroll-happy.png",
      encourage: "images/cinnamoroll-encourage.png",
      badge: "images/cinnamoroll-badge.png"
    };
    imgEl.src = map[mood] || map.normal;
    imgEl.classList.remove("happy", "sad");
    if (mood === "happy") imgEl.classList.add("happy");
    if (mood === "encourage") imgEl.classList.add("sad");
  }

  // ---------- Home ----------
  function renderHome() {
    const grid = $("#lektion-grid");
    const badgeCount = $("#badge-count");
    badgeCount.textContent = state.progress.badges || 0;

    grid.innerHTML = "";
    APP_DATA.lektions.forEach((lek, idx) => {
      const done = isCompleted(lek.id);
      // Unlock rule: L1 always; next unlocks after previous completed
      const unlocked =
        lek.id === 1 ||
        isCompleted(lek.id - 1) ||
        lek.unlocked === true ||
        done;

      const card = document.createElement("button");
      card.type = "button";
      card.className =
        "lek-card" +
        (unlocked ? " available" : " locked") +
        (done ? " completed" : "");
      card.setAttribute("role", "listitem");
      card.innerHTML = `
        <span class="lek-num">${lek.id}</span>
        <span class="lek-card-title">Lektion ${lek.id}</span>
        <span class="lek-card-topic">${escapeHtml(lek.title)}</span>
        ${unlocked ? "" : '<span class="lek-lock">🔒 Sắp mở</span>'}
        ${done ? "" : unlocked && lek.vocab && lek.vocab.length ? "" : unlocked && !(lek.vocab && lek.vocab.length) ? '<span class="lek-lock">🚧 Đang chuẩn bị</span>' : ""}
      `;

      if (unlocked) {
        card.addEventListener("click", () => {
          Sounds.click();
          if (!(lek.vocab && lek.vocab.length)) {
            openComingSoon(lek);
            return;
          }
          openLektion(lek.id);
        });
      }

      grid.appendChild(card);
    });

    // Rotate home bubble tips
    const tips = [
      "Hallo! Học tiếng Đức vui lắm nè! 💙",
      "Cùng luyện phát âm nào! 🎤",
      "Hoàn thành bài để nhận huy hiệu! 🏅",
      "Guten Tag! Sẵn sàng chưa? ☀️"
    ];
    $("#home-bubble").textContent = tips[Math.floor(Math.random() * tips.length)];
  }

  function openComingSoon(lek) {
    showModal({
      title: "Sắp ra mắt!",
      message: `Lektion ${lek.id} — ${lek.title} đang được Cinnamoroll chuẩn bị. Bé học Lektion 1 trước nhé!`,
      score: "",
      badge: false,
      mascot: "encourage"
    });
  }

  // ---------- Lektion hub ----------
  function openLektion(id) {
    state.currentLektion = id;
    const lek = getLektion(id);
    $("#lek-label").textContent = `Lektion ${id}`;
    $("#lek-name").textContent = lek.title;
    $("#lek-intro").textContent = lek.intro;
    setMascot($("#lek-mascot"), "normal");
    showScreen("screen-lektion");
  }

  // ---------- Learn ----------
  function openLearn() {
    state.learnIndex = 0;
    renderLearn();
    showScreen("screen-learn");
  }

  function renderLearn() {
    const lek = getLektion(state.currentLektion);
    const list = lek.vocab || [];
    const i = state.learnIndex;
    const item = list[i];
    if (!item) return;

    $("#learn-title").textContent = lek.title;
    $("#learn-progress").textContent = `${i + 1}/${list.length}`;
    $("#vocab-emoji").textContent = item.emoji || "📘";
    $("#vocab-de").textContent = item.de;
    $("#vocab-vi").textContent = item.vi;
    $("#vocab-hint").textContent = item.hint || "";

    $("#btn-learn-prev").disabled = i === 0;
    $("#btn-learn-next").textContent = i >= list.length - 1 ? "Xong ✓" : "Tiếp →";
  }

  function learnNext() {
    const lek = getLektion(state.currentLektion);
    if (state.learnIndex >= lek.vocab.length - 1) {
      Sounds.correct();
      setMascot($("#lek-mascot"), "happy");
      showModal({
        title: "Giỏi quá!",
        message: "Bé đã xem hết phần Học. Sang Luyện nói nhé!",
        score: "",
        badge: false,
        mascot: "happy",
        onClose: () => openLektion(state.currentLektion)
      });
      return;
    }
    state.learnIndex++;
    renderLearn();
  }

  function learnPrev() {
    if (state.learnIndex > 0) {
      state.learnIndex--;
      renderLearn();
    }
  }

  // ---------- Practice ----------
  function openPractice() {
    state.practiceIndex = 0;
    state.practiceFailCount = 0;
    state.practicePassed = false;
    resetPracticeUI();
    renderPractice();
    showScreen("screen-practice");

    if (!Speech.isSupported()) {
      $("#speech-tip").textContent =
        "⚠️ Trình duyệt này chưa hỗ trợ nhận giọng nói. Bé vẫn có thể nghe mẫu và luyện miệng. Dùng Chrome/Edge để bật micro nhé!";
      $("#btn-mic").disabled = true;
      // Không có micro → cho tự xác nhận ngay
      showSelfOkButton(true);
    } else {
      $("#speech-tip").textContent =
        "💡 Bật micro và nói rõ ràng. Chrome/Edge hỗ trợ tốt nhất.";
      $("#btn-mic").disabled = false;
    }
  }

  function showSelfOkButton(show) {
    const btn = $("#btn-self-ok");
    if (!btn) return;
    btn.hidden = !show;
  }

  function updateSelfOkVisibility() {
    if (state.practicePassed) {
      showSelfOkButton(false);
      return;
    }
    if (!Speech.isSupported()) {
      showSelfOkButton(true);
      return;
    }
    showSelfOkButton(state.practiceFailCount >= PRACTICE_SELF_OK_AFTER);
  }

  function notePracticeFail() {
    if (state.practicePassed) return;
    state.practiceFailCount += 1;
    updateSelfOkVisibility();
    if (state.practiceFailCount >= PRACTICE_SELF_OK_AFTER) {
      const tip = $("#speech-tip");
      if (tip) {
        tip.textContent =
          "💡 Micro có thể nghe sai. Nếu bé đã đọc đúng, bấm «Mình đọc đúng rồi» nhé!";
      }
    }
  }

  function markPracticeOk(message, heardText) {
    state.practicePassed = true;
    showSelfOkButton(false);
    const result = $("#speech-result");
    if (result) result.hidden = false;
    if (heardText != null) $("#heard-text").textContent = heardText;
    const fb = $("#speech-feedback");
    if (fb) {
      fb.textContent = message || "Giỏi lắm! Phát âm chuẩn rồi! 🎉";
      fb.className = "speech-feedback ok";
    }
    setMascot($("#practice-mascot"), "happy");
    Sounds.correct();
    const tip = $("#speech-tip");
    if (tip && Speech.isSupported()) {
      tip.textContent =
        "💡 Bật micro và nói rõ ràng. Chrome/Edge hỗ trợ tốt nhất.";
    }
  }

  function resetPracticeUI() {
    const result = $("#speech-result");
    result.hidden = true;
    $("#heard-text").textContent = "—";
    $("#speech-feedback").textContent = "";
    $("#speech-feedback").className = "speech-feedback";
    setMascot($("#practice-mascot"), "normal");
    $("#btn-mic").classList.remove("listening");
    $("#btn-mic .mic-label").textContent = "Nhấn để nói";
    showSelfOkButton(false);
    Speech.stop();
  }

  function renderPractice() {
    const lek = getLektion(state.currentLektion);
    const list = lek.practice || [];
    const i = state.practiceIndex;
    const item = list[i];
    if (!item) return;

    $("#practice-title").textContent = lek.title;
    $("#practice-progress").textContent = `${i + 1}/${list.length}`;
    $("#practice-phrase").textContent = item.de;
    $("#practice-meaning").textContent = item.vi;

    // Cute dialogue framing per topic
    const prompt = $("#practice-prompt");
    if (prompt) {
      const de = item.de || "";
      if (/^Das ist meine/i.test(de) || /^Das ist mein/i.test(de)) {
        prompt.textContent = "Cinnamoroll muốn nghe bé giới thiệu gia đình:";
      } else if (/Wie geht/i.test(de) || /^Gut/i.test(de) || /^Und dir/i.test(de) || /^Sehr gut/i.test(de)) {
        prompt.textContent = "Hội thoại hỏi thăm — hãy nói:";
      } else if (/^Ich möchte/i.test(de) || /kostet/i.test(de) || /Haben Sie/i.test(de)) {
        prompt.textContent = "🛒 Ở siêu thị với Cinnamoroll — hãy nói:";
      } else if (/^Hier ist/i.test(de) || /\bist (groß|gross|klein|schön|schon|gemütlich|gemutlich)/i.test(de)) {
        prompt.textContent = "🏠 Cùng miêu tả nhà với Cinnamoroll:";
      } else if (
        /^Was machst du(?! in deiner Freizeit)/i.test(de) ||
        /^Ich (stehe|frühstücke|fruehstuecke|gehe|lerne|mache)\b/i.test(de)
      ) {
        prompt.textContent = "📅 Kể ngày của bé với Cinnamoroll — hãy nói:";
      } else if (
        /^Ich (mag|spiele gern|schwimme|wandere)/i.test(de) ||
        /^In meiner Freizeit/i.test(de) ||
        /Freizeit/i.test(de) ||
        /^Wie ist das Wetter/i.test(de) ||
        /^Es ist (schönes|schones|schlechtes) Wetter/i.test(de)
      ) {
        prompt.textContent = "🎈 Nói sở thích / thời tiết với Cinnamoroll:";
      } else if (
        /^Ich (kann|will|habe)\b/i.test(de) ||
        /^Was (kannst|willst) du/i.test(de)
      ) {
        prompt.textContent = "🎓 Nói khả năng / mong muốn với Cinnamoroll:";
      } else if (
        state.currentLektion === 5 &&
        /^(aufstehen|frühstücken|fruehstuecken|lernen|spielen|fernsehen|schlafen)/i.test(de)
      ) {
        prompt.textContent = "⏰ Hoạt động trong ngày — đọc to nhé:";
      } else if (
        state.currentLektion === 6 &&
        /^(lesen|schwimmen|tanzen|malen|singen|wandern|Fußball|Fussball|Sport|Musik)/i.test(de)
      ) {
        prompt.textContent = "⚽ Sở thích — đọc to giúp Cinnamoroll:";
      } else if (
        state.currentLektion === 6 &&
        /^(die Sonne|der Regen|der Wind|der Schnee|warm|kalt|schönes Wetter|schlechtes Wetter)/i.test(de)
      ) {
        prompt.textContent = "🌤️ Thời tiết — đọc to nhé:";
      } else if (
        state.currentLektion === 7 &&
        /^(können|konnen|koennen|wollen|verstehen|sprechen|schreiben|üben|uben|ueben|lernen)/i.test(de)
      ) {
        prompt.textContent = "📚 Động từ học tập — đọc to nhé:";
      } else if (
        state.currentLektion === 7 &&
        /ein Leben lang|gelernt|gemacht|geübt|geubt/i.test(de)
      ) {
        prompt.textContent = "✨ Perfekt / học suốt đời — nói cùng Cinnamoroll:";
      } else if (/^(das|die|der)\s/i.test(de) && state.currentLektion === 3) {
        prompt.textContent = "Cinnamoroll chỉ món này — đọc to giúp nhé:";
      } else if (/^(das|die|der)\s/i.test(de) && state.currentLektion === 4) {
        prompt.textContent = "🏠 Cinnamoroll chỉ chỗ này — đọc to nhé:";
      } else if (/^(das|die|der)\s/i.test(de) && state.currentLektion === 5) {
        prompt.textContent = "📅 Phần ngày — đọc to cùng Cinnamoroll:";
      } else if (/^(das|die|der)\s/i.test(de) && state.currentLektion === 6) {
        prompt.textContent = "🎈 Cinnamoroll chỉ từ này — đọc to nhé:";
      } else if (/^(das|die|der)\s/i.test(de) && state.currentLektion === 7) {
        prompt.textContent = "📚 Cinnamoroll chỉ từ học tập — đọc to nhé:";
      } else if (state.currentLektion === 4 && /^(groß|gross|klein|neu|alt|schön|schon|gemütlich)/i.test(de)) {
        prompt.textContent = "Miêu tả nhà — nói tính từ này:";
      } else {
        prompt.textContent = "Hãy nói to từ / câu này:";
      }
    }

    $("#btn-practice-prev").disabled = i === 0;
    $("#btn-practice-next").textContent =
      i >= list.length - 1 ? "Xong ✓" : "Tiếp →";
    state.practiceFailCount = 0;
    state.practicePassed = false;
    resetPracticeUI();
    // Không có STT: luôn hiện nút tự xác nhận
    if (!Speech.isSupported()) showSelfOkButton(true);
  }

  function practiceNext() {
    const lek = getLektion(state.currentLektion);
    if (state.practiceIndex >= lek.practice.length - 1) {
      Sounds.correct();
      showModal({
        title: "Luyện xong rồi!",
        message: "Bé giỏi lắm! Thử phần Kiểm tra để nhận huy hiệu nhé!",
        score: "",
        badge: false,
        mascot: "happy",
        onClose: () => openLektion(state.currentLektion)
      });
      return;
    }
    state.practiceIndex++;
    renderPractice();
  }

  function practicePrev() {
    if (state.practiceIndex > 0) {
      state.practiceIndex--;
      renderPractice();
    }
  }

  function bestSpeechMatch(transcripts, expected, acceptList) {
    const list = Array.isArray(transcripts) ? transcripts : [transcripts];
    let best = { ok: false, score: 0, level: "no", heard: "" };
    for (const t of list) {
      if (!t) continue;
      const r = Speech.match(t, expected, acceptList);
      if (r.score > best.score) {
        best = { ...r, heard: t };
      }
      if (r.ok && r.score >= 0.99) break;
    }
    return best;
  }

  function startListening() {
    Sounds.getCtx(); // unlock audio on gesture
    if (!Speech.isSupported()) return;

    if (Speech.isListening()) {
      Speech.stop();
      $("#btn-mic").classList.remove("listening");
      $("#btn-mic .mic-label").textContent = "Nhấn để nói";
      return;
    }

    const lek = getLektion(state.currentLektion);
    const item = lek.practice[state.practiceIndex];

    $("#btn-mic").classList.add("listening");
    $("#btn-mic .mic-label").textContent = "Đang nghe…";
    $("#speech-result").hidden = false;
    $("#heard-text").textContent = "…";
    $("#speech-feedback").textContent = "Cinnamoroll đang lắng nghe…";
    $("#speech-feedback").className = "speech-feedback mid";
    setMascot($("#practice-mascot"), "normal");

    Speech.start({
      onResult: (best, alts) => {
        const transcripts = [best, ...(alts || [])];
        const result = bestSpeechMatch(transcripts, item.de, item.accept);
        $("#heard-text").textContent = result.heard || best || "—";
        const fb = $("#speech-feedback");
        if (result.level === "ok") {
          markPracticeOk("Giỏi lắm! Phát âm chuẩn rồi! 🎉", result.heard || best);
        } else if (result.level === "mid") {
          fb.textContent = "Gần đúng rồi! Thử nói chậm hơn một chút nhé 💪";
          fb.className = "speech-feedback mid";
          setMascot($("#practice-mascot"), "encourage");
          Sounds.wrong();
          notePracticeFail();
        } else {
          fb.textContent = `Chưa đúng. Hãy nói: «${item.de}» — Cố lên nào!`;
          fb.className = "speech-feedback no";
          setMascot($("#practice-mascot"), "encourage");
          Sounds.wrong();
          notePracticeFail();
        }
      },
      onError: (err) => {
        $("#btn-mic").classList.remove("listening");
        $("#btn-mic .mic-label").textContent = "Nhấn để nói";
        $("#speech-result").hidden = false;
        let msg = "Không nghe rõ. Thử lại nhé!";
        let countFail = true;
        if (err === "not-allowed" || err === "service-not-allowed") {
          msg = "Bé cần cho phép dùng micro trong trình duyệt.";
          countFail = false;
          // Không xin được micro → cho tự xác nhận
          showSelfOkButton(true);
        } else if (err === "no-speech") {
          msg = "Chưa nghe thấy giọng. Nói to hơn một chút nhé!";
        } else if (err === "unsupported") {
          msg = "Trình duyệt chưa hỗ trợ nhận giọng nói.";
          countFail = false;
          showSelfOkButton(true);
        } else if (err === "aborted") {
          countFail = false;
        }
        $("#heard-text").textContent = "—";
        $("#speech-feedback").textContent = msg;
        $("#speech-feedback").className = "speech-feedback no";
        setMascot($("#practice-mascot"), "encourage");
        if (countFail) notePracticeFail();
      },
      onEnd: () => {
        $("#btn-mic").classList.remove("listening");
        $("#btn-mic .mic-label").textContent = "Nhấn để nói";
      }
    });
  }

  function selfOkPractice() {
    if (state.practicePassed) return;
    const lek = getLektion(state.currentLektion);
    const item = lek.practice[state.practiceIndex];
    markPracticeOk(
      "Cinnamoroll tin bé! Giỏi lắm! 💙",
      item ? item.de : "✓"
    );
  }

  // ---------- Test ----------
  function openTest() {
    state.testIndex = 0;
    state.testCorrect = 0;
    state.testAnswered = false;
    state.orderPicked = [];
    state.orderBank = [];
    renderTest();
    showScreen("screen-test");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function typeLabelFor(q) {
    if (q.type === "pick-de") return "Chọn câu tiếng Đức";
    if (q.type === "pick-food") return "🛒 Chọn món";
    if (q.type === "match-room") return "🏠 Ghép phòng";
    if (q.type === "pick-time") return "📅 Chọn lúc trong ngày";
    if (q.type === "pick-hobby") return "🎈 Chọn sở thích";
    if (q.type === "pick-weather") return "🌤️ Chọn thời tiết";
    if (q.type === "pick-modal") return "💪 Chọn động từ khiếm khuyết";
    if (q.type === "pick-perfect") return "🎓 Chọn dạng Perfekt";
    if (q.type === "fill") return "✏️ Điền từ";
    if (q.type === "order") return "Sắp xếp câu";
    return "Chọn nghĩa đúng";
  }

  function renderTest() {
    const lek = getLektion(state.currentLektion);
    const list = lek.test || [];
    const i = state.testIndex;
    const q = list[i];
    if (!q) return;

    state.testAnswered = false;
    state.orderPicked = [];
    $("#test-title").textContent = lek.title;
    $("#test-progress").textContent = `${i + 1}/${list.length}`;
    $("#score-correct").textContent = state.testCorrect;
    $("#score-total").textContent = list.length;
    $("#score-fill").style.width =
      ((state.testCorrect / list.length) * 100).toFixed(0) + "%";

    $("#test-q-type").textContent = typeLabelFor(q);
    $("#test-question").textContent = q.question;

    const opts = $("#test-options");
    opts.innerHTML = "";
    opts.className =
      "test-options" + (q.type === "order" ? " test-options-order" : "");

    const fb = $("#test-feedback");
    fb.hidden = true;
    fb.textContent = "";
    fb.className = "test-feedback";
    setMascot($("#test-mascot"), "normal");

    if (q.type === "order") {
      renderOrderQuestion(q, opts);
      return;
    }

    // Optional fill-in visual sentence
    if (q.type === "fill" && q.blankHint) {
      const blank = document.createElement("div");
      blank.className = "fill-blank";
      blank.textContent = q.blankHint;
      opts.appendChild(blank);
    }

    // Match / pick with big emoji prompt card
    const emojiPromptTypes = {
      "match-room": "🏠",
      "pick-time": "📅",
      "pick-hobby": "🎈",
      "pick-weather": "🌤️",
      "pick-modal": "💪",
      "pick-perfect": "🎓"
    };
    if (emojiPromptTypes[q.type]) {
      const card = document.createElement("div");
      card.className = "match-prompt";
      const emo = document.createElement("div");
      emo.className = "match-emoji";
      emo.textContent = q.promptEmoji || emojiPromptTypes[q.type];
      card.appendChild(emo);
      if (q.promptText) {
        const t = document.createElement("div");
        t.className = "match-prompt-text";
        t.textContent = q.promptText;
        card.appendChild(t);
      }
      opts.appendChild(card);
    }

    (q.options || []).forEach((text, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "opt-btn" +
        (q.type === "pick-food" ? " opt-food" : "") +
        (emojiPromptTypes[q.type] ? " opt-match" : "");
      btn.textContent = text;
      btn.addEventListener("click", () => answerTest(idx));
      opts.appendChild(btn);
    });
  }

  function renderOrderQuestion(q, opts) {
    // Slot row: chosen words
    const slot = document.createElement("div");
    slot.className = "order-slot";
    slot.id = "order-slot";
    slot.setAttribute("aria-label", "Câu đang xếp");

    const emptyHint = document.createElement("span");
    emptyHint.className = "order-empty-hint";
    emptyHint.id = "order-empty-hint";
    emptyHint.textContent = "Chạm từ bên dưới để xếp câu…";
    slot.appendChild(emptyHint);

    // Word bank
    const bank = document.createElement("div");
    bank.className = "order-bank";
    bank.id = "order-bank";

    // Actions
    const actions = document.createElement("div");
    actions.className = "order-actions";

    const btnUndo = document.createElement("button");
    btnUndo.type = "button";
    btnUndo.className = "btn btn-secondary btn-sm";
    btnUndo.id = "order-undo";
    btnUndo.textContent = "↩ Xóa từ";
    btnUndo.disabled = true;

    const btnCheck = document.createElement("button");
    btnCheck.type = "button";
    btnCheck.className = "btn btn-primary btn-sm";
    btnCheck.id = "order-check";
    btnCheck.textContent = "Kiểm tra ✓";
    btnCheck.disabled = true;

    actions.appendChild(btnUndo);
    actions.appendChild(btnCheck);

    opts.appendChild(slot);
    opts.appendChild(bank);
    opts.appendChild(actions);

    // Build bank with stable ids so duplicates still work
    state.orderBank = shuffle(
      (q.words || []).map((w, idx) => ({ id: idx, text: w, used: false }))
    );
    state.orderPicked = [];
    paintOrderUI();

    btnUndo.addEventListener("click", () => {
      if (state.testAnswered || !state.orderPicked.length) return;
      Sounds.click();
      const last = state.orderPicked.pop();
      const item = state.orderBank.find((w) => w.id === last.id);
      if (item) item.used = false;
      paintOrderUI();
    });

    btnCheck.addEventListener("click", () => {
      if (state.testAnswered) return;
      checkOrderAnswer(q);
    });
  }

  function paintOrderUI() {
    const slot = $("#order-slot");
    const bank = $("#order-bank");
    if (!slot || !bank) return;

    slot.innerHTML = "";
    if (!state.orderPicked.length) {
      const hint = document.createElement("span");
      hint.className = "order-empty-hint";
      hint.textContent = "Chạm từ bên dưới để xếp câu…";
      slot.appendChild(hint);
    } else {
      state.orderPicked.forEach((w) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "order-chip in-slot";
        chip.textContent = w.text;
        chip.addEventListener("click", () => {
          if (state.testAnswered) return;
          Sounds.click();
          state.orderPicked = state.orderPicked.filter((x) => x.id !== w.id);
          const item = state.orderBank.find((b) => b.id === w.id);
          if (item) item.used = false;
          paintOrderUI();
        });
        slot.appendChild(chip);
      });
    }

    bank.innerHTML = "";
    state.orderBank.forEach((w) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "order-chip" + (w.used ? " used" : "");
      chip.textContent = w.text;
      chip.disabled = w.used || state.testAnswered;
      chip.addEventListener("click", () => {
        if (w.used || state.testAnswered) return;
        Sounds.click();
        w.used = true;
        state.orderPicked.push({ id: w.id, text: w.text });
        paintOrderUI();
      });
      bank.appendChild(chip);
    });

    const btnUndo = $("#order-undo");
    const btnCheck = $("#order-check");
    if (btnUndo) btnUndo.disabled = !state.orderPicked.length || state.testAnswered;
    if (btnCheck) {
      const allUsed = state.orderBank.every((w) => w.used);
      btnCheck.disabled = !allUsed || state.testAnswered;
    }
  }

  function checkOrderAnswer(q) {
    if (state.testAnswered) return;
    state.testAnswered = true;

    const given = state.orderPicked.map((w) => w.text);
    const expected = q.answer || [];
    const ok =
      given.length === expected.length &&
      given.every((t, i) => t === expected[i]);

    // Lock chips
    $$(".order-chip").forEach((c) => {
      c.disabled = true;
    });
    const btnUndo = $("#order-undo");
    const btnCheck = $("#order-check");
    if (btnUndo) btnUndo.disabled = true;
    if (btnCheck) btnCheck.disabled = true;

    const slot = $("#order-slot");
    if (slot) slot.classList.add(ok ? "order-ok" : "order-no");

    const fb = $("#test-feedback");
    fb.hidden = false;

    if (ok) {
      state.testCorrect++;
      fb.textContent = "Đúng rồi! Câu hay lắm! 🌟";
      fb.className = "test-feedback ok";
      setMascot($("#test-mascot"), "happy");
      Sounds.correct();
    } else {
      fb.textContent = `Chưa đúng. Câu đúng: ${expected.join(" ")}`;
      fb.className = "test-feedback no";
      setMascot($("#test-mascot"), "encourage");
      Sounds.wrong();
    }

    const lek = getLektion(state.currentLektion);
    const list = lek.test;
    $("#score-correct").textContent = state.testCorrect;
    $("#score-fill").style.width =
      ((state.testCorrect / list.length) * 100).toFixed(0) + "%";

    setTimeout(() => {
      if (state.testIndex >= list.length - 1) {
        finishTest();
      } else {
        state.testIndex++;
        renderTest();
      }
    }, 1400);
  }

  function answerTest(idx) {
    if (state.testAnswered) return;
    state.testAnswered = true;

    const lek = getLektion(state.currentLektion);
    const list = lek.test;
    const q = list[state.testIndex];
    const buttons = $$(".opt-btn");

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      if (i === idx && idx !== q.answer) b.classList.add("wrong");
    });

    const fb = $("#test-feedback");
    fb.hidden = false;

    if (idx === q.answer) {
      state.testCorrect++;
      fb.textContent = "Đúng rồi! Giỏi lắm! 🌟";
      fb.className = "test-feedback ok";
      setMascot($("#test-mascot"), "happy");
      Sounds.correct();
    } else {
      fb.textContent = `Chưa đúng. Đáp án: ${q.options[q.answer]}`;
      fb.className = "test-feedback no";
      setMascot($("#test-mascot"), "encourage");
      Sounds.wrong();
    }

    $("#score-correct").textContent = state.testCorrect;
    $("#score-fill").style.width =
      ((state.testCorrect / list.length) * 100).toFixed(0) + "%";

    setTimeout(() => {
      if (state.testIndex >= list.length - 1) {
        finishTest();
      } else {
        state.testIndex++;
        renderTest();
      }
    }, 1100);
  }

  function finishTest() {
    const lek = getLektion(state.currentLektion);
    const total = lek.test.length;
    const score = state.testCorrect;
    const pass = score >= Math.ceil(total * 0.7); // 70%

    if (pass) {
      const newBadge = markCompleted(lek.id);
      if (newBadge) Sounds.badge();
      else Sounds.correct();
      showModal({
        title: newBadge ? "Nhận huy hiệu rồi!" : "Hoàn thành!",
        message: newBadge
          ? `Cinnamoroll tự hào lắm! Bé đã chinh phục Lektion ${lek.id}!`
          : `Bé làm lại vẫn tuyệt! Lektion ${lek.id} đã có huy hiệu.`,
        score: `Điểm: ${score}/${total}`,
        badge: newBadge,
        mascot: newBadge ? "badge" : "happy",
        onClose: () => {
          renderHome();
          showScreen("screen-home");
        }
      });
    } else {
      Sounds.wrong();
      showModal({
        title: "Cố thêm chút nữa nhé!",
        message: `Bé được ${score}/${total}. Cần từ ${Math.ceil(total * 0.7)} câu đúng để nhận huy hiệu. Ôn phần Học rồi thử lại nha!`,
        score: `Điểm: ${score}/${total}`,
        badge: false,
        mascot: "encourage",
        onClose: () => openLektion(state.currentLektion)
      });
    }
  }

  // ---------- Modal ----------
  let modalOnClose = null;

  function showModal({ title, message, score, badge, mascot, onClose }) {
    $("#modal-title").textContent = title;
    $("#modal-message").textContent = message;
    $("#modal-score").textContent = score || "";
    const badgeEl = $("#modal-badge");
    if (badge) badgeEl.hidden = false;
    else badgeEl.hidden = true;
    setMascot($("#modal-mascot"), mascot || "happy");
    modalOnClose = onClose || null;
    $("#modal-overlay").hidden = false;
  }

  function closeModal() {
    $("#modal-overlay").hidden = true;
    const cb = modalOnClose;
    modalOnClose = null;
    if (cb) cb();
  }

  // ---------- Utils ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Wire events ----------
  function bindEvents() {
    $("#btn-back-home").addEventListener("click", () => {
      Sounds.click();
      renderHome();
      showScreen("screen-home");
    });

    $$(".btn-back-lek").forEach((btn) => {
      btn.addEventListener("click", () => {
        Sounds.click();
        Speech.stop();
        openLektion(state.currentLektion);
      });
    });

    $$(".mode-card").forEach((card) => {
      card.addEventListener("click", () => {
        Sounds.click();
        Sounds.getCtx();
        const mode = card.dataset.mode;
        if (mode === "learn") openLearn();
        else if (mode === "practice") openPractice();
        else if (mode === "test") openTest();
      });
    });

    $("#btn-learn-prev").addEventListener("click", () => {
      Sounds.click();
      learnPrev();
    });
    $("#btn-learn-next").addEventListener("click", () => {
      Sounds.click();
      learnNext();
    });
    $("#btn-speak-vocab").addEventListener("click", () => {
      Sounds.getCtx();
      const lek = getLektion(state.currentLektion);
      const item = lek.vocab[state.learnIndex];
      Speech.speak(item.speak || item.de.replace(/[…!?.]/g, "").trim());
    });

    $("#btn-practice-prev").addEventListener("click", () => {
      Sounds.click();
      practicePrev();
    });
    $("#btn-practice-next").addEventListener("click", () => {
      Sounds.click();
      practiceNext();
    });
    $("#btn-hear-phrase").addEventListener("click", () => {
      Sounds.getCtx();
      const lek = getLektion(state.currentLektion);
      const item = lek.practice[state.practiceIndex];
      Speech.speak(item.de.replace(/[…!?.]/g, "").trim() || item.de);
    });
    $("#btn-mic").addEventListener("click", () => {
      Sounds.getCtx();
      startListening();
    });
    $("#btn-self-ok").addEventListener("click", () => {
      Sounds.getCtx();
      Speech.stop();
      $("#btn-mic").classList.remove("listening");
      $("#btn-mic .mic-label").textContent = "Nhấn để nói";
      selfOkPractice();
    });

    $("#modal-close").addEventListener("click", () => {
      Sounds.click();
      closeModal();
    });
    $("#modal-overlay").addEventListener("click", (e) => {
      if (e.target === $("#modal-overlay")) closeModal();
    });
  }

  // ---------- Boot ----------
  function init() {
    bindEvents();
    renderHome();
    showScreen("screen-home");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
