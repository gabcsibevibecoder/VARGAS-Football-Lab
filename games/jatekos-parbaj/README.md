# VARGAS Játékospárbaj

A Sprint 3 önálló, mobil-first játék-MVP-je. Az általános összehasonlító logika első és ebben a sprintben egyetlen tartalma a **Messi vagy Ronaldo?** matchup.

## Játékmenet

Kezdőképernyő → 10 véletlenszerű kérdés → játékosválasztás → pontos értékek, magyarázat és hivatalos forrás → eredmény → újrajátszás

Az MVP-ben nincs időlimit, döntetlen kérdés, játékosfotó, kategóriaválasztás, eredménytárolás, regisztráció, ranglista, backend vagy adatbázis.

## Könyvtárszerkezet

```text
jatekos-parbaj/
├── app/
│   ├── index.html
│   ├── css/game.css
│   └── js/
│       ├── schema.js
│       └── game.js
├── data/
│   ├── matchups.json
│   └── questions.json
├── assets/
│   └── README.md
└── README.md
```

Az alkalmazás nem projekt-szintű közös motor: kizárólag ennek a játéknak a mappájában működik, és nem módosítja a meglévő játékokat.

## Helyi indítás

A JSON-adatok betöltése miatt a projektet HTTP-n keresztül kell megnyitni:

```powershell
python -m http.server 8123
```

Ezután: `http://localhost:8123/games/jatekos-parbaj/app/`

Nincs buildlépés és nincs telepítendő csomag.

## Adatmodell

A `matchups.json` a játékospárt és a megjelenítési neveket tartalmazza. A kérdésbank rekordjainak fontos mezői:

- `matchupId`, `correctPlayerId`: a kérdés és a helyes játékos stabil azonosítója;
- `leftValue`, `rightValue`: az összehasonlítható értékek, amelyek csak válasz után láthatók;
- `comparisonMode`: `higher`, `lower`, `earlier` vagy `later`;
- `valueType`, `valueUnit`: az érték típusa és megjelenítési egysége;
- `category`, `difficulty`: későbbi szűréshez előkészített metaadat;
- `sourceTitle`, `sourceUrl`, opcionális `secondarySources`: hivatalos források;
- `checkedAt`, `isTimeSensitive`, `validUntil`, `statScope`: tartalmi érvényesség;
- `factVersion`: az ellenőrzött tényverzió, például `2026.1`.

A `schema.js` betöltéskor ellenőrzi a matchupot és a teljes kérdésbankot. Döntetlen, hibás összehasonlítás, hiányzó forrás vagy érvénytelen tényverzió esetén a játék nem indul el.

## MVP eredményképernyő

- összpontszám;
- eredmény azoknál a kérdéseknél, ahol Messi volt a helyes válasz;
- eredmény azoknál a kérdéseknél, ahol Ronaldo volt a helyes válasz;
- rövid eredményértékelés;
- „Újra játszom” lehetőség.
