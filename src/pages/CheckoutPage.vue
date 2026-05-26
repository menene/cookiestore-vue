<script setup>
import { computed, ref } from "vue"
import { Field, useForm } from "vee-validate"
import { toTypedSchema } from "@vee-validate/zod"
import { z } from "zod"
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Package,
  ShoppingBag,
} from "lucide-vue-next"
import { useRouter } from "vue-router"
import { useCart } from "@/context/CartContext"
import Button from "@/components/ui/Button.vue"

const checkoutSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  direccion: z.string().min(5, "Ingresa una direccion valida"),
  ciudad: z.string().min(2, "Ingresa una ciudad valida"),
  telefono: z.string().regex(/^\d{8}$/, "El telefono debe tener 8 digitos"),
  nombreTarjeta: z.string().min(2, "Ingresa el nombre como aparece en la tarjeta"),
  numeroTarjeta: z.string().regex(/^\d{16}$/, "Debe tener 16 digitos, sin espacios"),
  vencimiento: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/AA"),
  cvv: z.string().regex(/^\d{3,4}$/, "El CVV debe tener 3 o 4 digitos"),
})

const inputBase =
  "w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
const inputNormal = `${inputBase} border-input`
const inputError = `${inputBase} border-destructive focus:ring-destructive/30`

const router = useRouter()
const { carrito, vaciarCarrito } = useCart()
const confirmado = ref(false)

const total = computed(() =>
  carrito.value.reduce((sum, item) => sum + item.precio * item.cantidad, 0)
)

const totalItems = computed(() =>
  carrito.value.reduce((sum, item) => sum + item.cantidad, 0)
)

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: toTypedSchema(checkoutSchema),
})

const onSubmit = handleSubmit(() => {
  vaciarCarrito()
  confirmado.value = true
})
</script>

<template>
  <div
    v-if="carrito.length === 0 && !confirmado"
    class="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center"
  >
    <span class="text-5xl mb-4 opacity-40">🛒</span>
    <p class="text-sm font-medium text-foreground mb-4">Tu carrito esta vacio</p>
    <Button as="RouterLink" to="/" variant="outline">Ver catalogo</Button>
  </div>

  <div v-else-if="confirmado" class="max-w-7xl mx-auto px-6 py-10">
    <div class="flex flex-col items-center justify-center py-24 text-center max-w-sm mx-auto">
      <div class="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-6">
        <CheckCircle2 class="h-9 w-9 text-emerald-500" />
      </div>
      <h2 class="font-display text-3xl font-bold text-foreground mb-2">
        Pedido confirmado
      </h2>
      <p class="text-sm text-muted-foreground mb-8 leading-relaxed">
        Tus galletas estan en camino. Recibiras una confirmacion pronto.
      </p>
      <Button @click="router.push('/')">
        <ShoppingBag class="h-4 w-4" />
        Seguir comprando
      </Button>
    </div>
  </div>

  <div v-else class="max-w-7xl mx-auto px-6 py-10">
    <RouterLink
      to="/cart"
      class="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 group w-fit"
    >
      <ArrowLeft class="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
      Volver al carrito
    </RouterLink>

    <h1 class="font-display text-4xl font-bold text-foreground mb-10">Checkout</h1>

    <form @submit="onSubmit">
      <div class="flex flex-col lg:flex-row items-start gap-8">
        <div class="flex-1 min-w-0 w-full space-y-6">
          <section class="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div class="flex items-center gap-2 mb-5">
              <Package class="h-4 w-4 text-primary" />
              <h2 class="font-display text-base font-semibold text-foreground">
                Informacion de envio
              </h2>
            </div>

            <div class="grid grid-cols-1 gap-4">
              <Field name="nombre" v-slot="{ field, errorMessage }">
                <div>
                  <label class="block text-xs font-medium text-foreground mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    v-bind="field"
                    placeholder="Ana Garcia"
                    :class="errorMessage ? inputError : inputNormal"
                  />
                  <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                    {{ errorMessage }}
                  </p>
                </div>
              </Field>

              <Field name="direccion" v-slot="{ field, errorMessage }">
                <div>
                  <label class="block text-xs font-medium text-foreground mb-1.5">
                    Direccion
                  </label>
                  <input
                    v-bind="field"
                    placeholder="Calle 5, Zona 10, Edificio A"
                    :class="errorMessage ? inputError : inputNormal"
                  />
                  <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                    {{ errorMessage }}
                  </p>
                </div>
              </Field>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field name="ciudad" v-slot="{ field, errorMessage }">
                  <div>
                    <label class="block text-xs font-medium text-foreground mb-1.5">
                      Ciudad
                    </label>
                    <input
                      v-bind="field"
                      placeholder="Guatemala"
                      :class="errorMessage ? inputError : inputNormal"
                    />
                    <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                      {{ errorMessage }}
                    </p>
                  </div>
                </Field>

                <Field name="telefono" v-slot="{ field, errorMessage }">
                  <div>
                    <label class="block text-xs font-medium text-foreground mb-1.5">
                      Telefono
                    </label>
                    <input
                      v-bind="field"
                      placeholder="55551234"
                      maxlength="8"
                      :class="errorMessage ? inputError : inputNormal"
                    />
                    <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                      {{ errorMessage }}
                    </p>
                  </div>
                </Field>
              </div>
            </div>
          </section>

          <section class="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <div class="flex items-center gap-2 mb-5">
              <CreditCard class="h-4 w-4 text-primary" />
              <h2 class="font-display text-base font-semibold text-foreground">
                Informacion de pago
              </h2>
            </div>

            <div class="grid grid-cols-1 gap-4">
              <Field name="nombreTarjeta" v-slot="{ field, errorMessage }">
                <div>
                  <label class="block text-xs font-medium text-foreground mb-1.5">
                    Nombre en la tarjeta
                  </label>
                  <input
                    v-bind="field"
                    placeholder="ANA GARCIA"
                    :class="errorMessage ? inputError : inputNormal"
                  />
                  <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                    {{ errorMessage }}
                  </p>
                </div>
              </Field>

              <Field name="numeroTarjeta" v-slot="{ field, errorMessage }">
                <div>
                  <label class="block text-xs font-medium text-foreground mb-1.5">
                    Numero de tarjeta
                  </label>
                  <input
                    v-bind="field"
                    placeholder="4242424242424242"
                    maxlength="16"
                    :class="errorMessage ? inputError : inputNormal"
                  />
                  <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                    {{ errorMessage }}
                  </p>
                </div>
              </Field>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field name="vencimiento" v-slot="{ field, errorMessage }">
                  <div>
                    <label class="block text-xs font-medium text-foreground mb-1.5">
                      Vencimiento
                    </label>
                    <input
                      v-bind="field"
                      placeholder="MM/AA"
                      maxlength="5"
                      :class="errorMessage ? inputError : inputNormal"
                    />
                    <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                      {{ errorMessage }}
                    </p>
                  </div>
                </Field>

                <Field name="cvv" v-slot="{ field, errorMessage }">
                  <div>
                    <label class="block text-xs font-medium text-foreground mb-1.5">
                      CVV
                    </label>
                    <input
                      v-bind="field"
                      placeholder="123"
                      maxlength="4"
                      :class="errorMessage ? inputError : inputNormal"
                    />
                    <p v-if="errorMessage" class="text-xs text-destructive mt-1">
                      {{ errorMessage }}
                    </p>
                  </div>
                </Field>
              </div>
            </div>
          </section>

          <Button type="submit" size="lg" class="w-full" :disabled="isSubmitting">
            Confirmar pedido - Q{{ total.toFixed(2) }}
          </Button>
        </div>

        <aside class="w-full lg:w-72 shrink-0">
          <div class="lg:sticky lg:top-6 rounded-2xl border border-border bg-white shadow-sm overflow-hidden">
            <div class="px-5 py-4 border-b border-border bg-[#FFF1D3]/60">
              <h2 class="font-display text-sm font-semibold text-foreground">
                Resumen del pedido
              </h2>
              <p class="text-xs text-muted-foreground mt-0.5">
                {{ totalItems }} {{ totalItems === 1 ? "galleta" : "galletas" }}
              </p>
            </div>

            <ul class="divide-y divide-border max-h-72 overflow-y-auto">
              <li
                v-for="item in carrito"
                :key="item.id"
                class="flex items-center gap-3 px-5 py-3"
              >
                <span class="text-xl leading-none">{{ item.emoji }}</span>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-medium text-foreground truncate">
                    {{ item.nombre }}
                  </p>
                  <p class="text-xs text-muted-foreground">x{{ item.cantidad }}</p>
                </div>
                <span class="font-sans text-xs font-bold text-primary shrink-0 tabular-nums">
                  Q{{ (item.precio * item.cantidad).toFixed(2) }}
                </span>
              </li>
            </ul>

            <div class="flex items-center justify-between px-5 py-4 border-t border-border bg-[#FFF1D3]/40">
              <span class="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                Total
              </span>
              <span class="font-sans text-lg font-bold text-foreground tabular-nums">
                Q{{ total.toFixed(2) }}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </form>
  </div>
</template>
