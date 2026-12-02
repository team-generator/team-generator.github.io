# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Team Generator (formerly "Arma tu Equipo"): a PWA that splits a list of players into balanced teams by ability. UI text and many code comments are in Spanish; the plan is to make it bilingual (ES/EN) and general-purpose (not only football). Hosted on GitHub Pages at https://team-generator.github.io.

The whole app lives in `futbolx/` (Create React App, Material-UI v4, notistack). There is no backend: the old Spring Boot/Heroku server was removed.

## Commands

Frontend (run inside `futbolx/`):
```sh
npm install
npm start               # dev server over HTTPS (HTTPS=true), for the Facebook/Google login SDKs
npm run start-windows   # same without the HTTPS env var syntax
npm run build           # production build into futbolx/build
npm test                # Jest watch mode (react-scripts)
npm test -- --watchAll=false App.test.js   # one test file, non-interactive
```

## Deploying

The site is published at https://team-generator.github.io by `.github/workflows/deploy.yml`. Every push to `main` builds `futbolx/` with Node 16 (react-scripts 3 / webpack 4 does not build on Node 17+ without `NODE_OPTIONS=--openssl-legacy-provider`) and publishes `futbolx/build` to GitHub Pages. `homepage` in `futbolx/package.json` must match the public URL.

The app is fully static: players live in `localStorage`.

## Frontend architecture

- `MainPanel.js` is a single class component that holds all state: `playersCheckList` (array of `{player: {name, ability}, checked, teamNumber}`), `teamsNumber`, and the generated `teams`. Every mutation goes through `updatePlayersChecklist`, which also writes the list to `localStorage["players"]`. On load the list comes from `localStorage` (`model/PlayersClientMock` just returns `[]`).
- `teamNumber` on a player pins them to a specific team (0 = no preference). `generateTeams()` turns these into per-team `groups` constraints.
- `model/TeamGenerator.js` does the balancing by brute force. It builds permutations of the selected players (`CombinationGenerator.js`, forward and reversed), slices each into `quantity` teams (leftover players go to team 0), drops matches that break the pinned-group constraints, and picks the match with the lowest population variance of team ability sums (`VarianceProvider.js`). The cost grows factorially, so keep that in mind before changing it.
- `index.js` registers the service worker (CRA's, active only in production builds).
- `components/AppBar.js` holds the Facebook/Google login and the drawer menu (`MenuDrawer.tsx`; the project mixes JS and some TS).
- `public/privacy.html` is the privacy policy that the Facebook/Google login apps link to. Keep it.
