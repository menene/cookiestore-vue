export const initialState = {
  carrito: [],
  favoritos: [],
}

export function cartReducer(state, action) {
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
