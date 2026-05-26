<script setup>
import { computed } from "vue"
import { ShoppingBag } from "lucide-vue-next"
import { useCart } from "@/context/CartContext"

const { carrito } = useCart()

const total = computed(() =>
  carrito.value.reduce((suma, item) => suma + item.precio, 0)
)
</script>

<template>
  <aside class="w-full lg:w-80 shrink-0">
    <div class="sticky top-6 rounded-2xl border border-border bg-white overflow-hidden shadow-sm">
      <div class="flex items-center justify-between px-5 py-4 border-b border-border bg-[#FFF1D3]/60">
        <div class="flex items-center gap-2">
          <ShoppingBag class="h-4 w-4 text-primary" />
          <h2 class="font-display text-sm font-semibold text-foreground">Tu Carrito</h2>
        </div>
        <span
          v-if="carrito.length > 0"
          class="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full tabular-nums"
        >
          {{ carrito.length }}
        </span>
      </div>

      <div v-if="carrito.length === 0" class="flex flex-col items-center justify-center py-12 px-5 text-center">
        <div class="text-5xl mb-3 opacity-40">🛒</div>
        <p class="text-sm font-medium text-foreground mb-1">El carrito esta vacio</p>
        <p class="text-xs text-muted-foreground">Agrega algunas galletas para comenzar</p>
      </div>

      <template v-else>
        <ul class="divide-y divide-border max-h-72 overflow-y-auto">
          <li
            v-for="(item, index) in carrito"
            :key="`${item.id}-${index}`"
            class="flex items-center gap-3 px-5 py-3"
          >
            <span class="text-xl leading-none">{{ item.emoji }}</span>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-medium text-foreground truncate">{{ item.nombre }}</p>
            </div>
            <span class="font-sans text-xs font-bold text-primary shrink-0 tabular-nums">
              Q{{ item.precio.toFixed(2) }}
            </span>
          </li>
        </ul>

        <div class="px-5 py-4 border-t border-border bg-[#FFF1D3]/40">
          <div class="flex items-center justify-between">
            <span class="text-xs text-muted-foreground uppercase tracking-wide font-medium">Total</span>
            <span class="font-sans text-xl font-bold text-foreground tabular-nums">
              Q{{ total.toFixed(2) }}
            </span>
          </div>
        </div>
      </template>
    </div>
  </aside>
</template>
