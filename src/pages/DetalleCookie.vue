<script setup>
import { computed } from "vue"
import { useRoute, useRouter } from "vue-router"
import { ArrowLeft, ShoppingCart } from "lucide-vue-next"
import { useFetchCookies } from "@/composables/useFetchCookies"
import Button from "@/components/ui/Button.vue"
import { useCart } from "@/context/CartContext"

const route = useRoute()
const router = useRouter()
const { agregarAlCarrito } = useCart()
const { cookies, loading } = useFetchCookies()

const cookie = computed(() =>
  cookies.value.find((item) => item.id === Number.parseInt(route.params.id, 10))
)

const etiquetaEstilos = {
  Clasica: "border-stone-200 bg-stone-50 text-stone-600",
  Especial: "border-amber-200 bg-amber-50 text-amber-700",
  Indulgente: "border-red-200 bg-red-50 text-red-700",
  Fresca: "border-emerald-200 bg-emerald-50 text-emerald-700",
}

function handleAgregar() {
  agregarAlCarrito(cookie.value)
  router.push("/")
}
</script>

<template>
  <div v-if="loading" class="max-w-7xl mx-auto px-6 py-10">
    <div class="max-w-xl animate-pulse space-y-4">
      <div class="h-4 bg-muted rounded w-32" />
      <div class="w-28 h-28 rounded-3xl bg-muted" />
      <div class="h-3 bg-muted rounded w-20" />
      <div class="h-8 bg-muted rounded w-64" />
      <div class="h-3 bg-muted rounded w-full" />
      <div class="h-3 bg-muted rounded w-5/6" />
    </div>
  </div>

  <div
    v-else-if="!cookie"
    class="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center"
  >
    <span class="text-6xl mb-4">🤔</span>
    <h2 class="font-display text-2xl font-semibold text-foreground mb-2">
      Galleta no encontrada
    </h2>
    <p class="text-sm text-muted-foreground mb-6">No existe ninguna galleta con ese ID.</p>
    <Button variant="outline" @click="router.push('/')">
      <ArrowLeft class="h-4 w-4" />
      Volver al catalogo
    </Button>
  </div>

  <div v-else class="max-w-7xl mx-auto px-6 py-10">
    <div class="max-w-xl">
      <button
        class="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
        @click="router.back()"
      >
        <ArrowLeft class="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
        Volver al catalogo
      </button>

      <div
        class="w-28 h-28 rounded-3xl bg-[#FFF1D3] border border-[#FFB090]/40 flex items-center justify-center text-7xl mb-8 shadow-sm"
      >
        {{ cookie.emoji }}
      </div>

      <span
        :class="[
          'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium mb-4',
          etiquetaEstilos[cookie.etiqueta] ?? 'border-gray-200 bg-gray-50 text-gray-600',
        ]"
      >
        {{ cookie.etiqueta }}
      </span>

      <h1 class="font-display text-4xl font-bold text-foreground leading-tight mb-3">
        {{ cookie.nombre }}
      </h1>

      <p class="text-base text-muted-foreground leading-relaxed mb-8">
        {{ cookie.descripcion_larga }}
      </p>

      <div class="flex flex-col sm:flex-row sm:items-center gap-6 mb-8 p-4 rounded-xl bg-[#FFF1D3]/60 border border-[#FFB090]/30">
        <div class="text-center">
          <p class="font-sans text-xl font-bold text-foreground tabular-nums">
            {{ cookie.calorias }}
          </p>
          <p class="text-xs text-muted-foreground mt-0.5">kcal</p>
        </div>
        <div class="hidden sm:block w-px h-8 bg-border" />
        <div class="text-center">
          <p class="font-sans text-xl font-bold text-foreground tabular-nums">
            {{ cookie.peso_g }}g
          </p>
          <p class="text-xs text-muted-foreground mt-0.5">peso</p>
        </div>
        <div class="hidden sm:block w-px h-8 bg-border" />
        <div class="flex-1">
          <p class="text-xs text-muted-foreground mb-1.5">Ingredientes</p>
          <p class="text-xs text-foreground leading-relaxed">
            {{ cookie.ingredientes.join(", ") }}
          </p>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center gap-4">
        <span class="font-sans text-3xl font-bold text-primary tabular-nums">
          Q{{ cookie.precio.toFixed(2) }}
        </span>
        <Button size="lg" @click="handleAgregar">
          <ShoppingCart class="h-4 w-4" />
          Agregar al carrito
        </Button>
      </div>
    </div>
  </div>
</template>
