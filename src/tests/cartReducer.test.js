import { describe, expect, it } from "vitest"
import { cartReducer, initialState } from "@/reducers/cartReducer"

const mockCookie = {
  id: 1,
  nombre: "Chocolate Chip Clasica",
  precio: 2.5,
  emoji: "🍪",
  etiqueta: "Clasica",
}

const mockCookie2 = {
  id: 2,
  nombre: "Red Velvet",
  precio: 3.25,
  emoji: "❤️",
  etiqueta: "Especial",
}

describe("cartReducer", () => {
  describe("ADD_COOKIE", () => {
    it("agrega una galleta nueva con cantidad 1", () => {
      const state = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })

      expect(state.carrito).toHaveLength(1)
      expect(state.carrito[0].cantidad).toBe(1)
      expect(state.carrito[0].id).toBe(1)
    })

    it("incrementa la cantidad si la galleta ya existe", () => {
      const conUna = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      const conDos = cartReducer(conUna, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })

      expect(conDos.carrito).toHaveLength(1)
      expect(conDos.carrito[0].cantidad).toBe(2)
    })

    it("agrega galletas distintas como items separados", () => {
      const conUna = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      const conDos = cartReducer(conUna, {
        type: "ADD_COOKIE",
        payload: mockCookie2,
      })

      expect(conDos.carrito).toHaveLength(2)
    })
  })

  describe("REMOVE_COOKIE", () => {
    it("elimina un item por id", () => {
      const conItem = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      const sinItem = cartReducer(conItem, {
        type: "REMOVE_COOKIE",
        payload: 1,
      })

      expect(sinItem.carrito).toHaveLength(0)
    })

    it("no afecta otros items al eliminar uno", () => {
      let state = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      state = cartReducer(state, { type: "ADD_COOKIE", payload: mockCookie2 })
      state = cartReducer(state, { type: "REMOVE_COOKIE", payload: 1 })

      expect(state.carrito).toHaveLength(1)
      expect(state.carrito[0].id).toBe(2)
    })
  })

  describe("UPDATE_QUANTITY", () => {
    it("actualiza la cantidad de un item especifico", () => {
      const conItem = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      const actualizado = cartReducer(conItem, {
        type: "UPDATE_QUANTITY",
        payload: { id: 1, cantidad: 5 },
      })

      expect(actualizado.carrito[0].cantidad).toBe(5)
    })

    it("elimina el item si la cantidad llega a 0", () => {
      const conItem = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      const sinItem = cartReducer(conItem, {
        type: "UPDATE_QUANTITY",
        payload: { id: 1, cantidad: 0 },
      })

      expect(sinItem.carrito).toHaveLength(0)
    })
  })

  describe("CLEAR_CART", () => {
    it("vacia el carrito sin afectar favoritos", () => {
      let state = cartReducer(initialState, {
        type: "ADD_COOKIE",
        payload: mockCookie,
      })
      state = cartReducer(state, { type: "TOGGLE_FAVORITE", payload: 1 })
      state = cartReducer(state, { type: "CLEAR_CART" })

      expect(state.carrito).toHaveLength(0)
      expect(state.favoritos).toContain(1)
    })
  })

  describe("TOGGLE_FAVORITE", () => {
    it("agrega y quita una favorita", () => {
      const conFav = cartReducer(initialState, {
        type: "TOGGLE_FAVORITE",
        payload: 1,
      })
      const sinFav = cartReducer(conFav, {
        type: "TOGGLE_FAVORITE",
        payload: 1,
      })

      expect(conFav.favoritos).toContain(1)
      expect(sinFav.favoritos).not.toContain(1)
    })
  })

  it("devuelve el estado sin cambios para acciones desconocidas", () => {
    const state = cartReducer(initialState, { type: "ACCION_INEXISTENTE" })
    expect(state).toEqual(initialState)
  })
})
