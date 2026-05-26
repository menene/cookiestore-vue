import { createRouter, createWebHistory } from "vue-router"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "catalogo", component: () => import("@/pages/Catalogo.vue") },
    {
      path: "/galleta/:id",
      name: "detalle-cookie",
      component: () => import("@/pages/DetalleCookie.vue"),
    },
    { path: "/cart", name: "cart", component: () => import("@/pages/CartPage.vue") },
    {
      path: "/checkout",
      name: "checkout",
      component: () => import("@/pages/CheckoutPage.vue"),
    },
  ],
})

export default router
