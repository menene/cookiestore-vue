import { mount } from "@vue/test-utils"
import { nextTick, ref } from "vue"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { useDebounce } from "@/composables/useDebounce"

function mountDebounce(initialValue, delay = 300) {
  const source = ref(initialValue)
  let debounced

  const wrapper = mount({
    setup() {
      debounced = useDebounce(source, delay)
      return { debounced }
    },
    template: "<div>{{ debounced }}</div>",
  })

  return { source, debounced, wrapper }
}

describe("useDebounce", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it("devuelve el valor inicial inmediatamente", () => {
    const { debounced, wrapper } = mountDebounce("hola")

    expect(debounced.value).toBe("hola")
    wrapper.unmount()
  })

  it("no actualiza antes de que pase el delay", async () => {
    const { source, debounced, wrapper } = mountDebounce("inicial")

    source.value = "nuevo"
    await nextTick()
    vi.advanceTimersByTime(299)
    await nextTick()

    expect(debounced.value).toBe("inicial")
    wrapper.unmount()
  })

  it("actualiza cuando se cumple el delay", async () => {
    const { source, debounced, wrapper } = mountDebounce("inicial")

    source.value = "nuevo"
    await nextTick()
    vi.advanceTimersByTime(300)
    await nextTick()

    expect(debounced.value).toBe("nuevo")
    wrapper.unmount()
  })

  it("cancela el timer anterior si el valor cambia rapido", async () => {
    const { source, debounced, wrapper } = mountDebounce("a")

    source.value = "b"
    await nextTick()
    source.value = "c"
    await nextTick()
    source.value = "d"
    await nextTick()
    vi.advanceTimersByTime(300)
    await nextTick()

    expect(debounced.value).toBe("d")
    wrapper.unmount()
  })

  it("respeta un delay personalizado", async () => {
    const { source, debounced, wrapper } = mountDebounce("inicial", 1000)

    source.value = "nuevo"
    await nextTick()
    vi.advanceTimersByTime(500)
    await nextTick()
    expect(debounced.value).toBe("inicial")

    vi.advanceTimersByTime(500)
    await nextTick()
    expect(debounced.value).toBe("nuevo")
    wrapper.unmount()
  })
})
