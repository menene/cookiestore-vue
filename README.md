# Rama 04-hooks - Composables, lifecycle y datos

Esta rama mueve la carga de datos y la logica reusable a composables de Vue.

## Objetivo

Mostrar como Vue separa efectos, estado reusable y ciclo de vida con composables:

- `useFetchCookies()` carga el catalogo al montar.
- `useDebounce()` retrasa el filtro del buscador.
- `useLocalStorage()` persiste el carrito.
- `template refs` permiten enfocar el input cuando termina la carga.

El catalogo ya no viene de un array local: se obtiene desde una URL configurada con `VITE_API_URL`.

## Conceptos

- `onMounted` para efectos al montar.
- `watch` para reaccionar a cambios.
- `ref` para nodos del DOM.
- Composables como unidades reutilizables.
- Estado persistente en `localStorage`.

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
