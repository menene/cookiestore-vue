<script setup>
import { computed, useAttrs } from "vue"
import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const cardClass = computed(() =>
  cn("rounded-xl border bg-card text-card-foreground shadow-sm", attrs.class)
)
</script>

<template>
  <div v-bind="attrs" :class="cardClass">
    <slot />
  </div>
</template>
