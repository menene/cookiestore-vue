import { ref, watch } from "vue"

export function useLocalStorage(key, initialValue) {
  const storedValue = ref(readValue(key, initialValue))

  watch(
    storedValue,
    (value) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // localStorage puede estar bloqueado en modo privado.
      }
    },
    { deep: true }
  )

  return storedValue
}

function readValue(key, initialValue) {
  try {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : initialValue
  } catch {
    return initialValue
  }
}
