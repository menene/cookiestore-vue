<script setup>
import { ref } from "vue"
import Navbar from "@/components/Navbar.vue"

const carrito = ref([])

function agregarAlCarrito(cookie) {
  carrito.value = [...carrito.value, cookie]
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar :cart-count="carrito.length" />
    <RouterView :carrito="carrito" :agregar-al-carrito="agregarAlCarrito" />
  </div>
</template>
