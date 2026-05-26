import { createRouter, createWebHistory } from "vue-router"
import Catalogo from "@/pages/Catalogo.vue"
import DetalleCookie from "@/pages/DetalleCookie.vue"
import CartPage from "@/pages/CartPage.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "catalogo", component: Catalogo },
    { path: "/galleta/:id", name: "detalle-cookie", component: DetalleCookie },
    { path: "/cart", name: "cart", component: CartPage },
  ],
})

export default router
