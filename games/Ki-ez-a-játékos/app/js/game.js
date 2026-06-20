/*
 * VARGAS Football Lab — "Ki ez a játékos?" játéklogika
 */
(function () {
  "use strict";

  var U = window.VFL;
  var DATA = window.GAME_DATA;

  // ---- Konfiguráció ----
  var QUESTIONS_PER_ROUND = 10;
  var ANSWER_COUNT = 4;
  var TIME_PER_QUESTION = 20; // mp

  // ---- Hang alapból ki (TikTok-barát: némán is élvezhető) ----
  window.VFL_SOUND = false;

  // ---- Állapot ----
  var state = {
    mode: null,        // kategória id vagy "mixed"
    modeName: "",
    questions: [],     // [{ player, category, options[] }]
    index: 0,
    score: 0,
    correct: 0,
    streak: 0,
    cluesRevealed: 1,
    answered: false,
    timerHandle: null
  };

  // ---- DOM ----
  var $ = function (id) { return document.getElementById(id); };
  var el = {
    screens: {
      home: $("screen-home"),
      game: $("screen-game"),
      result: $("screen-result")
    },
    catGrid: $("catGrid"),
    qIndex: $("qIndex"),
    progressBar: $("progressBar"),
    streakStat: $("streakStat"),
    streakNum: $("streakNum"),
    scoreNum: $("scoreNum"),
    timerBar: $("timerBar"),
    clues: $("clues"),
    revealBtn: $("revealBtn"),
    answers: $("answers"),
    funfact: $("funfact"),
    nextBtn: $("nextBtn"),
    // eredmény
    rankEmoji: $("rankEmoji"),
    finalScore: $("finalScore"),
    finalCorrect: $("finalCorrect"),
    finalTotal: $("finalTotal"),
    rankTitle: $("rankTitle"),
    resultCat: $("resultCat"),
    resultMsg: $("resultMsg"),
    shareBtn: $("shareBtn"),
    replayBtn: $("replayBtn"),
    homeBtn: $("homeBtn"),
    soundToggle: $("soundToggle"),
    toast: $("toast")
  };

  // ---- Képernyőváltás ----
  function showScreen(name) {
    Object.keys(el.screens).forEach(function (k) {
      el.screens[k].classList.toggle("is-active", k === name);
    });
    window.scrollTo(0, 0);
  }

  // ---- Kezdőképernyő: kategóriakártyák ----
  function renderHome() {
    el.catGrid.innerHTML = "";
    DATA.categories.forEach(function (cat) {
      var card = document.createElement("button");
      card.className = "cat-card";
      card.setAttribute("role", "listitem");
      card.innerHTML =
        '<div class="cat-card__emoji">' + cat.emoji + "</div>" +
        '<div><div class="cat-card__name">' + cat.name + "</div>" +
        '<div class="cat-card__count">' + cat.players.length + " játékos</div></div>";
      card.addEventListener("click", function () {
        U.beep("click");
        startRound(cat.id);
      });
      el.catGrid.appendChild(card);
    });

    // Vegyes mód
    var mixed = document.createElement("button");
    mixed.className = "cat-card cat-card--mixed";
    mixed.setAttribute("role", "listitem");
    mixed.innerHTML =
      '<div class="cat-card__emoji">🎲</div>' +
      '<div><div class="cat-card__name">Vegyes</div>' +
      '<div class="cat-card__count">Minden kategóriából</div></div>';
    mixed.addEventListener("click", function () {
      U.beep("click");
      startRound("mixed");
    });
    el.catGrid.appendChild(mixed);
  }

  // ---- Kör felépítése ----
  function startRound(mode) {
    state.mode = mode;
    state.index = 0;
    state.score = 0;
    state.correct = 0;
    state.streak = 0;

    var allPlayers = [];
    if (mode === "mixed") {
      state.modeName = "Vegyes";
      DATA.categories.forEach(function (cat) {
        cat.players.forEach(function (p) { allPlayers.push({ player: p, category: cat }); });
      });
    } else {
      var cat = DATA.categories.find(function (c) { return c.id === mode; });
      state.modeName = cat.name;
      cat.players.forEach(function (p) { allPlayers.push({ player: p, category: cat }); });
    }

    var chosen = U.shuffle(allPlayers).slice(0, QUESTIONS_PER_ROUND);

    state.questions = chosen.map(function (item) {
      var distractors = U.pickDistractors(item.player, item.category.players, allPlayers.map(function (x) { return x.player; }));
      var options = U.shuffle([item.player.name].concat(distractors.slice(0, ANSWER_COUNT - 1)));
      return { player: item.player, category: item.category, options: options };
    });

    updateHud();
    showScreen("game");
    renderQuestion();
  }

  // ---- HUD frissítése ----
  function updateHud() {
    el.qIndex.textContent = state.index + 1;
    el.scoreNum.textContent = state.score;
    el.streakNum.textContent = state.streak;
    el.streakStat.classList.toggle("is-hot", state.streak >= 2);
    var pct = (state.index / state.questions.length) * 100;
    el.progressBar.style.width = pct + "%";
  }

  // ---- Kérdés renderelése ----
  function renderQuestion() {
    var q = state.questions[state.index];
    state.cluesRevealed = 1;
    state.answered = false;

    updateHud();

    // Nyomok
    el.clues.innerHTML = "";
    q.player.clues.forEach(function (clue, i) {
      var li = document.createElement("li");
      if (i === 0) {
        li.className = "clue";
        li.textContent = clue;
      } else {
        li.className = "clue clue--locked";
        li.dataset.clue = clue;
        li.innerHTML = '<span class="lock">🔒</span><span>Rejtett nyom</span>';
      }
      el.clues.appendChild(li);
    });

    // Reveal gomb
    el.revealBtn.style.display = "";
    updateRevealBtn();

    // Válaszok
    el.answers.innerHTML = "";
    q.options.forEach(function (name) {
      var b = document.createElement("button");
      b.className = "answer";
      b.textContent = name;
      b.addEventListener("click", function () { onAnswer(name, b); });
      el.answers.appendChild(b);
    });

    // Fun fact + next reset
    el.funfact.classList.remove("is-shown");
    el.funfact.innerHTML = "";
    el.nextBtn.classList.remove("is-shown");

    startTimer();
  }

  function updateRevealBtn() {
    var total = state.questions[state.index].player.clues.length;
    if (state.cluesRevealed >= total) {
      el.revealBtn.style.display = "none";
      return;
    }
    var nextPts = U.scoreForCluesRevealed(state.cluesRevealed + 1);
    el.revealBtn.querySelector(".pts").textContent = "(" + nextPts + " pont)";
  }

  // ---- Nyom felfedése ----
  el.revealBtn.addEventListener("click", function () {
    if (state.answered) return;
    var q = state.questions[state.index];
    if (state.cluesRevealed >= q.player.clues.length) return;

    var lockedItems = el.clues.querySelectorAll(".clue--locked");
    if (lockedItems.length) {
      var item = lockedItems[0];
      item.classList.remove("clue--locked");
      item.textContent = item.dataset.clue;
    }
    state.cluesRevealed++;
    U.beep("click");
    updateRevealBtn();
  });

  // ---- Időzítő ----
  function startTimer() {
    clearTimeout(state.timerHandle);
    var bar = el.timerBar;
    bar.classList.remove("is-running", "is-low");
    // reset
    bar.style.animation = "none";
    void bar.offsetWidth; // reflow
    bar.style.animation = "";
    bar.style.animationDuration = TIME_PER_QUESTION + "s";
    bar.classList.add("is-running");

    var lowTimer = setTimeout(function () { bar.classList.add("is-low"); }, (TIME_PER_QUESTION - 5) * 1000);

    state.timerHandle = setTimeout(function () {
      clearTimeout(lowTimer);
      if (!state.answered) onTimeout();
    }, TIME_PER_QUESTION * 1000);
    state._lowTimer = lowTimer;
  }

  function stopTimer() {
    clearTimeout(state.timerHandle);
    clearTimeout(state._lowTimer);
    // a sávot a jelenlegi állapotában fagyasztjuk
    var bar = el.timerBar;
    var cs = getComputedStyle(bar);
    bar.style.transform = cs.transform;
    bar.classList.remove("is-running");
    bar.style.animation = "none";
  }

  // ---- Válasz ----
  function onAnswer(name, btn) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    var q = state.questions[state.index];
    var correct = name === q.player.name;

    if (correct) {
      var gained = U.scoreForCluesRevealed(state.cluesRevealed);
      state.streak++;
      state.correct++;
      gained += U.streakBonus(state.streak);
      state.score += gained;
      U.beep("good");
      U.vibrate(40);
    } else {
      state.streak = 0;
      U.beep("bad");
      U.vibrate([0, 60, 40, 60]);
    }

    revealAnswers(q, name);
    el.scoreNum.textContent = state.score;
    el.streakNum.textContent = state.streak;
    el.streakStat.classList.toggle("is-hot", state.streak >= 2);
    showFunFact(q.player, correct);
  }

  function onTimeout() {
    state.answered = true;
    state.streak = 0;
    U.beep("bad");
    var q = state.questions[state.index];
    revealAnswers(q, null);
    el.streakNum.textContent = state.streak;
    el.streakStat.classList.remove("is-hot");
    showFunFact(q.player, false, true);
  }

  function revealAnswers(q, chosenName) {
    el.revealBtn.style.display = "none";
    var buttons = el.answers.querySelectorAll(".answer");
    buttons.forEach(function (b) {
      b.disabled = true;
      if (b.textContent === q.player.name) {
        b.classList.add("is-correct");
      } else if (b.textContent === chosenName) {
        b.classList.add("is-wrong");
      } else {
        b.classList.add("is-dim");
      }
    });
    // a maradék rejtett nyomot is felfedjük tanulságként
    el.clues.querySelectorAll(".clue--locked").forEach(function (item) {
      item.classList.remove("clue--locked");
      item.textContent = item.dataset.clue;
    });
  }

  function showFunFact(player, correct, timedOut) {
    var head = correct ? "✅ Helyes! " : (timedOut ? "⏱ Lejárt az idő! " : "❌ Nem talált. ");
    el.funfact.innerHTML = "<b>" + head + player.name + ".</b> " + (player.funFact || "");
    el.funfact.classList.add("is-shown");

    var last = state.index === state.questions.length - 1;
    el.nextBtn.textContent = last ? "Eredmény megtekintése 🏁" : "Következő →";
    el.nextBtn.classList.add("is-shown");
  }

  el.nextBtn.addEventListener("click", function () {
    if (state.index < state.questions.length - 1) {
      state.index++;
      renderQuestion();
    } else {
      finishRound();
    }
  });

  // ---- Eredmény ----
  function finishRound() {
    el.progressBar.style.width = "100%";
    var total = state.questions.length;
    var rank = U.formatRank(state.correct, total);

    el.finalScore.textContent = state.score;
    el.finalCorrect.textContent = state.correct;
    el.finalTotal.textContent = total;
    el.rankEmoji.textContent = rank.emoji;
    el.rankTitle.textContent = rank.title;
    el.resultCat.textContent = state.modeName;
    el.resultMsg.textContent = rankMessage(rank.title);

    showScreen("result");
    animateCount(el.finalScore, state.score);
  }

  function rankMessage(title) {
    var map = {
      "VARGAS Legenda": "Hihetetlen! Igazi futballenciklopédia vagy. 🐐",
      "Világklasszis": "Nagyon erős! Csak pár nyom fogott ki rajtad. 🔥",
      "Alapember": "Szolid teljesítmény — van még hova fejlődni!",
      "Cserepad": "Belerázódsz! Próbáld újra, és figyelj a nyomokra.",
      "Kezdő szurkoló": "Sebaj — minden legenda valahol elkezdte. Hajrá!"
    };
    return map[title] || "";
  }

  function animateCount(node, target) {
    var start = 0;
    var dur = 700;
    var t0 = performance.now();
    function step(now) {
      var p = Math.min((now - t0) / dur, 1);
      node.textContent = Math.round(start + (target - start) * p);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ---- Megosztás ----
  function buildShareText() {
    return 'Ki ez a játékos? 🔥 ' + state.correct + '/' + state.questions.length + ' helyes, '
      + state.score + ' pont a VARGAS Football Lab kvízében (' + state.modeName + '). Meg tudod verni?';
  }

  el.shareBtn.addEventListener("click", function () {
    var text = buildShareText();
    var shareData = { title: "Ki ez a játékos? — VARGAS Football Lab", text: text };
    if (navigator.share) {
      navigator.share(shareData).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Eredmény a vágólapra másolva ✓");
      }).catch(function () { showToast("Másolás nem sikerült"); });
    } else {
      showToast("A megosztás ezen az eszközön nem támogatott");
    }
  });

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("is-shown");
    setTimeout(function () { el.toast.classList.remove("is-shown"); }, 2200);
  }

  // ---- Újrajátszás / vissza ----
  el.replayBtn.addEventListener("click", function () { U.beep("click"); startRound(state.mode); });
  el.homeBtn.addEventListener("click", function () { U.beep("click"); showScreen("home"); });

  // ---- Hang kapcsoló ----
  el.soundToggle.addEventListener("click", function () {
    window.VFL_SOUND = !window.VFL_SOUND;
    el.soundToggle.textContent = window.VFL_SOUND ? "🔊" : "🔇";
    if (window.VFL_SOUND) U.beep("click");
  });
  el.soundToggle.textContent = "🔇";

  // ---- Indítás ----
  renderHome();
  showScreen("home");
})();
