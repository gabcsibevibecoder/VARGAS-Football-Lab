(function initGame() {
  "use strict";

  var QUESTIONS_PER_GAME = 10;

  var screens = {
    home: document.getElementById("screen-home"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result")
  };

  var elements = {
    startButton: document.getElementById("start-button"),
    loadStatus: document.getElementById("load-status"),
    questionIndex: document.getElementById("question-index"),
    questionTotal: document.getElementById("question-total"),
    score: document.getElementById("score"),
    progress: document.querySelector(".progress-track"),
    progressBar: document.getElementById("progress-bar"),
    questionText: document.getElementById("question-text"),
    answerButtons: Array.from(document.querySelectorAll(".answer-button")),
    feedback: document.getElementById("feedback"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackVerdict: document.getElementById("feedback-verdict"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    feedbackSource: document.getElementById("feedback-source"),
    nextButton: document.getElementById("next-button"),
    finalScore: document.getElementById("final-score"),
    resultEmoji: document.getElementById("result-emoji"),
    resultTitle: document.getElementById("result-title"),
    resultCopy: document.getElementById("result-copy"),
    replayButton: document.getElementById("replay-button")
  };

  var state = {
    bank: null,
    questions: [],
    index: 0,
    score: 0,
    answered: false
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

  async function loadQuestionBank() {
    try {
      var response = await fetch("../data/questions.json", { cache: "no-store" });

      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }

      var bank = await response.json();
      var validation = window.VARGAS_QUESTION_SCHEMA.validateQuestionBank(bank);

      if (!validation.valid) {
        console.error("[VARGAS Ténypróba] Hibás kérdésbank:", validation.errors);
        throw new Error("Érvénytelen kérdésbank");
      }

      state.bank = bank;
      elements.loadStatus.textContent = bank.questions.length + " ellenőrzött állítás készen áll.";
      elements.startButton.disabled = false;
    } catch (error) {
      console.error("[VARGAS Ténypróba] A kérdésbank nem tölthető be:", error);
      setLoadingError("A kérdések nem tölthetők be. Indítsd a projektet helyi HTTP-szerverről.");
    }
  }

  function resetAnswerState() {
    state.answered = false;
    elements.feedback.hidden = true;
    elements.feedback.className = "feedback";
    elements.nextButton.hidden = true;

    elements.answerButtons.forEach(function resetButton(button) {
      button.disabled = false;
      button.classList.remove("is-correct", "is-wrong", "is-muted");
      button.removeAttribute("aria-pressed");
    });
  }

  function renderQuestion() {
    var question = state.questions[state.index];
    var displayIndex = state.index + 1;

    resetAnswerState();
    elements.questionIndex.textContent = String(displayIndex);
    elements.questionTotal.textContent = String(QUESTIONS_PER_GAME);
    elements.score.textContent = String(state.score);
    elements.questionText.textContent = question.statement;
    elements.progress.setAttribute("aria-valuenow", String(displayIndex));
    elements.progressBar.style.width = (displayIndex / QUESTIONS_PER_GAME * 100) + "%";
    elements.nextButton.innerHTML = displayIndex === QUESTIONS_PER_GAME
      ? "Eredmény <span aria-hidden=\"true\">→</span>"
      : "Következő kérdés <span aria-hidden=\"true\">→</span>";

    window.requestAnimationFrame(function focusQuestion() {
      elements.questionText.focus();
    });
  }

  function handleAnswer(event) {
    if (state.answered) return;

    var selectedButton = event.currentTarget;
    var selectedAnswer = selectedButton.dataset.answer === "true";
    var question = state.questions[state.index];
    var isCorrect = selectedAnswer === question.answer;

    state.answered = true;
    if (isCorrect) state.score += 1;
    elements.score.textContent = String(state.score);

    elements.answerButtons.forEach(function markButton(button) {
      var buttonAnswer = button.dataset.answer === "true";
      button.disabled = true;
      button.setAttribute("aria-pressed", button === selectedButton ? "true" : "false");

      if (buttonAnswer === question.answer) {
        button.classList.add("is-correct");
      } else if (button === selectedButton) {
        button.classList.add("is-wrong");
      } else {
        button.classList.add("is-muted");
      }
    });

    elements.feedback.classList.add(isCorrect ? "is-correct" : "is-wrong");
    elements.feedbackIcon.textContent = isCorrect ? "✓" : "×";
    elements.feedbackVerdict.textContent = (isCorrect ? "Helyes — " : "Nem ez a válasz — ") + (question.answer ? "Igaz." : "Hamis.");
    elements.feedbackExplanation.textContent = question.explanation;
    elements.feedbackSource.href = question.source.url;
    elements.feedbackSource.textContent = "Forrás: " + question.source.title + " ↗";
    elements.feedback.hidden = false;
    elements.nextButton.hidden = false;

    window.requestAnimationFrame(function focusFeedback() {
      elements.feedback.focus();
    });
  }

  function getRating(score) {
    if (score <= 3) {
      return { emoji: "🟢", title: "Még bemelegítesz." };
    }
    if (score <= 6) {
      return { emoji: "⚽", title: "Stabil focirajongó." };
    }
    if (score <= 8) {
      return { emoji: "🔥", title: "Komoly futballtudás!" };
    }
    return { emoji: "🏆", title: "Igazi VARGAS-szakértő!" };
  }

  function showResult() {
    var rating = getRating(state.score);

    elements.finalScore.textContent = String(state.score);
    elements.resultEmoji.textContent = rating.emoji;
    elements.resultTitle.textContent = rating.title;
    elements.resultCopy.textContent = state.score + " helyes válaszod lett 10-ből. Indíts új kört, és próbálj ki tíz másik állítást!";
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
    if (!state.bank || state.bank.questions.length < QUESTIONS_PER_GAME) return;

    state.questions = shuffled(state.bank.questions).slice(0, QUESTIONS_PER_GAME);
    state.index = 0;
    state.score = 0;
    showScreen("quiz");
    renderQuestion();
  }

  elements.startButton.addEventListener("click", startGame);
  elements.replayButton.addEventListener("click", startGame);
  elements.nextButton.addEventListener("click", handleNext);
  elements.answerButtons.forEach(function bindAnswer(button) {
    button.addEventListener("click", handleAnswer);
  });

  showScreen("home");
  loadQuestionBank();
}());
