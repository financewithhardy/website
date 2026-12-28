# Finance with Hardy

The files behind [financewithhardy.com](https://financewithhardy.com).

- `src/posts.js` holds the articles and the dates to watch
- `src/index.html` holds the design
- `docs/` is the finished website, made by `node build.mjs`. Do not edit it by hand.

Articles and design are © Finance with Hardy. All rights reserved. The fonts in `src/fonts` are under the SIL Open Font License.

## Market pulse figures

`src/markets.js` holds the figures in the homepage's market pulse section. `tools/fetch_markets.mjs` writes it from the European Central Bank and US Treasury data services, and `.github/workflows/markets.yml` runs that twice each working day, rebuilds `docs/` and pushes the result to `main`. If a source fails or a figure looks wrong, the run fails and the site keeps its last good figures. After seven days without new figures, the section says it is out of date.
