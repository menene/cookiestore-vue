# Rama 07-testing - Linting, tests y Storybook

Esta rama agrega herramientas de calidad para mantener la aplicacion confiable.

## Herramientas

- ESLint v9 con configuracion flat y reglas para Vue.
- Prettier para formato consistente.
- Vitest para pruebas unitarias.
- Vue Testing Library para pruebas de componentes.
- Storybook para documentar estados visuales.

## Cambios importantes

- `src/reducers/cartReducer.js` extrae el reducer para testearlo sin montar Vue.
- `src/tests/cartReducer.test.js` cubre acciones del carrito.
- `src/tests/useDebounce.test.js` usa fake timers para probar el composable.
- `src/tests/CookieCard.test.js` prueba render e interacciones.
- `src/tests/Navbar.test.js` prueba enlaces y badge del carrito.
- `src/stories/*` documenta botones, tarjetas y estados del navbar.

## Scripts

```bash
npm run test
npm run test:run
npm run lint
npm run format
npm run storybook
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
