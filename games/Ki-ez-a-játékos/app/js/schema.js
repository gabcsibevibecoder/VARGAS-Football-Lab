/*
 * VARGAS Football Lab — adat-validáció
 * Betöltéskor lefut, és a konzolra figyelmeztet a hibás rekordoknál.
 * NEM állítja meg a játékot — csak segíti a tartalomgyártást.
 */
(function validateGameData() {
  var data = window.GAME_DATA;
  var problems = [];

  if (!data || !Array.isArray(data.categories)) {
    console.error("[VARGAS] GAME_DATA hiányzik vagy hibás: nincs categories tömb.");
    return;
  }

  var seenCategoryIds = {};

  data.categories.forEach(function (cat, ci) {
    var where = 'Kategória[' + ci + '] "' + (cat && cat.name) + '"';

    if (!cat.id) problems.push(where + ": hiányzó id.");
    else if (seenCategoryIds[cat.id]) problems.push(where + ": duplikált id (" + cat.id + ").");
    else seenCategoryIds[cat.id] = true;

    if (!cat.name) problems.push(where + ": hiányzó név.");
    if (!Array.isArray(cat.players)) {
      problems.push(where + ": hiányzó players tömb.");
      return;
    }
    if (cat.players.length < 4) {
      problems.push(where + ": legalább 4 játékos kell (a 4 válaszhoz), jelenleg " + cat.players.length + ".");
    }
    if (cat.players.length < 10) {
      problems.push(where + ": kevesebb mint 10 játékos — a 10 kérdéses kör nem lesz teljes (" + cat.players.length + ").");
    }

    var seenNames = {};
    cat.players.forEach(function (p, pi) {
      var pWhere = where + " → játékos[" + pi + '] "' + (p && p.name) + '"';

      if (!p.name) problems.push(pWhere + ": hiányzó név.");
      else if (seenNames[p.name]) problems.push(pWhere + ": duplikált név a kategórián belül.");
      else seenNames[p.name] = true;

      if (!Array.isArray(p.clues) || p.clues.length !== 4) {
        problems.push(pWhere + ": pontosan 4 állítás kell, jelenleg " + (p.clues ? p.clues.length : 0) + ".");
      } else if (p.clues.some(function (c) { return typeof c !== "string" || !c.trim(); })) {
        problems.push(pWhere + ": üres vagy nem szöveges állítás.");
      }

      if (p.distractors != null) {
        if (!Array.isArray(p.distractors) || p.distractors.length !== 3) {
          problems.push(pWhere + ": kézi distractors esetén pontosan 3 nevet kell megadni.");
        } else if (p.distractors.indexOf(p.name) !== -1) {
          problems.push(pWhere + ": a distractors nem tartalmazhatja a helyes nevet.");
        }
      }
    });
  });

  if (problems.length) {
    console.warn("[VARGAS] Adat-validáció: " + problems.length + " probléma található:");
    problems.forEach(function (p) { console.warn("  • " + p); });
  } else {
    console.info("[VARGAS] Adat-validáció rendben ✓ (" + data.categories.length + " kategória).");
  }
})();
