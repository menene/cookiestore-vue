# Rama 03-context - Estado global con provide/inject

Esta rama resuelve el prop drilling de `02-router` moviendo el carrito a un provider nativo de Vue.

## Objetivo

Usar `provide` / `inject` para que cualquier componente dentro de la app pueda leer o modificar el carrito sin recibir props intermedias.

- `App.vue` llama `provideCart()`.
- `CartContext.js` mantiene `carrito` y `agregarAlCarrito`.
- `Navbar.vue`, `Cart.vue`, `CookieCard.vue` y `DetalleCookie.vue` usan `useCart()`.
- Las rutas ya no reciben props del carrito.

Esto es el equivalente Vue de centralizar estado con Context API en React.

## Conceptos

- `provide` para exponer dependencias desde un ancestro.
- `inject` para consumirlas en componentes descendientes.
- Composables como API publica del estado global.
- Eliminacion de props que solo atraviesan componentes.

## Ejecutar

```bash
npm install
npm run dev
```

La aplicacion queda en `http://localhost:5173`.
