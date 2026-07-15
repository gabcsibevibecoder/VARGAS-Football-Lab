(function initDuelGame() {
  "use strict";

  var QUESTIONS_PER_GAME = 10;
  var MATCHUP_ID = "messi-vs-ronaldo";
  var CATEGORY_LABELS = {
    "trophies": "🏆 Trófeák",
    "goals": "⚽ Gólok",
    "world-cup": "🌍 Világbajnokság",
    "individual-awards": "⭐ Egyéni díjak",
    "career": "📅 Karrier",
    "records": "📈 Rekordok"
  };

  var screens = {
    home: document.getElementById("screen-home"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result")
  };

  var elements = {
    homeLeftPlayer: document.getElementById("home-left-player"),
    homeRightPlayer: document.getElementById("home-right-player"),
    homeDescription: document.getElementById("home-description"),
    startButton: document.getElementById("start-button"),
    loadStatus: document.getElementById("load-status"),
    questionIndex: document.getElementById("question-index"),
    questionTotal: document.getElementById("question-total"),
    score: document.getElementById("score"),
    progress: document.querySelector(".progress-track"),
    progressBar: document.getElementById("progress-bar"),
    questionCategory: document.getElementById("question-category"),
    questionText: document.getElementById("question-text"),
    playerButtons: Array.from(document.querySelectorAll(".player-button")),
    feedback: document.getElementById("feedback"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackVerdict: document.getElementById("feedback-verdict"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    feedbackScope: document.getElementById("feedback-scope"),
    feedbackSources: document.getElementById("feedback-sources"),
    nextButton: document.getElementById("next-button"),
    finalScore: document.getElementById("final-score"),
    resultTitle: document.getElementById("result-title"),
    resultCopy: document.getElementById("result-copy"),
    leftBreakdownName: document.getElementById("left-breakdown-name"),
    leftBreakdownScore: document.getElementById("left-breakdown-score"),
    rightBreakdownName: document.getElementById("right-breakdown-name"),
    rightBreakdownScore: document.getElementById("right-breakdown-score"),
    replayButton: document.getElementById("replay-button")
  };

  var state = {
    bank: null,
    matchup: null,
    questions: [],
    visualPlayers: [],
    index: 0,
    score: 0,
    answered: false,
    breakdown: Object.create(null)
  };

  function showScreen(name) {
    Object.keys(screens).forEach(function updateScreen(key) {
      var active = key === name;
      screens[key].hidden = !active;
      screens[key].classList.toggle("is-active", active);
    });
  }

  function randomNumber() {
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      var values = new Uint32Array(1);
      window.crypto.getRandomValues(values);
      return values[0] / 4294967296;
    }

    return Math.random();
  }

  function shuffled(items) {
    var result = items.slice();

    for (var index = result.length - 1; index > 0; index -= 1) {
      var randomIndex = Math.floor(randomNumber() * (index + 1));
      var current = result[index];
      result[index] = result[randomIndex];
      result[randomIndex] = current;
    }

    return result;
  }

  function setLoadingError(message) {
    elements.loadStatus.textContent = message;
    elements.loadStatus.classList.add("is-error");
    elements.startButton.disabled = true;
  }

  function playerById(playerId) {
    if (state.matchup.leftPlayer.id === playerId) return state.matchup.leftPlayer;
    if (state.matchup.rightPlayer.id === playerId) return state.matchup.rightPlayer;
    return null;
  }

  function valueForPlayer(question, playerId) {
    return playerId === state.matchup.leftPlayer.id ? question.leftValue : question.rightValue;
  }

  function formatValue(question, playerId) {
    var value = valueForPlayer(question, playerId);

    if (question.valueType === "date") {
      return new Intl.DateTimeFormat("hu-HU", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
      }).format(new Date(value + "T00:00:00Z"));
    }

    return value + " " + question.valueUnit;
  }

  function configureHome() {
    elements.homeLeftPlayer.textContent = state.matchup.leftPlayer.shortName;
    elements.homeRightPlayer.textContent = state.matchup.rightPlayer.shortName + "?";
    elements.homeDescription.textContent = state.matchup.description;
  }

  async function loadGameData() {
    try {
      var responses = await Promise.all([
        fetch("../data/matchups.json", { cache: "no-store" }),
        fetch("../data/questions.json", { cache: "no-store" })
      ]);

      responses.forEach(function ensureSuccessfulResponse(response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
      });

      var data = await Promise.all(responses.map(function parseResponse(response) {
        return response.json();
      }));
      var matchupConfig = data[0];
      var bank = data[1];
      var matchupValidation = window.VARGAS_DUEL_SCHEMA.validateMatchupConfig(matchupConfig);
      var bankValidation = window.VARGAS_DUEL_SCHEMA.validateQuestionBank(bank, matchupConfig);

      if (!matchupValidation.valid || !bankValidation.valid) {
        console.error("[VARGAS Játékospárbaj] Hibás matchup-adatok:", matchupValidation.errors);
        console.error("[VARGAS Játékospárbaj] Hibás kérdésbank:", bankValidation.errors);
        throw new Error("Érvénytelen játékadat");
      }

      state.matchup = matchupConfig.matchups.find(function findMatchup(matchup) {
        return matchup.id === MATCHUP_ID;
      });

      if (!state.matchup || bank.matchupId !== MATCHUP_ID) {
        throw new Error("A jóváhagyott matchup nem található");
      }

      state.bank = bank;
      configureHome();
      elements.loadStatus.textContent = bank.questions.length + " ellenőrzött összehasonlítás készen áll.";
      elements.startButton.disabled = false;
    } catch (error) {
      console.error("[VARGAS Játékospárbaj] A játékadatok nem tölthetők be:", error);
      setLoadingError("Az adatok nem tölthetők be. Indítsd a projektet helyi HTTP-szerverről.");
    }
  }

  function resetAnswerState() {
    state.answered = false;
    elements.feedback.hidden = true;
    elements.feedback.className = "feedback";
    elements.nextButton.hidden = true;

    elements.playerButtons.forEach(function resetButton(button) {
      button.disabled = false;
      button.classList.remove("is-correct", "is-wrong", "is-muted");
      button.removeAttribute("aria-pressed");
      button.querySelector(".player-value").hidden = true;
    });
  }

  function renderPlayerButtons(question) {
    elements.playerButtons.forEach(function renderButton(button, index) {
      var player = state.visualPlayers[index];
      button.dataset.playerId = player.id;
      button.querySelector(".player-name").textContent = player.displayName;
      button.querySelector(".player-value").textContent = formatValue(question, player.id);
      button.setAttribute("aria-label", player.displayName);
    });
  }

  function renderQuestion() {
    var question = state.questions[state.index];
    var displayIndex = state.index + 1;

    resetAnswerState();
    renderPlayerButtons(question);
    elements.questionIndex.textContent = String(displayIndex);
    elements.questionTotal.textContent = String(QUESTIONS_PER_GAME);
    elements.score.textContent = String(state.score);
    elements.questionCategory.textContent = CATEGORY_LABELS[question.category] || "Összehasonlítás";
    elements.questionText.textContent = question.prompt;
    elements.progress.setAttribute("aria-valuenow", String(displayIndex));
    elements.progressBar.style.width = (displayIndex / QUESTIONS_PER_GAME * 100) + "%";
    elements.nextButton.innerHTML = displayIndex === QUESTIONS_PER_GAME
      ? "Eredmény <span aria-hidden=\"true\">→</span>"
      : "Következő kérdés <span aria-hidden=\"true\">→</span>";

    window.requestAnimationFrame(function focusQuestion() {
      elements.questionText.focus();
    });
  }

  function updateBreakdown(question, isCorrect) {
    var bucket = state.breakdown[question.correctPlayerId];
    bucket.total += 1;
    if (isCorrect) bucket.correct += 1;
  }

  function renderSources(question) {
    var sources = [{ title: question.sourceTitle, url: question.sourceUrl }]
      .concat(question.secondarySources || []);

    elements.feedbackSources.replaceChildren();
    sources.forEach(function addSource(source, index) {
      var link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = (sources.length > 1 ? "Forrás " + (index + 1) + ": " : "Forrás: ") + source.title + " ↗";
      elements.feedbackSources.appendChild(link);
    });
  }

  function handleAnswer(event) {
    if (state.answered) return;

    var selectedButton = event.currentTarget;
    var selectedPlayerId = selectedButton.dataset.playerId;
    var question = state.questions[state.index];
    var correctPlayer = playerById(question.correctPlayerId);
    var isCorrect = selectedPlayerId === question.correctPlayerId;

    state.answered = true;
    if (isCorrect) state.score += 1;
    updateBreakdown(question, isCorrect);
    elements.score.textContent = String(state.score);

    elements.playerButtons.forEach(function markButton(button) {
      var playerId = button.dataset.playerId;
      button.disabled = true;
      button.setAttribute("aria-pressed", button === selectedButton ? "true" : "false");
      button.querySelector(".player-value").hidden = false;

      if (playerId === question.correctPlayerId) {
        button.classList.add("is-correct");
      } else if (button === selectedButton) {
        button.classList.add("is-wrong");
      } else {
        button.classList.add("is-muted");
      }
    });

    elements.feedback.classList.add(isCorrect ? "is-correct" : "is-wrong");
    elements.feedbackIcon.textContent = isCorrect ? "✓" : "×";
    elements.feedbackVerdict.textContent = (isCorrect ? "Helyes — " : "Nem ez volt — ") + correctPlayer.shortName + ".";
    elements.feedbackExplanation.textContent = question.explanation;
    elements.feedbackScope.textContent = "Adatkör: " + question.statScope;
    renderSources(question);
    elements.feedback.hidden = false;
    elements.nextButton.hidden = false;

    window.requestAnimationFrame(function focusFeedback() {
      elements.feedback.focus();
    });
  }

  function getRating(score) {
    if (score <= 3) return "Még bemelegítesz.";
    if (score <= 6) return "Stabil focitudás.";
    if (score <= 8) return "Komoly statisztikatudás!";
    return "Igazi VARGAS-adatszakértő!";
  }

  function showResult() {
    var leftPlayer = state.matchup.leftPlayer;
    var rightPlayer = state.matchup.rightPlayer;
    var leftResult = state.breakdown[leftPlayer.id];
    var rightResult = state.breakdown[rightPlayer.id];

    elements.finalScore.textContent = String(state.score);
    elements.resultTitle.textContent = getRating(state.score);
    elements.resultCopy.textContent = state.score + " helyes válaszod lett 10-ből.";
    elements.leftBreakdownName.textContent = leftPlayer.shortName + " volt a helyes válasz";
    elements.leftBreakdownScore.textContent = leftResult.correct + " / " + leftResult.total;
    elements.rightBreakdownName.textContent = rightPlayer.shortName + " volt a helyes válasz";
    elements.rightBreakdownScore.textContent = rightResult.correct + " / " + rightResult.total;
    showScreen("result");

    window.requestAnimationFrame(function focusResult() {
      elements.resultTitle.focus();
    });
  }

  function handleNext() {
    if (!state.answered) return;

    if (state.index === QUESTIONS_PER_GAME - 1) {
      showResult();
      return;
    }

    state.index += 1;
    renderQuestion();
  }

  function startGame() {
    var leftPlayer = state.matchup && state.matchup.leftPlayer;
    var rightPlayer = state.matchup && state.matchup.rightPlayer;

    if (!state.bank || state.bank.questions.length < QUESTIONS_PER_GAME || !leftPlayer || !rightPlayer) return;

    state.questions = shuffled(state.bank.questions).slice(0, QUESTIONS_PER_GAME);
    state.visualPlayers = randomNumber() < 0.5 ? [leftPlayer, rightPlayer] : [rightPlayer, leftPlayer];
    state.index = 0;
    state.score = 0;
    state.answered = false;
    state.breakdown = Object.create(null);
    state.breakdown[leftPlayer.id] = { correct: 0, total: 0 };
    state.breakdown[rightPlayer.id] = { correct: 0, total: 0 };
    showScreen("quiz");
    renderQuestion();
  }

  elements.startButton.addEventListener("click", startGame);
  elements.replayButton.addEventListener("click", startGame);
  elements.nextButton.addEventListener("click", handleNext);
  elements.playerButtons.forEach(function bindAnswer(button) {
    button.addEventListener("click", handleAnswer);
  });

  showScreen("home");
  loadGameData();
}());
