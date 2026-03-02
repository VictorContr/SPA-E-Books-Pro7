<script setup>
// ============================================================
// VIEWS/TIENDAVIEW.VUE — Vista principal de la tienda/buscador
// Integra buscador con Google Books API, carrito y favoritos
// ============================================================

import { ref, onMounted, watch } from "vue";
import { useLibrosStore_vc } from "../stores/libros.js";
import { useCarritoStore_vc } from "../stores/carrito.js";
import { useFavoritosStore_vc } from "../stores/favoritos.js";
import NavBar from "../components/NavBar.vue";
import LibroCard from "../components/LibroCard.vue";
import ModalCarrito from "../components/ModalCarrito.vue";
import PanelFavoritos from "../components/PanelFavoritos.vue";
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/vue";

// ── Stores ───────────────────────────────────────────────────
const librosStore_vc = useLibrosStore_vc();
const carritoStore_vc = useCarritoStore_vc();
const favoritosStore_vc = useFavoritosStore_vc();

// ── Estado local de la vista ─────────────────────────────────
/** Valor del campo de búsqueda en tiempo real */
const campoBusqueda_vc = ref("");
/** Libro seleccionado para el modal de detalle */
const libroDetalle_vc = ref(null);
/** Controla el modal de detalle de libro */
const modalDetalle_vc = ref(false);
/** Filtro de categoría activo */
const filtroCategoria_vc = ref("Todos");
/** Estado del indicador de notificación de carrito */
const notificacionCarrito_vc = ref(false);
/** Mensaje de notificación */
const mensajeNotificacion_vc = ref("");

// Categorías de filtro rápido disponibles
const categorias_vc = ref([
  "Todos",
  "Metodología",
  "Ciencias Sociales",
  "Tecnología",
  "Filosofía",
  "Administración",
  "Educación",
  "Medicina",
]);

// ── Manejadores de búsqueda ──────────────────────────────────

/** Timer para el debounce del campo de búsqueda */
let temporizadorBusqueda_vc = null;

/**
 * Ejecuta la búsqueda con un debounce de 600ms
 * Evita múltiples peticiones mientras el usuario escribe
 */
function manejarInputBusqueda_vc() {
  clearTimeout(temporizadorBusqueda_vc);
  temporizadorBusqueda_vc = setTimeout(() => {
    if (campoBusqueda_vc.value.trim().length >= 2) {
      librosStore_vc.buscarLibros_vc(campoBusqueda_vc.value.trim());
    }
  }, 600);
}

/**
 * Ejecuta la búsqueda inmediatamente al presionar Enter o el botón
 */
function buscarAhora_vc() {
  clearTimeout(temporizadorBusqueda_vc);
  const termino_vc = campoBusqueda_vc.value.trim();
  if (termino_vc.length >= 1) {
    librosStore_vc.buscarLibros_vc(termino_vc);
  } else {
    librosStore_vc.cargarCatalogoInicial_vc();
  }
}

/**
 * Aplica un filtro de categoría predefinida
 * @param {string} categoria_vc - Categoría a buscar
 */
function aplicarFiltroCategoria_vc(categoria_vc) {
  filtroCategoria_vc.value = categoria_vc;
  if (categoria_vc === "Todos") {
    campoBusqueda_vc.value = "";
    librosStore_vc.cargarCatalogoInicial_vc();
  } else {
    campoBusqueda_vc.value = categoria_vc;
    librosStore_vc.buscarLibros_vc(categoria_vc + " academic");
  }
}

// ── Manejadores del modal de detalle ────────────────────────

/**
 * Abre el modal de detalle para un libro específico
 * @param {Object} libro_vc - Libro a mostrar en el detalle
 */
function abrirDetalle_vc(libro_vc) {
  libroDetalle_vc.value = libro_vc;
  modalDetalle_vc.value = true;
}

/**
 * Cierra el modal de detalle del libro
 */
function cerrarDetalle_vc() {
  modalDetalle_vc.value = false;
  setTimeout(() => {
    libroDetalle_vc.value = null;
  }, 300);
}

// ── Acciones de carrito y favoritos con notificación ─────────

/**
 * Agrega el libro del detalle al carrito y muestra notificación
 * @param {Object} libro_vc - Libro a agregar al carrito
 */
function agregarDetalleAlCarrito_vc(libro_vc) {
  carritoStore_vc.agregarAlCarrito_vc(libro_vc);
  mostrarNotificacion_vc(
    `"${libro_vc.titulo_vc.slice(0, 30)}..." agregado al carrito`,
  );
  cerrarDetalle_vc();
}

/**
 * Muestra una notificación temporal en pantalla
 * @param {string} mensaje_vc - Texto de la notificación
 */
function mostrarNotificacion_vc(mensaje_vc) {
  mensajeNotificacion_vc.value = mensaje_vc;
  notificacionCarrito_vc.value = true;
  setTimeout(() => {
    notificacionCarrito_vc.value = false;
  }, 3000);
}

// ── Lifecycle: cargar catálogo inicial al montar la vista ────
onMounted(() => {
  librosStore_vc.cargarCatalogoInicial_vc();
});
</script>

<template>
  <div class="min-h-screen bg-[var(--color-primario_vc)]">
    <!-- Barra de navegación superior -->
    <NavBar />

    <!-- Modales y paneles globales -->
    <ModalCarrito />
    <PanelFavoritos />

    <!-- ── Notificación toast flotante ── -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-4">
      <div
        v-if="notificacionCarrito_vc"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg bg-[var(--color-secundario_vc)] border border-[var(--color-acento2_vc)] text-sm text-[var(--color-texto-claro_vc)] shadow-2xl flex items-center gap-2"
        role="status"
        aria-live="polite">
        <span class="text-[var(--color-cta_vc)]">✓</span>
        {{ mensajeNotificacion_vc }}
      </div>
    </Transition>

    <div class="max-w-7xl mx-auto px-6 py-8">
      <!-- ── Cabecera de la tienda ── -->
      <header class="text-center mb-10 animar-entrada_vc">
        <h1 class="text-3xl md:text-4xl font-bold font-serif mb-2">
          Catálogo <span class="texto-gradiente_vc">Académico</span>
        </h1>
        <p class="text-[var(--color-texto-muted_vc)]">
          Explora más de 10 millones de títulos. Resultados en tiempo real desde
          Google Books.
        </p>
      </header>

      <!-- ── Buscador principal ── -->
      <div class="flex gap-3 mb-8 max-w-2xl mx-auto">
        <div class="relative flex-1">
          <span
            class="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-texto-muted_vc)]"
            >🔍</span
          >
          <input
            v-model="campoBusqueda_vc"
            type="search"
            placeholder="Buscar: metodología, ciencias sociales, SPSS..."
            class="input-busqueda_vc pl-11"
            @input="manejarInputBusqueda_vc"
            @keydown.enter="buscarAhora_vc"
            aria-label="Buscar libros académicos" />
        </div>
        <button
          @click="buscarAhora_vc"
          class="boton-cta_vc px-6 shrink-0"
          :disabled="librosStore_vc.cargando_vc"
          aria-label="Ejecutar búsqueda">
          <span
            v-if="librosStore_vc.cargando_vc"
            class="w-4 h-4 border-2 border-[var(--color-primario_vc)] border-t-transparent rounded-full girando_vc inline-block"></span>
          <span v-else>Buscar</span>
        </button>
      </div>

      <!-- ── Filtros de categoría rápida ── -->
      <div
        class="flex flex-wrap gap-2 mb-8 justify-center"
        role="group"
        aria-label="Filtros de categoría">
        <button
          v-for="cat_vc in categorias_vc"
          :key="cat_vc"
          @click="aplicarFiltroCategoria_vc(cat_vc)"
          class="text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200"
          :class="
            filtroCategoria_vc === cat_vc
              ? 'bg-[var(--color-cta_vc)] text-[var(--color-primario_vc)] border-[var(--color-cta_vc)]'
              : 'border-[var(--color-borde_vc)] text-[var(--color-texto-muted_vc)] hover:border-[var(--color-acento2_vc)] hover:text-[var(--color-acento2_vc)]'
          "
          :aria-pressed="filtroCategoria_vc === cat_vc">
          {{ cat_vc }}
        </button>
      </div>

      <!-- ── Estado de carga ── -->
      <div
        v-if="librosStore_vc.cargando_vc"
        class="flex flex-col items-center justify-center py-24 gap-4">
        <div
          class="w-12 h-12 border-3 border-[var(--color-acento2_vc)] border-t-transparent rounded-full girando_vc"></div>
        <p class="text-[var(--color-texto-muted_vc)]">
          Buscando en el catálogo global...
        </p>
      </div>

      <!-- ── Estado de error ── -->
      <div
        v-else-if="librosStore_vc.error_vc"
        class="text-center py-16"
        role="alert">
        <div class="text-5xl mb-4">⚠️</div>
        <p class="text-[var(--color-texto-claro_vc)] font-semibold mb-2">
          Error de conexión
        </p>
        <p class="text-[var(--color-texto-muted_vc)] mb-6 text-sm">
          {{ librosStore_vc.error_vc }}
        </p>
        <button
          @click="librosStore_vc.cargarCatalogoInicial_vc"
          class="boton-cta_vc">
          Reintentar
        </button>
      </div>

      <!-- ── Estado vacío (sin resultados) ── -->
      <div
        v-else-if="
          !librosStore_vc.cargando_vc && !librosStore_vc.tieneResultados_vc
        "
        class="text-center py-16">
        <div class="text-5xl mb-4">📭</div>
        <p class="text-[var(--color-texto-claro_vc)] font-semibold mb-2">
          Sin resultados
        </p>
        <p class="text-[var(--color-texto-muted_vc)] text-sm">
          No encontramos títulos para "{{ librosStore_vc.terminoBusqueda_vc }}".
          Intenta con otros términos.
        </p>
      </div>

      <!-- ── Grid de resultados ── -->
      <section v-else aria-label="Resultados del catálogo">
        <!-- Info de resultados -->
        <div class="flex items-center justify-between mb-4">
          <p class="text-sm text-[var(--color-texto-muted_vc)]">
            <span class="text-[var(--color-acento2_vc)] font-semibold">{{
              librosStore_vc.totalLibros_vc
            }}</span>
            títulos encontrados
            <span v-if="librosStore_vc.terminoBusqueda_vc">
              para "{{ librosStore_vc.terminoBusqueda_vc }}"</span
            >
          </p>
          <p class="text-xs text-[var(--color-texto-muted_vc)]">
            Resultados en tiempo real · Google Books API
          </p>
        </div>

        <!-- Grid de tarjetas de libros -->
        <div class="grid-libros_vc">
          <LibroCard
            v-for="libro_vc in librosStore_vc.libros_vc"
            :key="libro_vc.id_vc"
            :libro_vc="libro_vc"
            @ver-detalle_vc="abrirDetalle_vc"
            class="animar-entrada_vc" />
        </div>
      </section>
    </div>

    <!-- ══════════════════════════════════════════════════════
         MODAL DE DETALLE DE LIBRO (Headless UI Dialog)
         ══════════════════════════════════════════════════════ -->
    <TransitionRoot appear :show="modalDetalle_vc" as="template">
      <Dialog
        as="div"
        class="relative z-50"
        @close="cerrarDetalle_vc"
        aria-label="Detalle del libro">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="ease-in duration-200"
          leave-from="opacity-100"
          leave-to="opacity-0">
          <div
            class="fixed inset-0 bg-[var(--color-overlay_vc)] backdrop-blur-sm" />
        </TransitionChild>

        <div class="fixed inset-0 flex items-center justify-center p-4">
          <TransitionChild
            as="template"
            enter="ease-out duration-300"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="ease-in duration-200"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95">
            <DialogPanel
              v-if="libroDetalle_vc"
              class="contenido-modal_vc max-w-2xl w-full">
              <!-- Cabecera del modal de detalle -->
              <div class="flex items-start justify-between mb-6">
                <DialogTitle
                  class="text-lg font-bold text-[var(--color-texto-claro_vc)] pr-4 leading-tight">
                  {{ libroDetalle_vc.titulo_vc }}
                </DialogTitle>
                <button
                  @click="cerrarDetalle_vc"
                  class="shrink-0 w-8 h-8 flex items-center justify-center rounded text-[var(--color-texto-muted_vc)] hover:text-white hover:bg-[var(--color-acento1_vc)] transition-colors">
                  ✕
                </button>
              </div>

              <!-- Cuerpo del detalle -->
              <div class="flex gap-6">
                <!-- Portada del libro en el modal -->
                <div class="shrink-0">
                  <img
                    :src="libroDetalle_vc.portada_vc"
                    :alt="libroDetalle_vc.titulo_vc"
                    class="w-32 h-44 object-cover rounded-lg shadow-lg" />
                </div>

                <!-- Información detallada -->
                <div class="flex-1 min-w-0 space-y-3">
                  <div>
                    <p
                      class="text-xs text-[var(--color-texto-muted_vc)] uppercase tracking-wider mb-1">
                      Autor(es)
                    </p>
                    <p class="text-sm text-[var(--color-texto-claro_vc)]">
                      {{ libroDetalle_vc.autores_vc }}
                    </p>
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <p class="text-xs text-[var(--color-texto-muted_vc)]">
                        Editorial
                      </p>
                      <p class="text-sm text-[var(--color-texto-claro_vc)]">
                        {{ libroDetalle_vc.editorial_vc }}
                      </p>
                    </div>
                    <div>
                      <p class="text-xs text-[var(--color-texto-muted_vc)]">
                        Año
                      </p>
                      <p class="text-sm text-[var(--color-texto-claro_vc)]">
                        {{ libroDetalle_vc.anio_vc }}
                      </p>
                    </div>
                    <div>
                      <p class="text-xs text-[var(--color-texto-muted_vc)]">
                        Idioma
                      </p>
                      <p
                        class="text-sm text-[var(--color-texto-claro_vc)] uppercase">
                        {{ libroDetalle_vc.idioma_vc }}
                      </p>
                    </div>
                    <div>
                      <p class="text-xs text-[var(--color-texto-muted_vc)]">
                        Páginas
                      </p>
                      <p class="text-sm text-[var(--color-texto-claro_vc)]">
                        {{ libroDetalle_vc.paginas_vc || "N/D" }}
                      </p>
                    </div>
                  </div>
                  <!-- Calificación -->
                  <div class="flex items-center gap-2">
                    <span class="text-yellow-400">★</span>
                    <span class="text-sm text-[var(--color-texto-claro_vc)]">{{
                      libroDetalle_vc.calificacion_vc
                    }}</span>
                    <span class="etiqueta_vc text-[10px] ml-2">{{
                      libroDetalle_vc.categorias_vc?.[0] || "Académico"
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- Descripción del libro -->
              <div class="mt-5 pt-5 border-t border-[var(--color-borde_vc)]">
                <p
                  class="text-xs text-[var(--color-texto-muted_vc)] uppercase tracking-wider mb-2">
                  Descripción
                </p>
                <p
                  class="text-sm text-[var(--color-texto-muted_vc)] leading-relaxed line-clamp-4">
                  {{ libroDetalle_vc.descripcion_vc }}
                </p>
              </div>

              <!-- Precio y botones de acción -->
              <div class="mt-5 flex items-center justify-between">
                <div>
                  <p class="text-xs text-[var(--color-texto-muted_vc)]">
                    Precio
                  </p>
                  <p class="text-3xl font-black text-[var(--color-cta_vc)]">
                    ${{ libroDetalle_vc.precio_vc.toFixed(2) }}
                    <span
                      class="text-xs font-normal text-[var(--color-texto-muted_vc)]"
                      >USD</span
                    >
                  </p>
                </div>
                <div class="flex gap-3">
                  <button
                    @click="
                      favoritosStore_vc.alternarFavorito_vc(libroDetalle_vc)
                    "
                    class="py-2 px-4 text-sm rounded font-bold transition-colors duration-300 border"
                    :class="
                      favoritosStore_vc.esFavorito_vc(libroDetalle_vc.id_vc)
                        ? 'bg-[var(--color-cta_vc)] text-[var(--color-primario_vc)] border-[var(--color-cta_vc)] shadow-[0_0_10px_var(--color-cta_vc)]'
                        : 'border-[var(--color-borde_vc)] text-[var(--color-texto-claro_vc)] hover:border-[var(--color-cta_vc)] hover:text-[var(--color-cta_vc)] bg-transparent'
                    "
                    :aria-label="
                      favoritosStore_vc.esFavorito_vc(libroDetalle_vc.id_vc)
                        ? 'Quitar de favoritos'
                        : 'Agregar a favoritos'
                    ">
                    {{
                      favoritosStore_vc.esFavorito_vc(libroDetalle_vc.id_vc)
                        ? "♥ Favorito"
                        : "♡ Guardar"
                    }}
                  </button>

                  <button
                    @click="agregarDetalleAlCarrito_vc(libroDetalle_vc)"
                    class="py-2 px-5 text-sm rounded font-bold transition-all duration-300"
                    :class="
                      carritoStore_vc.estaEnCarrito_vc(libroDetalle_vc.id_vc)
                        ? 'bg-[var(--color-acento2_vc)] text-[var(--color-primario_vc)] hover:bg-opacity-80'
                        : 'bg-[var(--color-cta_vc)] text-[var(--color-primario_vc)] hover:shadow-[0_0_15px_var(--color-cta_vc)]'
                    "
                    :aria-label="
                      carritoStore_vc.estaEnCarrito_vc(libroDetalle_vc.id_vc)
                        ? 'Agregar otra copia al carrito'
                        : 'Agregar al carrito'
                    ">
                    {{
                      carritoStore_vc.estaEnCarrito_vc(libroDetalle_vc.id_vc)
                        ? "🛒 Agregar Más"
                        : "🛒 Al Carrito"
                    }}
                  </button>
                </div>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </TransitionRoot>
  </div>
</template>
