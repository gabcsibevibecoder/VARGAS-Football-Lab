/*
 * VARGAS Football Lab — segédfüggvények
 */
window.VFL = (function () {
  "use strict";

  // Fisher–Yates keverés (új tömböt ad vissza)
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Véletlen elem
  function sample(arr, n) {
    return shuffle(arr).slice(0, n);
  }

  /*
   * 3 elterelő név kiválasztása egy kérdéshez.
   * - kézi distractors esetén azt használja
   * - különben véletlen más játékosok a SAJÁT kategóriából
   * - ha kevés a saját kategória, a pool tömbből egészíti ki (vegyes mód)
   */
  function pickDistractors(player, categoryPlayers, fallbackPool) {
    if (Array.isArray(player.distractors) && player.distractors.length === 3) {
      return player.distractors.slice();
    }
    var pool = categoryPlayers
      .map(function (p) { return p.name; })
      .filter(function (name) { return name !== player.name; });

    var picks = sample(pool, 3);

    if (picks.length < 3 && fallbackPool) {
      var extra = fallbackPool
        .map(function (p) { return p.name; })
        .filter(function (name) { return name !== player.name && picks.indexOf(name) === -1; });
      picks = picks.concat(sample(extra, 3 - picks.length));
    }
    return picks;
  }

  // Pontozás a felfedett nyomok száma szerint (1 nyom = max).
  // 1→100, 2→70, 3→40, 4→20. Streak-bónusz külön adódik hozzá.
  function scoreForCluesRevealed(n) {
    var table = { 1: 100, 2: 70, 3: 40, 4: 20 };
    return table[n] || 20;
  }

  function streakBonus(streak) {
    // 2. helyes választól: +10 / lánchossz, sapkázva
    return streak >= 2 ? Math.min((streak - 1) * 10, 50) : 0;
  }

  // Teljesítmény → rang
  function formatRank(score, max) {
    var pct = max ? score / max : 0;
    if (pct >= 0.9) return { title: "VARGAS Legenda", emoji: "🐐" };
    if (pct >= 0.7) return { title: "Világklasszis", emoji: "🌍" };
    if (pct >= 0.5) return { title: "Alapember", emoji: "⚽" };
    if (pct >= 0.3) return { title: "Cserepad", emoji: "🪑" };
    return { title: "Kezdő szurkoló", emoji: "🍿" };
  }

  // Könnyű WebAudio hangok (asset nélkül). Kapcsolható.
  var audioCtx = null;
  function beep(type) {
    if (!window.VFL_SOUND) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var freqs = { good: [660, 990], bad: [200, 140], click: [440] };
      var seq = freqs[type] || freqs.click;
      seq.forEach(function (f, i) {
        var o = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        o.type = "triangle";
        o.frequency.value = f;
        var t0 = audioCtx.currentTime + i * 0.09;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t0); o.stop(t0 + 0.18);
      });
    } catch (e) { /* hang nem kritikus */ }
  }

  function vibrate(ms) {
    if (window.VFL_SOUND && navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (e) {}
    }
  }

  return {
    shuffle: shuffle,
    sample: sample,
    pickDistractors: pickDistractors,
    scoreForCluesRevealed: scoreForCluesRevealed,
    streakBonus: streakBonus,
    formatRank: formatRank,
    beep: beep,
    vibrate: vibrate
  };
})();
