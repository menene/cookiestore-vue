<script setup>
import { computed } from "vue"
import { ShoppingBag } from "lucide-vue-next"
import { useCart } from "@/context/CartContext"

const { carrito } = useCart()
const totalItems = computed(() =>
  carrito.value.reduce((sum, item) => sum + item.cantidad, 0)
)
</script>

<template>
  <header class="sticky top-0 z-10 bg-foreground text-background shadow-md">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <span class="text-2xl">🍪</span>
        <span class="font-display text-lg font-semibold tracking-tight">CookieStore</span>
      </RouterLink>

      <RouterLink
        to="/cart"
        class="relative flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
      >
        <div class="relative">
          <ShoppingBag class="h-5 w-5" />
          <span
            v-if="totalItems > 0"
            class="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums leading-none"
          >
            {{ totalItems > 9 ? "9+" : totalItems }}
          </span>
        </div>
        <span class="hidden sm:inline">Carrito</span>
      </RouterLink>
    </div>
  </header>
</template>
