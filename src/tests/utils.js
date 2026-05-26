import { render } from "@testing-library/vue"
import { createMemoryHistory, createRouter } from "vue-router"
import { ref } from "vue"
import { vi } from "vitest"
import { CartKey } from "@/context/CartContext"

export function createMockCartContext(overrides = {}) {
  return {
    carrito: ref([]),
    favoritos: ref([]),
    agregarAlCarrito: vi.fn(),
    eliminarDelCarrito: vi.fn(),
    actualizarCantidad: vi.fn(),
    vaciarCarrito: vi.fn(),
    toggleFavorito: vi.fn(),
    esFavorito: vi.fn(() => false),
    ...overrides,
  }
}

export const mockCartContext = createMockCartContext()

export async function renderWithProviders(
  component,
  { props = {}, cartValue = createMockCartContext(), route = "/" } = {}
) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: "/", component: { template: "<div />" } },
      { path: "/cart", component: { template: "<div />" } },
      { path: "/galleta/:id", component: { template: "<div />" } },
    ],
  })

  router.push(route)
  await router.isReady()

  return render(component, {
    props,
    global: {
      plugins: [router],
      provide: {
        [CartKey]: cartValue,
      },
    },
  })
}
