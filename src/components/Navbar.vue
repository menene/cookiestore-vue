<script setup>
import { computed } from "vue"
import { useCart } from "@/context/CartContext"

const { carrito } = useCart()
const cartCount = computed(() => carrito.value.length)
</script>

<template>
  <header class="sticky top-0 z-10 bg-foreground text-background shadow-md">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <span class="text-2xl">🍪</span>
        <span class="font-display text-lg font-semibold tracking-tight">CookieStore</span>
      </RouterLink>

      <span class="text-sm text-background/60">
        {{
          cartCount === 0
            ? "Carrito vacio"
            : `${cartCount} ${cartCount === 1 ? "galleta" : "galletas"} en el carrito`
        }}
      </span>
    </div>
  </header>
</template>
