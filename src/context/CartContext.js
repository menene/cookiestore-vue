import { inject, provide, ref } from "vue"

export const CartKey = Symbol("CartContext")

export function provideCart() {
  const carrito = ref([])

  function agregarAlCarrito(cookie) {
    carrito.value = [...carrito.value, cookie]
  }

  const cart = {
    carrito,
    agregarAlCarrito,
  }

  provide(CartKey, cart)
  return cart
}

export function useCart() {
  const cart = inject(CartKey)

  if (!cart) {
    throw new Error("useCart debe usarse dentro de provideCart().")
  }

  return cart
}
