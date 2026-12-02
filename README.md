# Team Generator

Generador de equipos parejos: cargá jugadores con su nivel, elegí cuántos equipos querés y la app arma la combinación más balanceada. También podés fijar jugadores en un equipo determinado.

**https://team-generator.github.io**

## Desarrollo

La app está en `futbolx/` (Create React App + Material-UI).

```sh
cd futbolx
npm install
npm start        # servidor de desarrollo con HTTPS
npm test         # tests
npm run build    # build de producción en futbolx/build
```

`react-scripts 3` necesita Node 16. Con Node 17 o superior, usá `NODE_OPTIONS=--openssl-legacy-provider`.

## Deploy

Cada push a `main` compila y publica el sitio en GitHub Pages (`.github/workflows/deploy.yml`).
