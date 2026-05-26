import "../src/index.css"
import { setup } from "@storybook/vue3"
import { createMemoryHistory, createRouter } from "vue-router"
import { ref } from "vue"
import { CartKey } from "../src/context/CartContext"

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: "/", component: { template: "<div />" } },
    { path: "/cart", component: { template: "<div />" } },
    { path: "/galleta/:id", component: { template: "<div />" } },
  ],
})

const mockCartContext = {
  carrito: ref([]),
  favoritos: ref([]),
  agregarAlCarrito: () => {},
  eliminarDelCarrito: () => {},
  actualizarCantidad: () => {},
  vaciarCarrito: () => {},
  toggleFavorito: () => {},
  esFavorito: () => false,
}

setup((app) => {
  app.use(router)
  app.provide(CartKey, mockCartContext)
})

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
