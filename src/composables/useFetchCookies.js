import { onMounted, ref } from "vue"

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://gist.githubusercontent.com/menene/edeff545e781cfe9d7fe230ab6cbd620/raw/cookies.json"

export function useFetchCookies() {
  const cookies = ref([])
  const loading = ref(true)
  const error = ref(null)

  onMounted(async () => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error("No se pudo cargar el catalogo.")
      }
      cookies.value = await response.json()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  })

  return { cookies, loading, error }
}
