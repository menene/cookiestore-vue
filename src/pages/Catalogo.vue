<script setup>
import { cookies } from "@/data/cookies"
import CookieCard from "@/components/CookieCard.vue"
import Cart from "@/components/Cart.vue"

defineProps({
  carrito: { type: Array, required: true },
  agregarAlCarrito: { type: Function, required: true },
})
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
</template>
