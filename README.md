# Finance with Hardy

The files behind [financewithhardy.com](https://financewithhardy.com).

- `src/posts.js` holds the articles and the dates to watch
- `src/index.html` holds the design
- `docs/` is the finished website, made by `node build.mjs`. Do not edit it by hand.

Articles and design are © Finance with Hardy. All rights reserved. The fonts in `src/fonts` are under the SIL Open Font License.

## Markets page

The Markets page has its own layout; the other sections share one list. Its bonds and currencies come from `src/markets.js` and update by themselves, including the headlines above them. Inflation, India's policy rate, commodities and the release dates are typed in `markets` in `src/posts.js`, and need updating after each monthly release. The other policy rates come from `rates` in the same file.

## Industry page

The Industry page has its own layout too. Its figures, the company in focus and their sources are typed in `industry` in `src/posts.js`, and need updating when each publisher releases a new report. The newest industry article leads the page. Give each industry article an `industry` field (`banking`, `technology`, `energy`, `automobile`, `healthcare`, `consumer` or `manufacturing`), so that it takes the place of that industry's entry.

## Market pulse figures

`src/markets.js` holds the figures in the homepage's market pulse section. `tools/fetch_markets.mjs` writes it from the European Central Bank and US Treasury data services, and `.github/workflows/markets.yml` runs that twice each working day, rebuilds `docs/` and pushes the result to `main`. If a source fails or a figure looks wrong, the run fails and the site keeps its last good figures. After seven days without new figures, the section says it is out of date.
