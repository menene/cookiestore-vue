<script setup>
import Navbar from "@/components/Navbar.vue"
import RouteLoading from "@/components/RouteLoading.vue"
import { provideCart } from "@/context/CartContext"

provideCart()
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <RouterView v-slot="{ Component }">
      <Suspense>
        <component :is="Component" />
        <template #fallback>
          <RouteLoading />
        </template>
      </Suspense>
    </RouterView>
  </div>
</template>
