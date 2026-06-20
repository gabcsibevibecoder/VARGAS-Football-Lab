# VARGAS Football Lab

Interaktív, mobil-first focis játékplatform. Az első elkészült modul:

## 🎮 „Ki ez a játékos?"

4 állítás alapján kell kitalálni, melyik futballistáról van szó. 10 kérdéses kör,
4 válaszlehetőség, fokozatos nyom-felfedés, pontszámolás, eredménykártya és újrajátszás.

**Kategóriák:** Magyar játékosok 🇭🇺 · Jelenlegi sztárok ⭐ · Régi legendák 🏆 · Kapusok 🧤 · Vegyes 🎲

---

## ▶️ Futtatás

A modul **tiszta HTML/CSS/JS** — nincs build, nincs telepítés, nincs szerverfüggőség.

### 1. Legegyszerűbb mód (ajánlott)
Nyisd meg dupla kattintással:

```
games/Ki-ez-a-játékos/app/index.html
```

A játék `file://` alól is teljesen működik (nincs `fetch`, az adat sima `data.js`).

### 2. Helyi szerverrel (opcionális)
Ha mégis HTTP-n keresztül szeretnéd futtatni (pl. mobilról a hálózaton), indíts egy
statikus szervert az `app` mappából. Példák, ha van telepítve hozzá futtatókörnyezet:

```bash
# Python 3
python -m http.server 8123 --directory "games/Ki-ez-a-játékos/app"

# Node.js
npx serve "games/Ki-ez-a-játékos/app"
```

Majd nyisd meg: `http://localhost:8123/`

---

## 📁 Felépítés

```
VARGAS-Football_Lab/
├── README.md
├── docs/                       # projekt-vízió, arculat, célközönség, szabályok
├── assets/                     # logók, színek, közösségi médiás képek
└── games/
    └── Ki-ez-a-játékos/
        ├── projekt-leírása.md
        ├── game-spec.md
        ├── data-structure.md
        └── app/                # ← a futtatható modul
            ├── index.html
            ├── css/
            │   ├── brand.css   # közös VARGAS arculat (újrahasználható)
            │   └── game.css    # játék-specifikus elrendezés
            └── js/
                ├── data.js     # kategóriák + játékosok (adatvezérelt)
                ├── schema.js   # adat-validáció betöltéskor
                ├── utils.js    # segédfüggvények
                └── game.js     # játéklogika
```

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

---

## 🎨 Arculat

VARGAS ORIGINAL: fekete `#000000`, piros `#BD1522`, fehér `#FFFFFF`.
Sötét háttér, neon fények, nagy CTA-gombok, mobil-first, smooth animációk.

## 🌐 Támogatás

Bármely modern böngésző (Chrome, Edge, Firefox, Safari), asztali és mobil egyaránt.
A megosztás a Web Share API-t használja (mobilon natív megosztó), ennek hiányában
vágólapra másol.
