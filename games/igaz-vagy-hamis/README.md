# VARGAS Ténypróba — Igaz vagy hamis?

A Sprint 2 önálló, mobil-first játék-MVP-je. Tíz véletlenszerű focis állítást választ a kérdésbankból, minden válasz után azonnali magyarázatot és hivatalos forrást mutat.

## Játékfolyam

Kezdőképernyő → Start → Kérdés → Igaz/Hamis → Magyarázat → Következő → 10. kérdés → Eredmény → Újra játszom

Az MVP-ben nincs időlimit, regisztráció, ranglista, backend, adatbázis vagy helyi eredménytárolás.

## Könyvtárszerkezet

```text
igaz-vagy-hamis/
├── app/                    # futtatható játék
│   ├── index.html
│   ├── css/game.css
│   └── js/
│       ├── schema.js       # kérdésbank-validáció
│       └── game.js         # játékállapot és képernyőfolyam
├── data/
│   └── questions.json      # verziózott kérdésbank
├── assets/
│   └── README.md           # játék-specifikus assetek helye
└── README.md
```

Ez a szerkezet a későbbi játékok mintája: minden játék saját `app/`, `data/`, `assets/` könyvtárat és saját dokumentációt kap. A közös, jóváhagyott VARGAS-logók továbbra is a projekt gyökerének `logo/` mappájából töltődnek be, így nem keletkeznek duplikált márkaassetek.

## Helyi indítás

A kérdésbank JSON-fájlként töltődik be, ezért a projektet HTTP-n keresztül kell megnyitni:

```powershell
python -m http.server 8123
```

Ezután: `http://localhost:8123/games/igaz-vagy-hamis/app/`

Nincs buildlépés és nincs telepítendő csomag.

## Kérdésmodell

Minden kérdés kötelező mezői:

- `id`: egyedi, kebab-case azonosító;
- `statement`: az eldöntendő állítás;
- `answer`: logikai `true` vagy `false`;
- `explanation`: rövid, tanító visszajelzés;
- `difficulty`: `1`, `2` vagy `3`;
- `category`: stabil, kebab-case kategóriaazonosító;
- `source.title` és `source.url`: hivatalos forrás HTTPS-linkkel;
- `lastReviewed`: az utolsó tartalmi ellenőrzés dátuma `YYYY-MM-DD` formában.

A `schema.js` betöltéskor ellenőrzi a teljes kérdésbankot. Hibás adat esetén a játék nem indul el, és a problémák megjelennek a böngésző konzolján.

## Eredményszintek

- 0–3: 🟢 Még bemelegítesz.
- 4–6: ⚽ Stabil focirajongó.
- 7–8: 🔥 Komoly futballtudás!
- 9–10: 🏆 Igazi VARGAS-szakértő!
