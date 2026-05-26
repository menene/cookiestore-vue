import { computed, inject, provide, reactive, watch } from "vue"

export const CartKey = Symbol("CartContext")

const initialState = {
  carrito: [],
  favoritos: [],
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_COOKIE": {
      const existente = state.carrito.find((item) => item.id === action.payload.id)
      if (existente) {
        return {
          ...state,
          carrito: state.carrito.map((item) =>
            item.id === action.payload.id
              ? { ...item, cantidad: item.cantidad + 1 }
              : item
          ),
        }
      }
      return {
        ...state,
        carrito: [...state.carrito, { ...action.payload, cantidad: 1 }],
      }
    }

    case "REMOVE_COOKIE":
      return {
        ...state,
        carrito: state.carrito.filter((item) => item.id !== action.payload),
      }

    case "UPDATE_QUANTITY": {
      const { id, cantidad } = action.payload
      if (cantidad <= 0) {
        return {
          ...state,
          carrito: state.carrito.filter((item) => item.id !== id),
        }
      }
      return {
        ...state,
        carrito: state.carrito.map((item) =>
          item.id === id ? { ...item, cantidad } : item
        ),
      }
    }

    case "CLEAR_CART":
      return { ...state, carrito: [] }

    case "TOGGLE_FAVORITE": {
      const id = action.payload
      const esFav = state.favoritos.includes(id)
      return {
        ...state,
        favoritos: esFav
          ? state.favoritos.filter((favoritoId) => favoritoId !== id)
          : [...state.favoritos, id],
      }
    }

    default:
      return state
  }
}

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
