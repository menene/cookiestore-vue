<script setup>
import Navbar from "@/components/Navbar.vue"
import { provideCart } from "@/context/CartContext"

provideCart()
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <RouterView />
  </div>
</template>
