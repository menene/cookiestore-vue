<script setup>
import { computed } from "vue"
import { Heart, Plus } from "lucide-vue-next"
import { useRouter } from "vue-router"
import Card from "@/components/ui/Card.vue"
import CardContent from "@/components/ui/CardContent.vue"
import CardFooter from "@/components/ui/CardFooter.vue"
import Button from "@/components/ui/Button.vue"
import { useCart } from "@/context/CartContext"

const props = defineProps({
  cookie: { type: Object, required: true },
})

const router = useRouter()
const { agregarAlCarrito, toggleFavorito, esFavorito } = useCart()
const favorito = computed(() => esFavorito(props.cookie.id))

const etiquetaEstilos = {
  Clasica: "border-stone-200 bg-stone-50 text-stone-600",
  Especial: "border-amber-200 bg-amber-50 text-amber-700",
  Indulgente: "border-red-200 bg-red-50 text-red-700",
  Fresca: "border-emerald-200 bg-emerald-50 text-emerald-700",
}
</script>

<template>
  <Card class="group flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-200">
    <CardContent class="flex-1 p-5 cursor-pointer" @click="router.push(`/galleta/${cookie.id}`)">
      <div class="relative mb-4">
        <div
          class="w-16 h-16 rounded-2xl bg-[#FFF1D3] border border-[#FFB090]/40 flex items-center justify-center text-4xl group-hover:scale-105 transition-transform duration-200"
        >
          {{ cookie.emoji }}
        </div>

        <button
          :aria-label="favorito ? 'Quitar de favoritas' : 'Agregar a favoritas'"
          :class="[
            'absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-200',
            favorito
              ? 'bg-primary border-primary text-primary-foreground scale-110'
              : 'bg-white border-border text-muted-foreground hover:border-primary hover:text-primary',
          ]"
          @click.stop="toggleFavorito(cookie.id)"
        >
          <Heart :class="['h-3.5 w-3.5', favorito ? 'fill-current' : '']" />
        </button>
      </div>

      <h3 class="font-display text-base font-semibold text-foreground leading-tight mb-1">
        {{ cookie.nombre }}
      </h3>

      <p class="text-xs text-muted-foreground leading-relaxed mb-3">
        {{ cookie.descripcion }}
      </p>

      <span
        :class="[
          'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
          etiquetaEstilos[cookie.etiqueta] ?? 'border-gray-200 bg-gray-50 text-gray-600',
        ]"
      >
        {{ cookie.etiqueta }}
      </span>
    </CardContent>

    <CardFooter class="p-5 pt-0 flex items-center justify-between">
      <span class="font-sans text-lg font-bold text-primary tabular-nums">
        Q{{ cookie.precio.toFixed(2) }}
      </span>

      <Button size="sm" @click.stop="agregarAlCarrito(cookie)">
        <Plus class="h-3.5 w-3.5" />
        Agregar
      </Button>
    </CardFooter>
  </Card>
</template>
