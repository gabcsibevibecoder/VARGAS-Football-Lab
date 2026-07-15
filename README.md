# VARGAS Football Lab

Interaktív, mobil-first focis játékplatform. Elkészült játékok:

## 🎮 „Ki ez a játékos?"

4 állítás alapján kell kitalálni, melyik futballistáról van szó. 10 kérdéses kör,
4 válaszlehetőség, fokozatos nyom-felfedés, pontszámolás, eredménykártya és újrajátszás.

**Kategóriák:** Magyar játékosok 🇭🇺 · Jelenlegi sztárok ⭐ · Régi legendák 🏆 · Kapusok 🧤 · Vegyes 🎲

## ✅ „VARGAS Ténypróba — Igaz vagy hamis?”

10 véletlenszerű focis állítás, két válaszlehetőség és minden döntés után azonnali, forrással ellátott magyarázat. Nincs időlimit; az újrajátszás minden alkalommal új kérdéssorrendet választ a kérdésbankból.

---

## ▶️ Futtatás

A projekt **tiszta HTML/CSS/JS** — nincs build és nincs telepítendő csomag. A JSON-kérdésbank miatt a teljes projektet helyi HTTP-szerverről ajánlott futtatni.

### 1. Helyi szerver (ajánlott)

Indíts statikus szervert a repository gyökeréből:

```
python -m http.server 8123
```

Landing oldal: `http://localhost:8123/`

VARGAS Ténypróba: `http://localhost:8123/games/igaz-vagy-hamis/app/`

### 2. A „Ki ez a játékos?” közvetlen megnyitása

Az első játék továbbra is működik `file://` alól, mert az adatokat JavaScript-fájlból olvassa:

```
games/Ki-ez-a-játékos/app/index.html
```

---

## 📁 Felépítés

```
VARGAS-Football_Lab/
├── README.md
├── docs/                       # projekt-vízió, arculat, célközönség, szabályok
├── assets/                     # logók, színek, közösségi médiás képek
└── games/
    ├── Ki-ez-a-játékos/
    │   ├── projekt-leírása.md
    │   ├── game-spec.md
    │   ├── data-structure.md
    │   └── app/                # ← a futtatható modul
    │       ├── index.html
    │       ├── css/
    │       │   ├── brand.css   # közös VARGAS arculat (újrahasználható)
    │       │   └── game.css    # játék-specifikus elrendezés
    │       └── js/
    │           ├── data.js     # kategóriák + játékosok (adatvezérelt)
    │           ├── schema.js   # adat-validáció betöltéskor
    │           ├── utils.js    # segédfüggvények
    │           └── game.js     # játéklogika
    └── igaz-vagy-hamis/         # az új játékstruktúra referenciamintája
        ├── README.md
        ├── data/
        │   └── questions.json
        ├── assets/
        └── app/
            ├── index.html
            ├── css/game.css
            └── js/
                ├── schema.js
                └── game.js
```

Az új játékok egységes szerkezete: `data/`, `app/`, `assets/`, `README.md`. A régebbi „Ki ez a játékos?” modul átszervezése nem része a Sprint 2-nek, így annak működő útvonalai változatlanok maradtak.

---

## ➕ Új tartalom hozzáadása

A rendszer **adatvezérelt** — kód módosítása nélkül bővíthető. Csak a
`games/Ki-ez-a-játékos/app/js/data.js` fájlt kell szerkeszteni.

**Új játékos** (egy kategória `players` tömbjébe):

```js
{
  name: "Játékos Neve",
  clues: [                 // pontosan 4 állítás, a nehéztől a könnyűig
    "Legrejtélyesebb nyom.",
    "Második nyom.",
    "Harmadik nyom.",
    "Legárulkodóbb nyom."
  ],
  difficulty: 2,           // 1–3
  funFact: "Érdekesség, ami helyes válasz után jelenik meg.",
  distractors: null        // null = automatikus elterelők a kategóriából
}
```

**Új kategória** (a `categories` tömbbe): adj meg egy `id`-t (ASCII, kebab-case),
`name`-et, `emoji`-t és a `players` tömböt. A kezdőképernyőn automatikusan megjelenik.

A `schema.js` betöltéskor a böngésző konzoljára figyelmeztet, ha egy rekord hibás
(pl. nem pontosan 4 állítás).

### VARGAS Ténypróba

Az új kérdések a `games/igaz-vagy-hamis/data/questions.json` fájlba kerülnek. Minden rekordhoz kötelező az állítás, a helyes logikai válasz, a magyarázat, a nehézség, a kategória, a hivatalos forrás és az utolsó ellenőrzés dátuma. A részletes séma a játék saját `README.md` fájljában található.

---

## 🎨 Arculat

VARGAS ORIGINAL: fekete `#000000`, piros `#BD1522`, fehér `#FFFFFF`.
Sötét háttér, neon fények, nagy CTA-gombok, mobil-first, smooth animációk.

## 🌐 Támogatás

Bármely modern böngésző (Chrome, Edge, Firefox, Safari), asztali és mobil egyaránt.
A megosztás a Web Share API-t használja (mobilon natív megosztó), ennek hiányában
vágólapra másol.
