# Material Flux

A simulation of global material flows that runs in your browser:
**[www.material-flux.com](https://www.material-flux.com)**

Hundreds of firms (mines, refiners, cell makers, recyclers and traders) act on a world network.
Nobody scripts what happens. Each firm decides for itself whether to produce, buy, build or close,
and prices come out of those decisions. You are the regulator and fate at once: you set tariffs,
quotas and bans, close straits, open new deposits, and watch how the system responds.

It follows one material, lithium, through the battery economy: from mines to cells to recycling.
More materials may join over time.

## Run it locally

You need [Node.js](https://nodejs.org) 24 or newer.

```bash
npm install
npm run dev
```

`npm run build` makes the static site in `dist/`. There is no server part: everything runs in the
browser, and your run is stored there too.

## What the downloaded run contains

**Download run data** in the header gives one zip with two files:

- **A JSON file** with the whole run: the app version, the seed, your interventions, every weekly
  figure, every event and the world report. It describes itself: each metric has its unit and meaning
  in the file, so that a person or an AI agent can read it without the source code.
- **A CSV file** with one row per week and one column per metric, for a spreadsheet.

The same app version, seed, interventions and number of weeks rebuild exactly the same run.

## What is in the model

- All quantities are tonnes of lithium *content*, and mass balances every week: what was mined is
  in stocks, in products in use, in landfill or lost in conversion.
- One seeded random generator feeds every random draw. The same seed and the same player actions
  give the same run, bit for bit.
- The engine is in `src/sim/`. The numbers it starts from are in `src/worldbible/`, apart from the
  engine, so that you can read them and argue with them.

## Where the data come from

The world starts at the end of 2026. The starting state is calibrated to published data, among
others the USGS Mineral Commodity Summaries 2026, the IEA Global Critical Minerals Outlook 2026,
UN Comtrade trade records, Eurostat, EUR-Lex, and company filings.

Every starting number has a note with its value, source, year and grade: quoted from a source,
derived, or a model assumption. The app shows these notes under *data & sources*. The research
reports behind them are in [`docs/`](docs/data/README.md).

## What it is not

- It is not a forecast. The starting world is calibrated to published data; what happens after the
  first week is a model.
- It is not investment advice.
- It is not a complete map of the material world. It follows lithium only, and mostly the battery
  chain, which is 88 % of lithium use.
- Some numbers are assumptions, because no source was found. They are marked as such.

## Credit

Material Flux is a personal fun project by **[Jenda Perla](https://www.jendaperla.com)**. By day,
Jenda works in consulting, strategy, facilitation, sustainability, startups and innovation, and is
Strategic Ambassador at [Změna k lepšímu](https://www.klepsimu.cz). This simulation is a private playground, not a Změna
k lepšímu product. The mistakes are Jenda's own (and the AI's that helped to write it).

The idea was inspired by [life-simulation](https://github.com/dominikvytisk/life-simulation): do
not script interesting behaviour, build an environment rich enough for it to appear.

## Support

If you enjoy Material Flux, you can support the work on it here:
**[Support me on Ko-fi](https://ko-fi.com/W3Q32DAINN)**

## Licence

You may use, change and share this work if you credit it.

- **Code**: [Apache License 2.0](LICENSE). Keep the [`NOTICE`](NOTICE) file.
- **Research reports in `docs/`**: [CC BY 4.0](docs/LICENSE).
- **Work of others** in the code and the build: [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

Please credit it with a visible link, for example:

> Based on [Material Flux](https://www.material-flux.com) by Jenda Perla

This repository receives finished versions; development happens elsewhere.
