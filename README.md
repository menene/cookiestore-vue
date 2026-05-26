# CookieStore: Arquitectura Progresiva con Vue

Este repositorio es un recorrido progresivo para entender como funciona una aplicacion web escalable en Vue, construyendo una tienda en linea de galletas.

El objetivo no es memorizar APIs. El objetivo es entender que problema aparece en cada etapa y que herramienta de Vue lo resuelve.

## Enfoque

Cada rama agrega una capa de arquitectura:

- `01-intro`: catalogo estatico y estado local con `ref`.
- `02-router`: multiples paginas con `vue-router` y el problema del prop drilling.
- `03-context`: estado global nativo con `provide` / `inject`.
- `04-hooks`: composables, ciclo de vida, fetch simulado y persistencia.
- `05-reducers`: estado complejo centralizado con acciones explicitas.
- `06-forms`: checkout con VeeValidate y Zod.
- `07-testing`: ESLint, Prettier, Vitest, Testing Library y Storybook.
- `08-performance`: lazy routes, cache de datos y optimizaciones especificas de Vue.

La UI usa Vue 3, Vite, Tailwind CSS y componentes locales inspirados en shadcn/ui. El foco pedagogico esta en Vue y en la arquitectura, no en pelear con CSS.

## Entorno

Cada rama puede ejecutarse con Node local o Docker.

```bash
npm install
npm run dev
```

Con Docker:

```bash
docker build -t cookiestore-vue .
docker run --rm -p 5173:5173 cookiestore-vue
```

La aplicacion queda disponible en `http://localhost:5173`.
