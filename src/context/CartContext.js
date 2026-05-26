import { computed, inject, provide, reactive, watch } from "vue"
import { cartReducer, initialState } from "@/reducers/cartReducer"

export const CartKey = Symbol("CartContext")

export function provideCart() {
  const state = reactive(readInitialState())

  function dispatch(action) {
    const nextState = cartReducer(
      {
        carrito: state.carrito,
        favoritos: state.favoritos,
      },
      action
    )

    state.carrito = nextState.carrito
    state.favoritos = nextState.favoritos
  }

  function agregarAlCarrito(cookie) {
    dispatch({ type: "ADD_COOKIE", payload: cookie })
  }

  const cart = {
    carrito: computed(() => state.carrito),
    favoritos: computed(() => state.favoritos),
    agregarAlCarrito,
    eliminarDelCarrito: (id) => dispatch({ type: "REMOVE_COOKIE", payload: id }),
    actualizarCantidad: (id, cantidad) =>
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, cantidad } }),
    vaciarCarrito: () => dispatch({ type: "CLEAR_CART" }),
    toggleFavorito: (id) => dispatch({ type: "TOGGLE_FAVORITE", payload: id }),
    esFavorito: (id) => state.favoritos.includes(id),
  }

  watch(
    state,
    () => {
      window.localStorage.setItem("cookiestore-state", JSON.stringify(state))
    },
    { deep: true }
  )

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

function readInitialState() {
  try {
    const saved = window.localStorage.getItem("cookiestore-state")
    return saved ? JSON.parse(saved) : initialState
  } catch {
    return initialState
  }
}
