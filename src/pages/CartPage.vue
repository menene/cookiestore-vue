<script setup>
import { computed } from "vue"
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-vue-next"
import { useCart } from "@/context/CartContext"
import Button from "@/components/ui/Button.vue"

const { carrito, eliminarDelCarrito, actualizarCantidad, vaciarCarrito } = useCart()

const totalItems = computed(() =>
  carrito.value.reduce((sum, item) => sum + item.cantidad, 0)
)

const total = computed(() =>
  carrito.value.reduce((sum, item) => sum + item.precio * item.cantidad, 0)
)
</script>

<template>
  <div v-if="carrito.length === 0" class="max-w-7xl mx-auto px-6 py-10">
    <div class="flex flex-col items-center justify-center py-24 text-center">
      <div class="w-20 h-20 rounded-full bg-[#FFF1D3] flex items-center justify-center mb-6">
        <ShoppingBag class="h-9 w-9 text-primary" />
      </div>
      <h1 class="font-display text-3xl font-bold text-foreground mb-2">
        Tu carrito esta vacio
      </h1>
      <p class="text-sm text-muted-foreground mb-8">
        Agrega algunas galletas para comenzar
      </p>
      <Button as="RouterLink" to="/">
        <ArrowLeft class="h-4 w-4" />
        Ver catalogo
      </Button>
    </div>
  </div>

  <div v-else class="max-w-3xl mx-auto px-6 py-10">
    <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
      <div>
        <RouterLink
          to="/"
          class="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3 group"
        >
          <ArrowLeft class="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Seguir comprando
        </RouterLink>
        <h1 class="font-display text-4xl font-bold text-foreground leading-tight">
          Tu Carrito
        </h1>
        <p class="text-sm text-muted-foreground mt-1">
          {{ totalItems }} {{ totalItems === 1 ? "galleta" : "galletas" }}
        </p>
      </div>

      <Button
        variant="outline"
        size="sm"
        class="text-destructive border-destructive/30 hover:bg-destructive/5 hover:text-destructive"
        @click="vaciarCarrito"
      >
        <Trash2 class="h-3.5 w-3.5" />
        Vaciar carrito
      </Button>
    </div>

    <div class="rounded-2xl border border-border bg-white overflow-hidden shadow-sm mb-6">
      <ul class="divide-y divide-border">
        <li
          v-for="item in carrito"
          :key="item.id"
          class="flex flex-col sm:flex-row sm:items-center gap-4 px-6 py-4"
        >
          <div class="w-12 h-12 rounded-xl bg-[#FFF1D3] border border-[#FFB090]/40 flex items-center justify-center text-2xl shrink-0">
            {{ item.emoji }}
          </div>

          <div class="flex-1 min-w-0">
            <p class="font-display font-semibold text-foreground text-sm leading-tight truncate">
              {{ item.nombre }}
            </p>
            <p class="text-xs text-muted-foreground mt-0.5">{{ item.etiqueta }}</p>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <button
              class="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
              @click="actualizarCantidad(item.id, item.cantidad - 1)"
            >
              <Minus class="h-3 w-3" />
            </button>
            <span class="w-8 text-center font-sans text-sm font-bold tabular-nums">
              {{ item.cantidad }}
            </span>
            <button
              class="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
              @click="actualizarCantidad(item.id, item.cantidad + 1)"
            >
              <Plus class="h-3 w-3" />
            </button>
          </div>

          <span class="font-sans text-sm font-bold text-primary tabular-nums sm:w-16 sm:text-right shrink-0">
            Q{{ (item.precio * item.cantidad).toFixed(2) }}
          </span>

          <button
            class="text-muted-foreground hover:text-destructive transition-colors shrink-0 sm:ml-1 w-fit"
            @click="eliminarDelCarrito(item.id)"
          >
            <Trash2 class="h-4 w-4" />
          </button>
        </li>
      </ul>

      <div class="flex items-center justify-between px-6 py-4 bg-[#FFF1D3]/40 border-t border-border">
        <span class="text-xs text-muted-foreground uppercase tracking-wide font-medium">
          Total
        </span>
        <span class="font-sans text-2xl font-bold text-foreground tabular-nums">
          Q{{ total.toFixed(2) }}
        </span>
      </div>
    </div>

    <Button as="RouterLink" to="/checkout" size="lg" class="w-full">
      Ir al checkout - Q{{ total.toFixed(2) }}
    </Button>
  </div>
</template>
