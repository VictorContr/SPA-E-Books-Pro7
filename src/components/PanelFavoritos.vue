<script setup>
// ============================================================
// COMPONENTS/PANELFAVORITOS_VC.VUE — Panel lateral de favoritos
// Lista de deseos del usuario con opciones de gestión
// ============================================================

import { useFavoritosStore_vc } from '../stores/favoritos.js'
import { useCarritoStore_vc }   from '../stores/carrito.js'
import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'

// ── Stores ───────────────────────────────────────────────────
const favoritosStore_vc = useFavoritosStore_vc()
const carritoStore_vc   = useCarritoStore_vc()

/**
 * Mueve un favorito directamente al carrito
 * @param {Object} libro_vc - Libro favorito a agregar al carrito
 */
function moverAlCarrito_vc(libro_vc) {
  carritoStore_vc.agregarAlCarrito_vc(libro_vc)
  favoritosStore_vc.eliminarFavorito_vc(libro_vc.id_vc)
}
</script>

<template>
  <TransitionRoot appear :show="favoritosStore_vc.panelAbierto_vc" as="template">
    <Dialog
      as="div"
      class="relative z-50"
      @close="favoritosStore_vc.cerrarPanel_vc"
      aria-label="Lista de favoritos"
    >
      <!-- Overlay -->
      <TransitionChild
        as="template"
        enter="ease-out duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="ease-in duration-200"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-[var(--color-overlay_vc)] backdrop-blur-sm" />
      </TransitionChild>

      <!-- Panel deslizable desde la derecha -->
      <div class="fixed inset-y-0 right-0 flex max-w-full">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0 translate-x-full"
          enter-to="opacity-100 translate-x-0"
          leave="ease-in duration-200"
          leave-from="opacity-100 translate-x-0"
          leave-to="opacity-0 translate-x-full"
        >
          <DialogPanel class="w-full max-w-sm flex flex-col bg-[var(--color-secundario_vc)] border-l border-[var(--color-borde_vc)] shadow-2xl">

            <!-- Cabecera -->
            <div class="flex items-center justify-between p-6 border-b border-[var(--color-borde_vc)]">
              <DialogTitle class="text-lg font-bold text-[var(--color-texto-claro_vc)]">
                ♥ Favoritos
                <span class="text-sm font-normal text-[var(--color-texto-muted_vc)] ml-2">
                  ({{ favoritosStore_vc.totalFavoritos_vc }})
                </span>
              </DialogTitle>
              <button
                @click="favoritosStore_vc.cerrarPanel_vc"
                class="w-8 h-8 flex items-center justify-center rounded text-[var(--color-texto-muted_vc)] hover:text-white hover:bg-[var(--color-acento1_vc)] transition-colors"
              >✕</button>
            </div>

            <!-- Lista de favoritos -->
            <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-3">

              <!-- Estado vacío -->
              <div v-if="favoritosStore_vc.favoritosVacio_vc" class="text-center py-16">
                <div class="text-5xl mb-4">♡</div>
                <p class="text-[var(--color-texto-muted_vc)] text-sm">Tu lista de favoritos está vacía.</p>
              </div>

              <!-- Ítem favorito -->
              <div
                v-for="fav_vc in favoritosStore_vc.favoritos_vc"
                :key="fav_vc.id_vc"
                class="flex gap-3 p-3 rounded-lg border border-[var(--color-borde_vc)] bg-[rgba(11,19,43,0.4)]"
              >
                <img
                  :src="fav_vc.portada_vc"
                  :alt="fav_vc.titulo_vc"
                  class="w-12 h-16 object-cover rounded shrink-0"
                />
                <div class="flex flex-col flex-1 gap-1 min-w-0">
                  <p class="text-xs font-semibold text-[var(--color-texto-claro_vc)] line-clamp-2 leading-tight">
                    {{ fav_vc.titulo_vc }}
                  </p>
                  <p class="text-[10px] text-[var(--color-texto-muted_vc)] truncate">
                    {{ fav_vc.autores_vc }}
                  </p>
                  <p class="text-[var(--color-cta_vc)] font-bold text-xs mt-auto">
                    ${{ fav_vc.precio_vc.toFixed(2) }}
                  </p>
                  <div class="flex gap-2 mt-1">
                    <button
                      @click="moverAlCarrito_vc(fav_vc)"
                      class="text-[10px] font-bold px-2 py-1 rounded bg-[var(--color-cta_vc)] text-[var(--color-primario_vc)] hover:bg-[#4fffda] transition-colors"
                    >
                      + Carrito
                    </button>
                    <button
                      @click="favoritosStore_vc.eliminarFavorito_vc(fav_vc.id_vc)"
                      class="boton-peligro_vc text-[10px] px-2 py-1"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Footer del panel -->
            <div v-if="!favoritosStore_vc.favoritosVacio_vc" class="p-4 border-t border-[var(--color-borde_vc)]">
              <button
                @click="favoritosStore_vc.limpiarFavoritos_vc"
                class="boton-peligro_vc w-full py-2 text-sm"
              >
                🗑 Limpiar lista completa
              </button>
            </div>

          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  </TransitionRoot>
</template>
