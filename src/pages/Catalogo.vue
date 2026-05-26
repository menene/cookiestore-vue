<script setup>
import { computed, nextTick, ref, watch } from "vue"
import { AlertCircle, Heart, Search } from "lucide-vue-next"
import { useDebounce } from "@/composables/useDebounce"
import { useFetchCookies } from "@/composables/useFetchCookies"
import { useCart } from "@/context/CartContext"
import CookieCard from "@/components/CookieCard.vue"

const { cookies, loading, error } = useFetchCookies()
const { favoritos } = useCart()
const busqueda = ref("")
const soloFavoritas = ref(false)
const busquedaDebounced = useDebounce(busqueda, 300)
const inputRef = ref(null)
const favoritosSet = computed(() => new Set(favoritos.value))

watch(loading, async (isLoading) => {
  if (!isLoading) {
    await nextTick()
    inputRef.value?.focus()
  }
})

const cookiesFiltradas = computed(() =>
  cookies.value
    .filter((cookie) =>
      cookie.nombre.toLowerCase().includes(busquedaDebounced.value.toLowerCase())
    )
    .filter((cookie) =>
      soloFavoritas.value ? favoritosSet.value.has(cookie.id) : true
    )
)
</script>

<template>
  <div class="bg-foreground text-background pt-10 pb-12">
    <div class="max-w-7xl mx-auto px-6">
      <p class="text-xs uppercase tracking-widest text-background/40 font-medium mb-3">
        Horneadas a diario - Guatemala City
      </p>
      <h1 class="font-display text-5xl md:text-6xl font-bold leading-tight">
        Galletas artesanales<br />
        <em class="text-primary not-italic">para cada momento.</em>
      </h1>
    </div>
  </div>

  <main class="max-w-7xl mx-auto px-6 py-10">
    <section class="flex-1 min-w-0 w-full">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div class="flex flex-col sm:flex-row sm:items-center gap-3">
          <h2 class="font-display text-2xl font-semibold text-foreground shrink-0">
            Nuestras Galletas
          </h2>

          <button
            v-if="favoritos.length > 0"
            :class="[
              'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors w-fit',
              soloFavoritas
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background text-muted-foreground border-border hover:border-primary hover:text-primary',
            ]"
            @click="soloFavoritas = !soloFavoritas"
          >
            <Heart :class="['h-3 w-3', soloFavoritas ? 'fill-current' : '']" />
            Favoritas ({{ favoritos.length }})
          </button>
        </div>

        <div class="relative w-full sm:w-64">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            ref="inputRef"
            v-model="busqueda"
            type="text"
            placeholder="Buscar galletas..."
            class="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
          />
        </div>
      </div>

      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div
          v-for="index in 8"
          :key="index"
          class="rounded-xl border bg-card p-5 animate-pulse"
        >
          <div class="w-16 h-16 rounded-2xl bg-muted mb-4" />
          <div class="h-4 bg-muted rounded w-3/4 mb-2" />
          <div class="h-3 bg-muted rounded w-full mb-1" />
          <div class="h-3 bg-muted rounded w-2/3 mb-4" />
          <div class="h-5 bg-muted rounded w-16" />
        </div>
      </div>

      <div
        v-else-if="error"
        class="flex items-center gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/5 text-destructive"
      >
        <AlertCircle class="h-5 w-5 shrink-0" />
        <p class="text-sm font-medium">{{ error }}</p>
      </div>

      <div v-else-if="cookiesFiltradas.length === 0" class="flex flex-col items-center justify-center py-16 text-center">
        <span class="text-5xl mb-3 opacity-40">{{ soloFavoritas ? "💔" : "🔍" }}</span>
        <p class="text-sm font-medium text-foreground mb-1">
          {{ soloFavoritas ? "No tienes favoritas aun" : `Sin resultados para "${busqueda}"` }}
        </p>
        <p class="text-xs text-muted-foreground">
          {{
            soloFavoritas
              ? "Marca galletas con el corazon para verlas aqui"
              : "Intenta con otro nombre"
          }}
        </p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
        <CookieCard
          v-for="cookie in cookiesFiltradas"
          :key="cookie.id"
          v-memo="[cookie.id, favoritosSet.has(cookie.id)]"
          :cookie="cookie"
        />
      </div>
    </section>
  </main>
</template>
