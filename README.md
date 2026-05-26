# Rama 01-intro - Estado local con Vue

Esta rama construye la primera version de CookieStore con Vue 3.

## Objetivo

Entender el flujo basico de datos en Vue:

- `App.vue` mantiene el estado del carrito con `ref`.
- `CookieCard.vue` recibe una galleta por `props`.
- `CookieCard.vue` emite un evento `agregar`.
- `Cart.vue` recibe el carrito por `props` y calcula el total.

Todavia no hay rutas, contexto ni persistencia. Todo vive cerca de la raiz para que el flujo sea visible.

## Conceptos

- `ref` para estado reactivo.
- `props` para pasar datos hacia abajo.
- `emit` para comunicar eventos hacia arriba.
- Renderizado de listas con `v-for`.
- Clases dinamicas con `:class`.

## Ejecutar

```bash
npm install
npm run dev
```

La aplicacion queda en `http://localhost:5173`.
