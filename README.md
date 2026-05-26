# Rama 02-router - Vue Router y prop drilling

Esta rama agrega `vue-router` para convertir la tienda en una aplicacion de multiples paginas.

## Objetivo

Ver el problema que aparece cuando el estado sigue viviendo en `App.vue`, pero varias paginas necesitan leerlo o modificarlo.

- `App.vue` conserva el carrito.
- `Navbar.vue` recibe `cartCount`.
- `Catalogo.vue` recibe `carrito` y `agregarAlCarrito`.
- `DetalleCookie.vue` recibe `agregarAlCarrito`.

Esta rama deja el prop drilling visible a proposito. La siguiente rama lo resuelve con `provide` / `inject`.

## Conceptos

- `createRouter` y `createWebHistory`.
- `RouterLink` y `RouterView`.
- Rutas dinamicas con `/galleta/:id`.
- Navegacion programatica con `useRouter`.
- Lectura de parametros con `useRoute`.

## Ejecutar

```bash
npm install
npm run dev
```

La aplicacion queda en `http://localhost:5173`.
