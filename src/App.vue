<script setup>
import { ref } from "vue"
import { cookies } from "@/data/cookies"
import CookieCard from "@/components/CookieCard.vue"
import Cart from "@/components/Cart.vue"

const carrito = ref([])

function agregarAlCarrito(cookie) {
  carrito.value = [...carrito.value, cookie]
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <header class="sticky top-0 z-10 bg-foreground text-background shadow-md">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="text-2xl">🍪</span>
          <span class="font-display text-lg font-semibold tracking-tight">CookieStore</span>
        </div>
        <span class="text-sm text-background/60">
          {{
            carrito.length === 0
              ? "Carrito vacio"
              : `${carrito.length} ${carrito.length === 1 ? "galleta" : "galletas"} en el carrito`
          }}
        </span>
      </div>
    </header>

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

    <main class="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-start gap-8">
      <section class="flex-1 min-w-0 w-full">
        <h2 class="font-display text-2xl font-semibold text-foreground mb-6">
          Nuestras Galletas
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <CookieCard
            v-for="cookie in cookies"
            :key="cookie.id"
            :cookie="cookie"
            @agregar="agregarAlCarrito"
          />
        </div>
      </section>

      <Cart :items="carrito" />
    </main>
  </div>
</template>
