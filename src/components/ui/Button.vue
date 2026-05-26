<script setup>
import { computed, useAttrs } from "vue"
import { cn } from "@/lib/utils"

defineOptions({ inheritAttrs: false })

const props = defineProps({
  as: { type: [String, Object], default: "button" },
  variant: { type: String, default: "default" },
  size: { type: String, default: "default" },
  type: { type: String, default: "button" },
  disabled: { type: Boolean, default: false },
})

const attrs = useAttrs()

const variants = {
  default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
  destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
  outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
}

const sizes = {
  default: "h-9 px-4 py-2",
  sm: "h-8 rounded-md px-3 text-xs",
  lg: "h-11 rounded-md px-6 text-base",
  icon: "h-9 w-9",
}

const isNativeButton = computed(() => props.as === "button")

const buttonClass = computed(() =>
  cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-95",
    variants[props.variant] ?? variants.default,
    sizes[props.size] ?? sizes.default,
    attrs.class
  )
)
</script>

<template>
  <component
    :is="as"
    v-bind="attrs"
    :class="buttonClass"
    :type="isNativeButton ? type : undefined"
    :disabled="isNativeButton ? disabled : undefined"
  >
    <slot />
  </component>
</template>
