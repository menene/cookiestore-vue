# Rama 06-forms - Checkout y validacion

Esta rama agrega el flujo de checkout con un formulario validado por VeeValidate y Zod.

## Objetivo

Mostrar como manejar formularios grandes en Vue sin convertir cada input en estado manual disperso.

## Conceptos

- `useForm` para coordinar el formulario.
- `Field` para conectar inputs a VeeValidate.
- `zod` para reglas declarativas.
- `toTypedSchema` para conectar Zod con VeeValidate.
- Mensajes de error por campo.
- Pantalla de confirmacion y limpieza del carrito.

## Cambios

- Nueva ruta `/checkout`.
- `CartPage.vue` enlaza al checkout.
- `CheckoutPage.vue` valida informacion de envio y pago.
- Al confirmar, se ejecuta `vaciarCarrito()`.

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
