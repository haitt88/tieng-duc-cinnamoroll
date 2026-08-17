/**
 * Cute success / error sounds via Web Audio API (no external files).
 */
const Sounds = (() => {
  let ctx = null;

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gainVal) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, c.currentTime + start);
    g.gain.setValueAtTime(0.0001, c.currentTime + start);
    g.gain.exponentialRampToValueAtTime(gainVal || 0.18, c.currentTime + start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(c.currentTime + start);
    osc.stop(c.currentTime + start + dur + 0.02);
  }

  function correct() {
    // Happy ascending chime
    tone(523.25, 0, 0.12, "sine", 0.16);      // C5
    tone(659.25, 0.1, 0.12, "sine", 0.16);     // E5
    tone(783.99, 0.2, 0.18, "sine", 0.18);     // G5
    tone(1046.5, 0.32, 0.25, "triangle", 0.12); // C6
  }

  function wrong() {
    // Soft descending "oops"
    tone(392, 0, 0.15, "triangle", 0.12);      // G4
    tone(311.13, 0.12, 0.22, "triangle", 0.1); // Eb4
  }

  function click() {
    tone(880, 0, 0.05, "sine", 0.06);
  }

  function badge() {
    // Celebration arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => tone(f, i * 0.09, 0.2, "triangle", 0.14));
    tone(1568, 0.5, 0.35, "sine", 0.1);
  }

  return { correct, wrong, click, badge, getCtx };
})();
