# Pikapolonica meni

Spletni meni lokala Pikapolonica (Astro). Strani: `/` (izbira), `/pijaca`, `/hrana`, 404.

## Urejanje menija

Vsa vsebina (artikli, alergeni, cene, podatki podjetja) je v `src/data/menu.ts`.
Cena se pokaže, ko artiklu dodaš `prices`, npr. `{ name: 'Espresso', prices: ['1,50 €'] }`.

## Ukazi

| Ukaz              | Kaj naredi                               |
| :---------------- | :--------------------------------------- |
| `npm install`     | Namesti odvisnosti                       |
| `npm run dev`     | Zažene razvojni strežnik na `localhost:4321` |
| `npm run build`   | Zgradi stran v `./dist/`                 |
| `npm run preview` | Predogled zgrajene strani                |
