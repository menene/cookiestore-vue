import { onUnmounted, ref, unref, watch } from "vue"

export function useDebounce(source, delay = 300) {
  const debouncedValue = ref(unref(source))
  let timer = null

  watch(
    () => unref(source),
    (value) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        debouncedValue.value = value
      }, delay)
    }
  )

  onUnmounted(() => window.clearTimeout(timer))

  return debouncedValue
}
