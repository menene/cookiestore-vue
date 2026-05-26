<script setup>
import { computed, useAttrs } from "vue"
import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const contentClass = computed(() => cn("p-6 pt-0", attrs.class))
</script>

<template>
  <div v-bind="attrs" :class="contentClass">
    <slot />
  </div>
</template>
