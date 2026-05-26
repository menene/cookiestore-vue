import { provide, ref } from "vue"
import CookieCard from "@/components/CookieCard.vue"
import { CartKey } from "@/context/CartContext"

const cookieBase = {
  id: 1,
  nombre: "Choco Chip Clasica",
  descripcion: "La combinacion de chips de chocolate y masa suave con vainilla.",
  precio: 18.5,
  etiqueta: "Clasica",
  emoji: "🍪",
}

function cartContext(favoritos = []) {
  return {
    carrito: ref([]),
    favoritos: ref(favoritos),
    agregarAlCarrito: () => {},
    eliminarDelCarrito: () => {},
    actualizarCantidad: () => {},
    vaciarCarrito: () => {},
    toggleFavorito: () => {},
    esFavorito: (id) => favoritos.includes(id),
  }
}

export default {
  title: "Componentes/CookieCard",
  component: CookieCard,
  parameters: {
    layout: "centered",
  },
  render: (args) => ({
    components: { CookieCard },
    setup() {
      provide(CartKey, cartContext(args.favorito ? [args.cookie.id] : []))
      return { args }
    },
    template: `<div class="w-72"><CookieCard :cookie="args.cookie" /></div>`,
  }),
}

export const Clasica = {
  args: {
    cookie: cookieBase,
    favorito: false,
  },
}

export const Especial = {
  args: {
    cookie: {
      id: 2,
      nombre: "Red Velvet Especial",
      descripcion: "Terciopelo rojo con queso crema y chips de chocolate blanco.",
      precio: 24,
      etiqueta: "Especial",
      emoji: "🎂",
    },
    favorito: false,
  },
}

export const Indulgente = {
  args: {
    cookie: {
      id: 3,
      nombre: "Triple Chocolate",
      descripcion: "Tres tipos de chocolate fundido para los mas golosos.",
      precio: 28,
      etiqueta: "Indulgente",
      emoji: "🍫",
    },
    favorito: false,
  },
}

export const Fresca = {
  args: {
    cookie: {
      id: 4,
      nombre: "Limon y Chia",
      descripcion: "Fresca y ligera, con semillas de chia y ralladura de limon.",
      precio: 20,
      etiqueta: "Fresca",
      emoji: "🍋",
    },
    favorito: false,
  },
}

export const ConFavorito = {
  args: {
    cookie: cookieBase,
    favorito: true,
  },
}
