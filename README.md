# 📚 E-Books — Literatura Académica de Vanguardia

> SPA de e-commerce académico construida con Vue 3, Tailwind CSS v4, Pinia y la API de Google Books.

![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-2.3-F7D336?style=flat-square&logo=pinia&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/Licencia-MIT-green?style=flat-square)

---

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [Demo y vistas](#demo-y-vistas)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y arranque](#instalación-y-arranque)
- [Arquitectura y decisiones de diseño](#arquitectura-y-decisiones-de-diseño)
  - [CSS principal y @theme de Tailwind v4](#css-principal-y-theme-de-tailwind-v4)
  - [Stores de Pinia](#stores-de-pinia)
  - [Componentes reutilizables](#componentes-reutilizables)
  - [Vistas (Views)](#vistas-views)
  - [Router](#router)
- [Convención de nomenclatura `_vc`](#convención-de-nomenclatura-_vc)
- [APIs consumidas](#apis-consumidas)
- [Paleta de colores](#paleta-de-colores)
- [Persistencia de datos](#persistencia-de-datos)
- [Accesibilidad](#accesibilidad)

---

## Descripción general

**E-Books** es una plataforma de e-commerce orientada a la venta de literatura académica: libros de metodología, revistas de investigación indexadas y textos de posgrado. El SPA consta de dos secciones principales:

1. **Landing Page** — Página de presentación optimizada para conversión, con testimonios dinámicos consumidos desde una API externa, sección de beneficios, FAQ interactivo y llamadas a la acción.
2. **Tienda / Buscador** — Motor de búsqueda en tiempo real que consulta principalmente la API de **Open Library** (con Google Books como respaldo) para simular un inventario real. Permite buscar material académico, gestionar favoritos y un carrito de compras con persistencia.

---

## Demo y vistas

### Vista 1 · Landing Page (`/`)

| Sección             | Descripción                                                                |
| ------------------- | -------------------------------------------------------------------------- |
| **Hero**            | Título dominante con gradiente, subtítulo académico y dos CTAs principales |
| **Puntos de dolor** | Bloque de contexto atacando fricciones reales del investigador             |
| **Beneficios**      | Grid de 6 tarjetas con ventajas de la plataforma                           |
| **Estadísticas**    | 4 métricas clave + mockup visual de la UI de la tienda                     |
| **Testimonios**     | Carrusel dinámico; pseudónimos generados desde `jsonplaceholder`           |
| **FAQ**             | Acordeón implementado con `Disclosure` de Headless UI                      |
| **Footer**          | CTA final, columnas de navegación y enlaces legales ficticios              |

### Vista 2 · Tienda (`/tienda`)

| Elemento               | Descripción                                                              |
| ---------------------- | ------------------------------------------------------------------------ |
| **NavBar**             | Sticky, con botones de Favoritos y Carrito con contadores en tiempo real |
| **Buscador**           | Input con debounce de 600 ms + botón de búsqueda inmediata               |
| **Filtros rápidos**    | Pills de categoría (Metodología, Tecnología, Filosofía, etc.)            |
| **Grid de libros**     | Auto-fill responsive; portada, autor, precio y acciones en cada tarjeta  |
| **Modal de detalle**   | Descripción completa, metadatos, precio y botones de acción              |
| **Modal de carrito**   | Ítems, controles `+` / `−`, total calculado y botón de checkout          |
| **Panel de favoritos** | Drawer lateral con lista de deseos y opción de mover al carrito          |

---

## Stack tecnológico

| Herramienta                                                  | Versión       | Rol                                                      |
| ------------------------------------------------------------ | ------------- | -------------------------------------------------------- |
| [Vue 3](https://vuejs.org/)                                  | `^3.5.29`     | Framework principal (Composition API + `<script setup>`) |
| [Vite](https://vite.dev/)                                    | `^7.3.1`      | Bundler y servidor de desarrollo                         |
| [@tailwindcss/vite (plugin)](https://github.com/vitejs/vite) | `^4.2.1`      | Plugin de Tailwind para Vite (integración de estilos)    |
| [Pinia](https://pinia.vuejs.org/)                            | `^3.0.4`      | Gestión de estado global                                 |
| [Vue Router](https://router.vuejs.org/)                      | `^5.0.3`      | Enrutamiento SPA                                         |
| [Headless UI](https://headlessui.com/v1/vue)                 | `^1.7.23`     | Componentes UI accesibles (Dialog, Disclosure)           |
| [Axios](https://axios-http.com/)                             | `^1.13.6`     | Cliente HTTP para consumo de APIs                        |
| [Vitest](https://vitest.dev/)                                | (test runner) | Pruebas unitarias/configuración                          |

> Para detalles completos, ver `package.json`.

---

## Estructura del proyecto

```
spa-victor-pro7/
├── .env
├── index.html
├── package.json
├── vite.config.js
├── vitest.config.js
├── public/
└── src/
    ├── main.js
    ├── App.vue
    ├── assets/
    │   └── main.css
    ├── components/
    │   ├── NavBar.vue
    │   ├── LibroCard.vue
    │   ├── ModalCarrito.vue
    │   └── PanelFavoritos.vue
    ├── lib/
    │   ├── axiosGoogle.js
    │   ├── axiosOpenLibrary.js
    │   └── axiosTestimonios.js
    ├── router/
    │   └── index.js
    ├── services/
    │   ├── LibrosService.js
    │   └── TestimoniosService.js
    ├── stores/
    │   ├── libros.js
    │   ├── carrito.js
    │   └── favoritos.js
    └── views/
        ├── LandingView.vue
        └── TiendaView.vue
```

---

## Instalación y arranque

### Prerrequisitos

- Node.js `>=18`
- npm `>=9` (o pnpm / yarn)

### Pasos

```bash
# 1. Clona o descarga el proyecto
git clone https://github.com/tu-usuario/ebooks-spa.git
cd ebooks-spa

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

El servidor arranca en `http://localhost:5173` por defecto.

```bash
# Construir para producción
npm run build

# Previsualizar el build de producción
npm run preview
```

---

## Arquitectura y decisiones de diseño

### CSS principal y `@theme` de Tailwind v4

Archivo: `src/assets/main.css`

Tailwind CSS v4 elimina el archivo `tailwind.config.js` y traslada la configuración al CSS mediante la directiva `@theme`. Todos los tokens de diseño (colores, tipografía, sombras) se definen aquí como variables CSS nativas:

```css
@import "tailwindcss";

@theme {
  --color-primario_vc: #0b132b;
  --color-secundario_vc: #1c2541;
  --color-acento1_vc: #3a506b;
  --color-acento2_vc: #5bc0be;
  --color-cta_vc: #6fffe9;

  --font-sans: "IBM Plex Sans", sans-serif;
  --font-serif: "IBM Plex Serif", serif;
}
```

Adicionalmente, el archivo define clases utilitarias reutilizables: `.boton-cta_vc`, `.tarjeta_vc`, `.input-busqueda_vc`, `.texto-gradiente_vc`, animaciones `@keyframes` y estilos de scrollbar personalizados.

---

### Stores de Pinia

Todos los stores usan la **Composition API de Pinia** (`defineStore` con función de fábrica) en lugar de la Options API.

#### `stores/libros.js`

Responsable de toda la comunicación con la **Google Books API**.

```
Estado:      libros_vc, cargando_vc, error_vc, terminoBusqueda_vc
Getters:     tieneResultados_vc, totalLibros_vc
Acciones:    buscarLibros_vc(), cargarCatalogoInicial_vc(), limpiarResultados_vc()
```

La función `normalizarLibro_vc()` extrae y estandariza cada volumen de la API:

- **Portada**: `imageLinks.thumbnail` → `imageLinks.smallThumbnail` → placeholder generado.
- **Precio**: `saleInfo.listPrice` → `saleInfo.retailPrice` → precio pseudo-aleatorio por semilla del ID.
- **Campos faltantes**: valores de respaldo para editorial, páginas, calificación, etc.

#### `stores/carrito.js`

Lógica transaccional completa con **persistencia automática en `localStorage`** mediante un `watch` profundo.

```
Estado:      items_vc[], modalAbierto_vc
Getters:     cantidadItems_vc, totalUnidades_vc, totalPrecio_vc, carritoVacio_vc
Acciones:    agregarAlCarrito_vc(), eliminarDelCarrito_vc(),
             incrementarCantidad_vc(), decrementarCantidad_vc(),
             vaciarCarrito_vc(), procesarCompra_vc()
```

Al agregar un libro ya existente, se incrementa su `cantidad_vc` en lugar de duplicar el ítem. Al decrementar a `0`, el ítem se elimina automáticamente.

#### `stores/favoritos.js`

Gestión de la lista de deseos con **persistencia en `localStorage`**.

```
Estado:      favoritos_vc[], panelAbierto_vc
Getters:     totalFavoritos_vc, favoritosVacio_vc
Acciones:    alternarFavorito_vc(), agregarFavorito_vc(),
             eliminarFavorito_vc(), limpiarFavoritos_vc()
```

La acción `alternarFavorito_vc()` actúa como toggle: agrega si no existe, elimina si ya está.

---

### Componentes reutilizables

#### `LibroCard_vc.vue`

Tarjeta de libro con aspect ratio `3:4` para la portada. Incluye:

- Overlay con botón "Ver Detalle" al hacer hover (CSS `group-hover`).
- Botón de favorito flotante (top-right) con estado visual reactivo.
- Etiqueta de categoría (top-left).
- Precio en `--color-cta_vc` y botón de carrito con estado "Ya en Carrito".
- Emit `ver-detalle_vc` hacia el componente padre.

**Props:** `libro_vc: Object` (requerido)  
**Emits:** `ver-detalle_vc`

#### `ModalCarrito_vc.vue`

Implementa el carrito como un `Dialog` de Headless UI con `TransitionRoot` para animaciones de entrada/salida. Muestra ítems con controles `+` / `−`, subtotal por ítem, total global y botón de checkout simulado.

#### `PanelFavoritos_vc.vue`

Drawer lateral (slide desde la derecha) usando `Dialog` + `TransitionChild` de Headless UI. Permite eliminar favoritos individuales o moverlos directamente al carrito con `moverAlCarrito_vc()`.

#### `NavBar_vc.vue`

Barra `sticky top-0` con `backdrop-filter: blur`. Los contadores de carrito y favoritos son reactivos en tiempo real gracias a los getters de Pinia.

---

### Vistas (Views)

#### `LandingView.vue`

**Testimonios dinámicos desde API externa:**

```js
// Se consume jsonplaceholder/todos con Axios al montar el componente
const respuesta_vc = await axios.get(
  "https://jsonplaceholder.typicode.com/todos",
  {
    params: { _limit: 10 },
  },
);

// Cada todo.title se capitaliza y recorta a 2 palabras para formar un pseudónimo
pseudonimos_vc.value = respuesta_vc.data.map((todo_vc) => {
  const palabras_vc = todo_vc.title
    .split(" ")
    .slice(0, 2)
    .map((p_vc) => p_vc.charAt(0).toUpperCase() + p_vc.slice(1));
  return `Dr. ${palabras_vc.join(" ")}`;
});
```

Los pseudónimos se fusionan con el arreglo local `opiniones_vc` que contiene los textos reales de reseñas. El carrusel rota automáticamente cada 6 segundos con `setInterval`.

**FAQ con Headless UI `Disclosure`:**

```vue
<Disclosure v-slot="{ open: estaAbierto_vc }" as="div">
  <DisclosureButton>{{ faq_vc.pregunta_vc }}</DisclosureButton>
  <DisclosurePanel>{{ faq_vc.respuesta_vc }}</DisclosurePanel>
</Disclosure>
```

#### `TiendaView.vue`

**Búsqueda con debounce:**

```js
function manejarInputBusqueda_vc() {
  clearTimeout(temporizadorBusqueda_vc);
  temporizadorBusqueda_vc = setTimeout(() => {
    if (campoBusqueda_vc.value.trim().length >= 2) {
      librosStore_vc.buscarLibros_vc(campoBusqueda_vc.value.trim());
    }
  }, 600);
}
```

Evita saturar la API mientras el usuario escribe. La búsqueda inmediata se activa con `Enter` o el botón "Buscar".

---

### Router

```js
const rutas_vc = [
  {
    path: "/",
    name: "landing_vc",
    component: () => import("../views/LandingView.vue"),
  },
  {
    path: "/tienda",
    name: "tienda_vc",
    component: () => import("../views/TiendaView.vue"),
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];
```

- **Lazy loading** en ambas vistas para optimizar el bundle inicial.
- **`scrollBehavior`**: restaura posición guardada o hace scroll al top suavemente.
- **Guard `afterEach`**: actualiza `document.title` con el meta de cada ruta.

---

## Convención de nomenclatura `_vc`

**Regla absoluta:** absolutamente todos los identificadores definidos en el proyecto deben terminar con el sufijo `_vc`. Sin excepciones.

| Tipo                 | Ejemplo                                           |
| -------------------- | ------------------------------------------------- |
| Constante / variable | `const carrito_vc = ref([])`                      |
| Función              | `function buscarLibros_vc() {}`                   |
| Prop                 | `defineProps({ libro_vc: Object })`               |
| Emit                 | `defineEmits(['ver-detalle_vc'])`                 |
| Parámetro            | `function normalizarLibro_vc(volumen_vc) {}`      |
| Variable de bucle    | `v-for="(item_vc, indice_vc) in lista_vc"`        |
| Clase CSS custom     | `.boton-cta_vc`, `.tarjeta_vc`, `.grid-libros_vc` |
| Variable CSS         | `--color-primario_vc`, `--font-sans_vc`           |
| Slot                 | `<template #titulo_vc>`                           |

Los identificadores propios del framework (Vue, Pinia, Headless UI, etc.) conservan su nomenclatura original.

---

## APIs consumidas

### Open Library API

**Endpoint base:** `https://openlibrary.org`

Es la fuente primaria del catálogo. Se realizan búsquedas usando las rutas `/search.json` y se construyen portadas públicas con `https://covers.openlibrary.org` (ambas URIs están expuestas como variables de entorno). No requiere API key y ofrece amplio inventario de libros en múltiples idiomas.

### Google Books API (fallback)

**Endpoint:** `https://www.googleapis.com/books/v1/volumes`

Se utiliza como respaldo cuando Open Library no devuelve resultados adecuados o para enriquecer datos faltantes.

**Parámetros utilizados:**

| Parámetro      | Valor               | Descripción                    |
| -------------- | ------------------- | ------------------------------ |
| `q`            | término del usuario | Consulta de búsqueda           |
| `printType`    | `all`               | Incluye libros y revistas      |
| `maxResults`   | `20–24`             | Cantidad de resultados         |
| `langRestrict` | `es`                | Prioriza resultados en español |
| `orderBy`      | `relevance`         | Orden por relevancia           |

No requiere API Key para uso básico (sujeto a rate limits de Google).

### JSONPlaceholder — Todos

**Endpoint:** `https://jsonplaceholder.typicode.com/todos?_limit=10`

Usado exclusivamente en la Landing Page para generar pseudónimos académicos dinámicos (`Dr. Xxx Yyy`) que se combinan con el arreglo local de reseñas reales.

---

## Paleta de colores

| Variable                | Hex       | Uso                                   |
| ----------------------- | --------- | ------------------------------------- |
| `--color-primario_vc`   | `#0b132b` | Fondo principal de la app             |
| `--color-secundario_vc` | `#1c2541` | Fondos de tarjetas, modales, navbar   |
| `--color-acento1_vc`    | `#3a506b` | Bordes activos, fondos hover          |
| `--color-acento2_vc`    | `#5bc0be` | Etiquetas, calificaciones, gradientes |
| `--color-cta_vc`        | `#6fffe9` | Precio, botones CTA, texto destacado  |

---

## Persistencia de datos

Tanto el carrito como los favoritos se persisten automáticamente en `localStorage` mediante watchers profundos de Pinia.

| Store     | Clave en localStorage |
| --------- | --------------------- |
| Carrito   | `ebooks_carrito_vc`   |
| Favoritos | `ebooks_favoritos_vc` |

El estado se recupera al inicializar cada store (al cargar la aplicación) mediante la función `cargarDesdeStorage_vc()` que parsea el JSON guardado con manejo de errores.

---

## Accesibilidad

El proyecto aplica buenas prácticas de accesibilidad web:

- **Roles semánticos**: `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`, `<header>`.
- **`aria-label`**: en todos los botones de icono, inputs y regiones sin texto descriptivo visible.
- **`aria-live="polite"`**: en las notificaciones toast del carrito.
- **`aria-pressed`**: en los botones de filtro de categoría.
- **`aria-expanded`**: en los acordeones del FAQ (gestionado por Headless UI).
- **`role="tablist"` / `role="tab"`**: en los indicadores del carrusel de testimonios.
- **Atributo `alt`**: en todas las imágenes de portadas.
- **Manejo de error de imagen**: `@error` en `<img>` para mostrar placeholder si la portada falla.
- **Foco de teclado**: Headless UI gestiona el foco dentro de modales y drawers automáticamente.

---

## Licencia

MIT © 2025 E-Books Academic Platform
