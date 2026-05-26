import { fireEvent, screen } from "@testing-library/vue"
import { describe, expect, it, vi } from "vitest"
import CookieCard from "@/components/CookieCard.vue"
import { createMockCartContext, renderWithProviders } from "./utils"

const mockCookie = {
  id: 1,
  nombre: "Chocolate Chip Clasica",
  descripcion: "Masa suave con chips de chocolate.",
  descripcion_larga: "Descripcion larga de prueba.",
  precio: 2.5,
  emoji: "🍪",
  etiqueta: "Clasica",
  calorias: 210,
  peso_g: 65,
  ingredientes: ["Harina", "Mantequilla"],
}

describe("CookieCard", () => {
  it("muestra el nombre de la galleta", async () => {
    await renderWithProviders(CookieCard, { props: { cookie: mockCookie } })
    expect(screen.getByText("Chocolate Chip Clasica")).toBeInTheDocument()
  })

  it("muestra el precio formateado", async () => {
    await renderWithProviders(CookieCard, { props: { cookie: mockCookie } })
    expect(screen.getByText("Q2.50")).toBeInTheDocument()
  })

  it("muestra la descripcion corta y la etiqueta", async () => {
    await renderWithProviders(CookieCard, { props: { cookie: mockCookie } })
    expect(screen.getByText("Masa suave con chips de chocolate.")).toBeInTheDocument()
    expect(screen.getByText("Clasica")).toBeInTheDocument()
  })

  it("llama a agregarAlCarrito al hacer clic en Agregar", async () => {
    const agregarAlCarrito = vi.fn()
    await renderWithProviders(CookieCard, {
      props: { cookie: mockCookie },
      cartValue: createMockCartContext({ agregarAlCarrito }),
    })

    await fireEvent.click(screen.getByText("Agregar"))

    expect(agregarAlCarrito).toHaveBeenCalledOnce()
    expect(agregarAlCarrito).toHaveBeenCalledWith(mockCookie)
  })

  it("llama a toggleFavorito con el id correcto", async () => {
    const toggleFavorito = vi.fn()
    await renderWithProviders(CookieCard, {
      props: { cookie: mockCookie },
      cartValue: createMockCartContext({ toggleFavorito }),
    })

    await fireEvent.click(screen.getByLabelText("Agregar a favoritas"))

    expect(toggleFavorito).toHaveBeenCalledOnce()
    expect(toggleFavorito).toHaveBeenCalledWith(1)
  })

  it("muestra el estado favorito cuando esFavorito devuelve true", async () => {
    await renderWithProviders(CookieCard, {
      props: { cookie: mockCookie },
      cartValue: createMockCartContext({ esFavorito: vi.fn(() => true) }),
    })

    expect(screen.getByLabelText("Quitar de favoritas")).toBeInTheDocument()
  })

  it("no agrega al carrito al hacer clic en el contenido", async () => {
    const agregarAlCarrito = vi.fn()
    await renderWithProviders(CookieCard, {
      props: { cookie: mockCookie },
      cartValue: createMockCartContext({ agregarAlCarrito }),
    })

    await fireEvent.click(screen.getByText("Chocolate Chip Clasica"))

    expect(agregarAlCarrito).not.toHaveBeenCalled()
  })
})
