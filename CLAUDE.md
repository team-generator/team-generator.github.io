# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Team Generator (formerly "Arma tu Equipo"): a PWA that splits a list of players into balanced teams by ability. UI text and many code comments are in Spanish; the plan is to make it bilingual (ES/EN) and general-purpose (not only football). Hosted on GitHub Pages at https://team-generator.github.io.

The repo has two parts:
- `futbolx/`: the React app (Create React App, Material-UI v4, notistack). Nearly all the app logic lives here.
- Repo root: a Spring Boot 2.1 / Java 8 app built from Heroku's `java-getting-started` template (that's why the root README is Heroku boilerplate). It mainly serves the compiled React build.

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

Backend (repo root):
```sh
./mvnw clean install                          # builds target/java-getting-started-1.0.jar
java -jar target/java-getting-started-1.0.jar # serves on $PORT, default 5000 (see Procfile)
```
`JDBC_DATABASE_URL` (in `.env` locally) is optional. Only the leftover `/db` demo endpoint uses Postgres.

## Deploying

The site is published at https://team-generator.github.io by `.github/workflows/deploy.yml`. Every push to `main` builds `futbolx/` with Node 16 (react-scripts 3 / webpack 4 does not build on Node 17+ without `NODE_OPTIONS=--openssl-legacy-provider`) and publishes `futbolx/build` to GitHub Pages. `homepage` in `futbolx/package.json` must match the public URL.

The app is fully static (players live in `localStorage`), so the Spring backend is not part of this deploy. The compiled files under `src/main/resources/{templates,public}` and the repo-root `index.html`/`manifest.json`/`logo.png` are leftovers from the old Heroku and manual GitHub Pages setups.

## Frontend architecture

- `MainPanel.js` is a single class component that holds all state: `playersCheckList` (array of `{player: {name, ability}, checked, teamNumber}`), `teamsNumber`, and the generated `teams`. Every mutation goes through `updatePlayersChecklist`, which also writes the list to `localStorage["players"]`. On load the list comes from `localStorage`. The client currently imports `model/PlayersClientMock` (returns `[]`), not `model/PlayersClient` (fetches `/players` from the backend).
- `teamNumber` on a player pins them to a specific team (0 = no preference). `generateTeams()` turns these into per-team `groups` constraints.
- `model/TeamGenerator.js` does the balancing by brute force. It builds permutations of the selected players (`CombinationGenerator.js`, forward and reversed), slices each into `quantity` teams (leftover players go to team 0), drops matches that break the pinned-group constraints, and picks the match with the lowest population variance of team ability sums (`VarianceProvider.js`). The cost grows factorially, so keep that in mind before changing it.
- `index.js` registers the service worker (CRA's, active only in production builds).
- `components/AppBar.js` holds the Facebook/Google login and the drawer menu (`MenuDrawer.tsx`; the project mixes JS and some TS).

## Backend notes

- `PlayersController` (`/players`) returns a hard-coded mock list with CORS open. `PrivacyController` serves `/politic` (the privacy policy page for the social login apps).
- `src/main/resources/public/googlecc4d4630c35fdade.html` is a Google site-verification file. Keep it.
