# Simulacion Auditoria BPA

Aplicacion React con Vite para ejecutar una simulacion de auditoria BPA.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de produccion

```bash
npm run build
```

## Publicacion en GitHub Pages

El repositorio incluye un workflow en `.github/workflows/deploy-pages.yml`.
Cuando se haga push a la rama `main`, GitHub Actions generara el build y lo publicara en GitHub Pages.

En GitHub, configura Pages con:

- Source: GitHub Actions
- Branch principal: `main`
