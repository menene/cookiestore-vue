import { provide, ref } from "vue"
import Navbar from "@/components/Navbar.vue"
import { CartKey } from "@/context/CartContext"

function cartContext(carrito = []) {
  return {
    carrito: ref(carrito),
    favoritos: ref([]),
    agregarAlCarrito: () => {},
    eliminarDelCarrito: () => {},
    actualizarCantidad: () => {},
    vaciarCarrito: () => {},
    toggleFavorito: () => {},
    esFavorito: () => false,
  }
}

export default {
  title: "Componentes/Navbar",
  component: Navbar,
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => ({
    components: { Navbar },
    setup() {
      provide(CartKey, cartContext(args.carrito))
      return { args }
    },
    template: `<Navbar />`,
  }),
}

export const CarritoVacio = {
  args: {
    carrito: [],
  },
}

export const ConItems = {
  args: {
    carrito: [
      { id: 1, nombre: "Choco Chip", precio: 18.5, cantidad: 2 },
      { id: 2, nombre: "Red Velvet", precio: 24, cantidad: 1 },
    ],
  },
}

export const BadgeLimitado = {
  args: {
    carrito: [
      { id: 1, nombre: "Choco Chip", precio: 18.5, cantidad: 6 },
      { id: 2, nombre: "Red Velvet", precio: 24, cantidad: 5 },
    ],
  },
}
