import { screen } from "@testing-library/vue"
import { ref } from "vue"
import { describe, expect, it } from "vitest"
import Navbar from "@/components/Navbar.vue"
import { createMockCartContext, renderWithProviders } from "./utils"

describe("Navbar", () => {
  it("muestra el nombre de la tienda", async () => {
    await renderWithProviders(Navbar)
    expect(screen.getByText("CookieStore")).toBeInTheDocument()
  })

  it("muestra el enlace al carrito", async () => {
    await renderWithProviders(Navbar)
    expect(screen.getByText("Carrito")).toBeInTheDocument()
  })

  it("no muestra badge cuando el carrito esta vacio", async () => {
    await renderWithProviders(Navbar, {
      cartValue: createMockCartContext({ carrito: ref([]) }),
    })

    expect(screen.queryByText("1")).not.toBeInTheDocument()
    expect(screen.queryByText("9+")).not.toBeInTheDocument()
  })

  it("muestra el badge con la cantidad total de items", async () => {
    await renderWithProviders(Navbar, {
      cartValue: createMockCartContext({
        carrito: ref([
          { id: 1, nombre: "Cookie A", precio: 2.5, cantidad: 2 },
          { id: 2, nombre: "Cookie B", precio: 3, cantidad: 1 },
        ]),
      }),
    })

    expect(screen.getByText("3")).toBeInTheDocument()
  })

  it("muestra 9+ cuando hay mas de 9 items", async () => {
    await renderWithProviders(Navbar, {
      cartValue: createMockCartContext({
        carrito: ref([{ id: 1, nombre: "Cookie A", precio: 2.5, cantidad: 10 }]),
      }),
    })

    expect(screen.getByText("9+")).toBeInTheDocument()
  })

  it("el logo navega a la pagina principal", async () => {
    await renderWithProviders(Navbar)
    const logoLink = screen.getByText("CookieStore").closest("a")
    expect(logoLink).toHaveAttribute("href", "/")
  })

  it("el enlace del carrito navega a /cart", async () => {
    await renderWithProviders(Navbar)
    const cartLink = screen.getByText("Carrito").closest("a")
    expect(cartLink).toHaveAttribute("href", "/cart")
  })
})
