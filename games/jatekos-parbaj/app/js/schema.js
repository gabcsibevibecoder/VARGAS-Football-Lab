(function initDuelSchema(root, factory) {
  "use strict";

  var api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.VARGAS_DUEL_SCHEMA = api;
  }
}(typeof globalThis !== "undefined" ? globalThis : this, function createDuelSchema() {
  "use strict";

  var ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
  var FACT_VERSION_PATTERN = /^\d{4}\.\d+$/;
  var COMPARISON_MODES = ["higher", "lower", "earlier", "later"];
  var VALUE_TYPES = ["number", "date"];

  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isValidId(value) {
    return hasText(value) && ID_PATTERN.test(value);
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

  function findMatchup(config, matchupId) {
    if (!config || !Array.isArray(config.matchups)) return null;
    return config.matchups.find(function match(item) {
      return item && item.id === matchupId;
    }) || null;
  }

  function expectedWinner(question, matchup) {
    var leftValue = question.leftValue;
    var rightValue = question.rightValue;
    var leftWins = false;

    if (question.comparisonMode === "higher") leftWins = leftValue > rightValue;
    if (question.comparisonMode === "lower") leftWins = leftValue < rightValue;
    if (question.comparisonMode === "earlier") leftWins = leftValue < rightValue;
    if (question.comparisonMode === "later") leftWins = leftValue > rightValue;

    return leftWins ? matchup.leftPlayer.id : matchup.rightPlayer.id;
  }

  function validateMatchupConfig(config) {
    var errors = [];
    var seenMatchups = Object.create(null);

    if (!config || typeof config !== "object" || Array.isArray(config)) {
      return { valid: false, errors: ["A matchup-konfiguráció gyökéreleme nem objektum."] };
    }

    if (!Number.isInteger(config.schemaVersion) || config.schemaVersion < 1) {
      errors.push("A matchup-konfiguráció schemaVersion mezője hiányzik vagy hibás.");
    }

    if (!isValidDate(config.lastUpdated)) {
      errors.push("A matchup-konfiguráció lastUpdated mezője nem érvényes dátum.");
    }

    if (!Array.isArray(config.matchups) || config.matchups.length === 0) {
      errors.push("Legalább egy matchup szükséges.");
      return { valid: false, errors: errors };
    }

    config.matchups.forEach(function validateMatchup(matchup, index) {
      var path = "matchups[" + index + "]";

      if (!matchup || typeof matchup !== "object" || Array.isArray(matchup)) {
        errors.push(path + ": a matchup nem objektum.");
        return;
      }

      if (!isValidId(matchup.id)) {
        errors.push(path + ": az id kötelező és kebab-case formátumú legyen.");
      } else if (seenMatchups[matchup.id]) {
        errors.push(path + ": duplikált matchup id.");
      } else {
        seenMatchups[matchup.id] = true;
      }

      if (!hasText(matchup.title) || !hasText(matchup.description)) {
        errors.push(path + ": hiányzó cím vagy leírás.");
      }

      ["leftPlayer", "rightPlayer"].forEach(function validatePlayer(key) {
        var player = matchup[key];
        if (!player || typeof player !== "object") {
          errors.push(path + ": hiányzó " + key + ".");
          return;
        }
        if (!isValidId(player.id) || !hasText(player.displayName) || !hasText(player.shortName)) {
          errors.push(path + ": a(z) " + key + " adatai hiányosak.");
        }
      });

      if (matchup.leftPlayer && matchup.rightPlayer && matchup.leftPlayer.id === matchup.rightPlayer.id) {
        errors.push(path + ": a két játékos azonosítója nem lehet azonos.");
      }
    });

    return { valid: errors.length === 0, errors: errors };
  }

  function validateQuestionBank(bank, config) {
    var errors = [];
    var seenIds = Object.create(null);

    if (!bank || typeof bank !== "object" || Array.isArray(bank)) {
      return { valid: false, errors: ["A kérdésbank gyökéreleme nem objektum."] };
    }

    if (!Number.isInteger(bank.schemaVersion) || bank.schemaVersion < 1) {
      errors.push("A kérdésbank schemaVersion mezője hiányzik vagy hibás.");
    }

    if (!hasText(bank.game) || !isValidId(bank.matchupId)) {
      errors.push("A kérdésbank game vagy matchupId mezője hiányzik.");
    }

    if (!isValidDate(bank.lastUpdated)) {
      errors.push("A kérdésbank lastUpdated mezője nem érvényes dátum.");
    }

    var matchup = findMatchup(config, bank.matchupId);
    if (!matchup) {
      errors.push("A kérdésbankhoz nem található matchup-konfiguráció.");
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

      if (!isValidId(question.id)) {
        errors.push(path + ": az id kötelező és kebab-case formátumú legyen.");
      } else if (seenIds[question.id]) {
        errors.push(path + ": duplikált id (" + question.id + ").");
      } else {
        seenIds[question.id] = true;
      }

      if (question.matchupId !== bank.matchupId) {
        errors.push(path + ": a matchupId nem egyezik a kérdésbankéval.");
      }

      if (!hasText(question.prompt) || !hasText(question.explanation) || !hasText(question.statScope)) {
        errors.push(path + ": hiányzó kérdés, magyarázat vagy statScope.");
      }

      if (!isValidId(question.category)) {
        errors.push(path + ": a category kötelező és kebab-case formátumú legyen.");
      }

      if (!Number.isInteger(question.difficulty) || question.difficulty < 1 || question.difficulty > 3) {
        errors.push(path + ": a difficulty értéke 1, 2 vagy 3 lehet.");
      }

      if (COMPARISON_MODES.indexOf(question.comparisonMode) === -1) {
        errors.push(path + ": ismeretlen comparisonMode.");
      }

      if (VALUE_TYPES.indexOf(question.valueType) === -1) {
        errors.push(path + ": a valueType csak number vagy date lehet.");
      }

      if (!hasText(question.valueUnit)) {
        errors.push(path + ": hiányzó valueUnit.");
      }

      if (question.valueType === "number") {
        if (typeof question.leftValue !== "number" || !Number.isFinite(question.leftValue) ||
            typeof question.rightValue !== "number" || !Number.isFinite(question.rightValue)) {
          errors.push(path + ": számos összehasonlításhoz két véges szám szükséges.");
        }
        if (["higher", "lower"].indexOf(question.comparisonMode) === -1) {
          errors.push(path + ": number értékhez higher vagy lower összehasonlítás szükséges.");
        }
      }

      if (question.valueType === "date") {
        if (!isValidDate(question.leftValue) || !isValidDate(question.rightValue)) {
          errors.push(path + ": dátumos összehasonlításhoz két ISO-dátum szükséges.");
        }
        if (["earlier", "later"].indexOf(question.comparisonMode) === -1) {
          errors.push(path + ": date értékhez earlier vagy later összehasonlítás szükséges.");
        }
      }

      if (question.leftValue === question.rightValue) {
        errors.push(path + ": döntetlen rekord nem kerülhet az MVP-be.");
      }

      if (!hasText(question.sourceTitle) || !isHttpsUrl(question.sourceUrl)) {
        errors.push(path + ": hiányzó vagy érvénytelen hivatalos forrás.");
      }

      if (question.secondarySources !== undefined) {
        if (!Array.isArray(question.secondarySources)) {
          errors.push(path + ": a secondarySources mezőnek tömbnek kell lennie.");
        } else {
          question.secondarySources.forEach(function validateSecondarySource(source, sourceIndex) {
            if (!source || !hasText(source.title) || !isHttpsUrl(source.url)) {
              errors.push(path + ".secondarySources[" + sourceIndex + "]: hibás forrás.");
            }
          });
        }
      }

      if (!isValidDate(question.checkedAt)) {
        errors.push(path + ": a checkedAt mező nem érvényes dátum.");
      }

      if (typeof question.isTimeSensitive !== "boolean") {
        errors.push(path + ": az isTimeSensitive mező logikai érték legyen.");
      } else if (question.isTimeSensitive && !isValidDate(question.validUntil)) {
        errors.push(path + ": időérzékeny rekordhoz érvényes validUntil szükséges.");
      } else if (!question.isTimeSensitive && question.validUntil !== null) {
        errors.push(path + ": nem időérzékeny rekordnál a validUntil legyen null.");
      }

      if (!hasText(question.factVersion) || !FACT_VERSION_PATTERN.test(question.factVersion)) {
        errors.push(path + ": a factVersion formátuma például 2026.1 legyen.");
      }

      if (matchup) {
        var playerIds = [matchup.leftPlayer.id, matchup.rightPlayer.id];
        if (playerIds.indexOf(question.correctPlayerId) === -1) {
          errors.push(path + ": a correctPlayerId nem része a matchupnak.");
        } else if (question.leftValue !== question.rightValue &&
                   expectedWinner(question, matchup) !== question.correctPlayerId) {
          errors.push(path + ": a correctPlayerId nem egyezik az összehasonlított értékekkel.");
        }
      }
    });

    return { valid: errors.length === 0, errors: errors };
  }

  return {
    validateMatchupConfig: validateMatchupConfig,
    validateQuestionBank: validateQuestionBank
  };
}));
