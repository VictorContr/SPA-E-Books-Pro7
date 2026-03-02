<script setup>
// ============================================================
// COMPONENTS/LIBROCARD_VC.VUE — Tarjeta individual de libro
// Muestra portada, info y botones de acción para cada libro
// ============================================================

import { computed } from "vue";
import { useCarritoStore_vc } from "../stores/carrito.js";
import { useFavoritosStore_vc } from "../stores/favoritos.js";

// ── Props del componente ─────────────────────────────────────
const props_vc = defineProps({
  /** Objeto libro normalizado proveniente del store de libros */
  libro_vc: {
    type: Object,
    required: true,
  },
});

// ── Emits ────────────────────────────────────────────────────
const emitir_vc = defineEmits(["ver-detalle_vc"]);

// ── Stores ───────────────────────────────────────────────────
const carritoStore_vc = useCarritoStore_vc();
const favoritosStore_vc = useFavoritosStore_vc();

// ── Computed: estado del libro respecto a carrito/favoritos ──

/** Indica si el libro está en el carrito */
const enCarrito_vc = computed(() =>
  carritoStore_vc.estaEnCarrito_vc(props_vc.libro_vc.id_vc),
);

/** Indica si el libro está en favoritos */
const esFavorito_vc = computed(() =>
  favoritosStore_vc.esFavorito_vc(props_vc.libro_vc.id_vc),
);

/** Precio formateado con 2 decimales */
const precioFormateado_vc = computed(
  () => `$${props_vc.libro_vc.precio_vc.toFixed(2)}`,
);

/** Primera categoría del libro (para etiqueta) */
const categoria_vc = computed(
  () => props_vc.libro_vc.categorias_vc?.[0] || "Académico",
);

// ── Manejadores de eventos ───────────────────────────────────

/** Agrega o incrementa el libro en el carrito */
function manejarAgregarCarrito_vc() {
  carritoStore_vc.agregarAlCarrito_vc(props_vc.libro_vc);
}

/** Alterna el estado de favorito del libro */
function manejarAgregarFavorito_vc() {
  favoritosStore_vc.alternarFavorito_vc(props_vc.libro_vc);
}

/** Emite evento para que el padre abra el detalle */
function manejarVerDetalle_vc() {
  emitir_vc("ver-detalle_vc", props_vc.libro_vc);
}
</script>

<template>
  <!-- Tarjeta contenedora -->
  <article
    class="tarjeta_vc flex flex-col overflow-hidden group relative"
    role="article"
    :aria-label="`Libro: ${libro_vc.titulo_vc}`">
    <!-- ── Portada del libro ── -->
    <div
      class="relative overflow-hidden bg-[var(--color-primario_vc)] aspect-[3/4]">
      <img
        :src="libro_vc.portada_vc"
        :alt="`Portada de ${libro_vc.titulo_vc}`"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        @error="
          $event.target.src =
            'https://placehold.co/200x280/1c2541/5bc0be?text=E-Book'
        " />

      <!-- Overlay con botón de detalle al hacer hover -->
      <div
        class="absolute inset-0 bg-[var(--color-overlay_vc)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <button
          @click="manejarVerDetalle_vc"
          class="boton-secundario_vc text-sm"
          aria-label="Ver detalles del libro">
          👁 Ver Detalle
        </button>
      </div>

      <!-- Etiqueta de categoría -->
      <span class="absolute top-2 left-2 etiqueta_vc text-[10px]">
        {{ categoria_vc }}
      </span>

      <!-- Botón de favorito -->
      <button
        @click="manejarAgregarFavorito_vc"
        class="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
        :class="
          esFavorito_vc
            ? 'bg-[var(--color-cta_vc)] text-[var(--color-primario_vc)]'
            : 'bg-[var(--color-secundario_vc)] text-[var(--color-texto-muted_vc)] hover:text-[var(--color-cta_vc)]'
        "
        :aria-label="
          esFavorito_vc ? 'Quitar de favoritos' : 'Agregar a favoritos'
        "
        :title="esFavorito_vc ? 'Quitar de favoritos' : 'Agregar a favoritos'">
        {{ esFavorito_vc ? "♥" : "♡" }}
      </button>
    </div>

    <!-- ── Información del libro ── -->
    <div class="flex flex-col flex-1 p-4 gap-2">
      <!-- Título -->
      <h3
        class="text-sm font-semibold text-[var(--color-texto-claro_vc)] leading-tight line-clamp-2"
        :title="libro_vc.titulo_vc">
        {{ libro_vc.titulo_vc }}
      </h3>

      <!-- Autor -->
      <p class="text-xs text-[var(--color-texto-muted_vc)] truncate">
        {{ libro_vc.autores_vc }}
      </p>

      <!-- Calificación y año -->
      <div
        class="flex items-center gap-2 text-xs text-[var(--color-texto-muted_vc)]">
        <span class="text-yellow-400">★</span>
        <span>{{ libro_vc.calificacion_vc }}</span>
        <span>·</span>
        <span>{{ libro_vc.anio_vc }}</span>
        <span v-if="libro_vc.paginas_vc > 0"
          >· {{ libro_vc.paginas_vc }}pp</span
        >
      </div>

      <!-- Precio y botón de carrito -->
      <div
        class="flex items-center justify-between mt-auto pt-2 border-t border-[var(--color-borde_vc)]">
        <!-- Precio formateado -->
        <span class="text-lg font-bold text-[var(--color-cta_vc)]">
          {{ precioFormateado_vc }}
        </span>

        <!-- Botón de agregar al carrito -->
        <button
          @click="manejarAgregarCarrito_vc"
          class="text-xs font-semibold px-3 py-1.5 rounded transition-all duration-200"
          :class="
            enCarrito_vc
              ? 'bg-[var(--color-acento2_vc)] text-[var(--color-primario_vc)]'
              : 'bg-[var(--color-cta_vc)] text-[var(--color-primario_vc)] hover:bg-[#4fffda]'
          "
          :aria-label="
            enCarrito_vc ? 'Ya está en el carrito' : 'Agregar al carrito'
          ">
          {{ enCarrito_vc ? "✓ En Carrito" : "+ Carrito" }}
        </button>
      </div>
    </div>
  </article>
</template>
