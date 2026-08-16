const Sfx = (() => {
  let ctx = null;
  let muted = false;

  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, delay, dur, type, vol, slideTo) {
    const c = ac();
    if (!c || muted) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    pop() {
      tone(440, 0, 0.1, "square", 0.08, 880);
    },
    splash() {
      tone(300, 0, 0.18, "sine", 0.16, 90);
    },
    remove() {
      tone(500, 0, 0.12, "sine", 0.1, 200);
    },
    swish() {
      tone(700, 0, 0.09, "triangle", 0.08, 260);
    },
    readyUp() {
      tone(880, 0, 0.15, "triangle", 0.12);
      tone(1320, 0.13, 0.28, "triangle", 0.1);
    },
    stirDone() {
      tone(240, 0, 0.5, "sawtooth", 0.08, 900);
      tone(1200, 0.28, 0.4, "sine", 0.06, 1800);
    },
    reveal(rarity, isNew) {
      const seq = {
        common: [330, 392],
        rare: [392, 494, 587],
        epic: [440, 554, 659, 880],
        legend: [523, 659, 784, 1047, 1319]
      }[rarity] || [330, 392];
      seq.forEach((f, i) => tone(f, i * 0.1, 0.22, "triangle", 0.14));
      if (isNew) {
        tone(1319, seq.length * 0.1 + 0.05, 0.4, "sine", 0.12);
        tone(1760, seq.length * 0.1 + 0.2, 0.5, "sine", 0.08);
      }
    },
    click() {
      tone(700, 0, 0.06, "sine", 0.07, 500);
    },
    place() {
      tone(320, 0, 0.12, "triangle", 0.12, 480);
      tone(560, 0.08, 0.14, "triangle", 0.1);
    },
    chest() {
      tone(660, 0, 0.12, "sine", 0.12);
      tone(880, 0.1, 0.12, "sine", 0.12);
      tone(1100, 0.2, 0.2, "sine", 0.12);
      tone(1760, 0.32, 0.3, "sine", 0.07);
    },
    setMuted(v) {
      muted = v;
      if (!v) ac();
    },
    isMuted() {
      return muted;
    }
  };
})();
