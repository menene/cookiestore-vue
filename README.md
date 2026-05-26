# Rama 05-reducers - Estado complejo con acciones

Esta rama reemplaza el carrito como array simple por un estado centralizado con acciones explicitas.

## Objetivo

Cuando el carrito empieza a manejar cantidades, eliminacion, vaciado y favoritos, actualizar arrays en componentes deja de escalar. Esta rama concentra la logica en un reducer.

El estado ahora contiene:

- `carrito`: items con `cantidad`.
- `favoritos`: IDs de galletas favoritas.

## Conceptos

- Reducer como funcion pura: `state + action -> nextState`.
- Acciones: `ADD_COOKIE`, `REMOVE_COOKIE`, `UPDATE_QUANTITY`, `CLEAR_CART`, `TOGGLE_FAVORITE`.
- API semantica sobre `dispatch`: `agregarAlCarrito`, `actualizarCantidad`, `vaciarCarrito`, etc.
- Persistencia del estado completo en `localStorage`.
- Pagina dedicada `/cart`.
- Filtro de favoritas en el catalogo.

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
