# VARGAS Football Lab

A VARGAS Football Lab egy mobil-first, reszponzív focis játékoldal. A projekt célja,
hogy gyorsan elindítható, tanító jellegű kvízeket és játékokat kínáljon egységes
VARGAS vizuális környezetben, regisztráció nélkül.

## v0.1 Demo tartalma

- **Landing oldal** — a VARGAS játékok és közösségi csatornák bemutatása.
- **Ki ez a játékos?** — játékosfelismerés négy fokozatosan felfedett nyomból.
- **VARGAS Ténypróba** — tíz véletlenszerű igaz–hamis állítás azonnali,
  forrással ellátott magyarázattal.
- **Játékospárbaj: Messi vs Ronaldo** — tíz objektív összehasonlítás,
  azonnali eredménnyel és hivatalos forrásokkal.

## Helyi indítás

A projekt tiszta HTML, CSS és JavaScript; nincs buildlépés és nincs telepítendő
csomag. A JSON-adatfájlok miatt helyi HTTP-szerverről kell futtatni.

```text
python -m http.server 8123
```

Ezután nyisd meg: `http://localhost:8123/`

Közvetlen játékútvonalak:

- `http://localhost:8123/games/Ki-ez-a-játékos/app/`
- `http://localhost:8123/games/igaz-vagy-hamis/app/`
- `http://localhost:8123/games/jatekos-parbaj/app/`

## Projektstruktúra

```text
VARGAS-Football_Lab/
├── index.html
├── assets/
├── logo/
├── docs/
└── games/
    ├── Ki-ez-a-játékos/
    ├── igaz-vagy-hamis/
    └── jatekos-parbaj/
```

Az újabb játékmodulok saját `app/`, `data/`, `assets/` és `README.md` részt
használnak. A játékok kérdésbankjai adatvezérelten bővíthetők.

## Jelenlegi korlátozások

A v0.1 statikus demó. Még nem tartalmaz ranglistát, felhasználói profilt,
regisztrációt, adatmentést, backendet vagy online eredményszinkronizálást.
Az eredmények az oldal bezárása vagy frissítése után nem maradnak meg.

## Arculat és támogatás

A felület a VARGAS fekete–piros–fehér arculatát követi, mobile-first kialakítással.
Modern Chrome, Edge, Firefox és Safari böngészőkre készült.
