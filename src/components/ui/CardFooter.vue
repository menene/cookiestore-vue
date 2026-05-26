<script setup>
import { computed, useAttrs } from "vue"
import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const footerClass = computed(() => cn("flex items-center p-6 pt-0", attrs.class))
</script>

<template>
  <div v-bind="attrs" :class="footerClass">
    <slot />
  </div>
</template>
