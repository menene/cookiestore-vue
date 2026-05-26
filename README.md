# Rama 08-performance - Optimizacion en Vue

Esta rama agrega optimizaciones especificas de Vue sin cambiar la experiencia del usuario.

## Objetivo

Mostrar que la optimizacion debe atacar trabajo real:

- no cargar todas las paginas en el bundle inicial;
- no repetir fetches del catalogo;
- no recalcular favoritos con busquedas lineales;
- no re-renderizar tarjetas que no cambiaron.

## Cambios

- Las rutas usan imports dinamicos: `component: () => import(...)`.
- `App.vue` usa `Suspense` con un fallback de ruta.
- `useFetchCookies()` cachea el resultado y comparte la peticion pendiente.
- `Catalogo.vue` usa un `Set` computado para favoritos.
- Las tarjetas del catalogo usan `v-memo`.

## Verificar

```bash
npm run test:run
npm run lint
npm run build
```

## Entorno

```bash
cp .env.example .env
npm install
npm run dev
```

## Ejecutar

```bash
npm install
npm run dev
```

La aplicacion queda en `http://localhost:5173`.
