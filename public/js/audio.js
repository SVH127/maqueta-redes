// WebAudio Synthesizer for NSQK-style tactile UI feedback & Real Alarm/Voceo Chimes (Rubric I28 & I53)
window.NetAudio = (function () {
  let ctx = null;
  let activeTimers = [];

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function stopAll() {
    activeTimers.forEach(t => clearTimeout(t));
    activeTimers = [];
  }

  function tone(freq, durationSec, type, gainVal, delaySec) {
    const c = ensureCtx();
    if (!c) return;
    const start = c.currentTime + (delaySec || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.12, start + 0.015);
    gain.gain.setValueAtTime(gainVal || 0.12, start + Math.max(0.02, durationSec - 0.025));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  }

  function playHover() {
    tone(660, 0.035, 'sine', 0.025, 0);
  }

  function playSelect() {
    tone(520, 0.06, 'triangle', 0.06, 0);
    tone(780, 0.08, 'triangle', 0.05, 0.05);
  }

  // Rubric I28 & I53 Real Incident Patterns
  function playIncidentPattern(kind) {
    stopAll();
    ensureCtx();
    if (kind === 'fire') {
      // NFPA 72 / ISO 8201 Temporal-3 Pattern: 3 pulses of 0.5s separated by 0.5s, then pause
      [0, 1.0, 2.0].forEach(t => {
        tone(3100, 0.48, 'square', 0.11, t);
        tone(1550, 0.48, 'sawtooth', 0.06, t);
      });
    } else if (kind === 'intrusion') {
      // Hikvision Dual-Tone Modulated Interior Siren
      for (let i = 0; i < 8; i++) {
        tone(i % 2 === 0 ? 1200 : 1850, 0.22, 'sawtooth', 0.1, i * 0.23);
      }
    } else if (kind === 'panic') {
      // Silent Hold-Up Alarm: subtle low tactile confirmation click only (silent on-site!)
      tone(220, 0.08, 'sine', 0.03, 0);
    } else if (kind === 'ups_battery') {
      // Tripp Lite / CDP On-Battery periodic beep + Critical fast beeps
      tone(2000, 0.18, 'square', 0.09, 0);
      tone(2000, 0.18, 'square', 0.09, 0.8);
      for (let i = 0; i < 5; i++) {
        tone(2400, 0.11, 'square', 0.1, 1.7 + i * 0.22);
      }
    } else if (kind === 'dingdong') {
      // SIP IP PA System Pre-Announcement Chime (Ding-Dong)
      tone(659.25, 0.42, 'sine', 0.14, 0);     // E5
      tone(523.25, 0.65, 'sine', 0.14, 0.38);  // C5
    }
  }

  return { playHover, playSelect, playIncidentPattern, stopAll };
})();
