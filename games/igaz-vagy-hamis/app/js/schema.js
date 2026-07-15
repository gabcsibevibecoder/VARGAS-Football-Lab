(function initQuestionSchema(root, factory) {
  "use strict";

  var api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.VARGAS_QUESTION_SCHEMA = api;
  }
}(typeof globalThis !== "undefined" ? globalThis : this, function createQuestionSchema() {
  "use strict";

  var ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isValidDate(value) {
    if (!hasText(value) || !DATE_PATTERN.test(value)) return false;
    var parsed = new Date(value + "T00:00:00Z");
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }

  function isHttpsUrl(value) {
    if (!hasText(value)) return false;

    try {
      return new URL(value).protocol === "https:";
    } catch (error) {
      return false;
    }
  }

  function validateQuestionBank(bank) {
    var errors = [];
    var seenIds = Object.create(null);

    if (!bank || typeof bank !== "object" || Array.isArray(bank)) {
      return { valid: false, errors: ["A kérdésbank gyökéreleme nem objektum."] };
    }

    if (!Number.isInteger(bank.version) || bank.version < 1) {
      errors.push("A kérdésbank version mezője hiányzik vagy hibás.");
    }

    if (!hasText(bank.game)) {
      errors.push("A kérdésbank game mezője hiányzik.");
    }

    if (!isValidDate(bank.lastUpdated)) {
      errors.push("A kérdésbank lastUpdated mezője nem érvényes YYYY-MM-DD dátum.");
    }

    if (!Array.isArray(bank.questions)) {
      errors.push("A questions mezőnek tömbnek kell lennie.");
      return { valid: false, errors: errors };
    }

    if (bank.questions.length < 10) {
      errors.push("Legalább 10 kérdés szükséges egy teljes játékhoz.");
    }

    bank.questions.forEach(function validateQuestion(question, index) {
      var path = "questions[" + index + "]";

      if (!question || typeof question !== "object" || Array.isArray(question)) {
        errors.push(path + ": a kérdés nem objektum.");
        return;
      }

      if (!hasText(question.id) || !ID_PATTERN.test(question.id)) {
        errors.push(path + ": az id kötelező és kebab-case formátumú legyen.");
      } else if (seenIds[question.id]) {
        errors.push(path + ": duplikált id (" + question.id + ").");
      } else {
        seenIds[question.id] = true;
      }

      if (!hasText(question.statement)) {
        errors.push(path + ": hiányzó állítás.");
      }

      if (typeof question.answer !== "boolean") {
        errors.push(path + ": az answer mező csak true vagy false lehet.");
      }

      if (!hasText(question.explanation)) {
        errors.push(path + ": hiányzó magyarázat.");
      }

      if (!Number.isInteger(question.difficulty) || question.difficulty < 1 || question.difficulty > 3) {
        errors.push(path + ": a difficulty értéke 1, 2 vagy 3 lehet.");
      }

      if (!hasText(question.category) || !ID_PATTERN.test(question.category)) {
        errors.push(path + ": a category kötelező és kebab-case formátumú legyen.");
      }

      if (!question.source || typeof question.source !== "object") {
        errors.push(path + ": hiányzó forrásobjektum.");
      } else {
        if (!hasText(question.source.title)) {
          errors.push(path + ": hiányzó forráscím.");
        }
        if (!isHttpsUrl(question.source.url)) {
          errors.push(path + ": a forrás URL-je csak érvényes HTTPS-cím lehet.");
        }
      }

      if (!isValidDate(question.lastReviewed)) {
        errors.push(path + ": a lastReviewed mező nem érvényes YYYY-MM-DD dátum.");
      }
    });

    return { valid: errors.length === 0, errors: errors };
  }

  return {
    validateQuestionBank: validateQuestionBank
  };
}));
