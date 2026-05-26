import { onMounted, ref } from "vue"

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://gist.githubusercontent.com/menene/edeff545e781cfe9d7fe230ab6cbd620/raw/cookies.json"

let cachedCookies = null
let pendingRequest = null

export function useFetchCookies() {
  const cookies = ref([])
  const loading = ref(true)
  const error = ref(null)

  onMounted(async () => {
    if (cachedCookies) {
      cookies.value = cachedCookies
      loading.value = false
      return
    }

    try {
      cookies.value = await loadCookies()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  })

  return { cookies, loading, error }
}

async function loadCookies() {
  if (!pendingRequest) {
    pendingRequest = fetch(API_URL).then(async (response) => {
      if (!response.ok) {
        throw new Error("No se pudo cargar el catalogo.")
      }
      cachedCookies = await response.json()
      return cachedCookies
    })
  }

  return pendingRequest
}
