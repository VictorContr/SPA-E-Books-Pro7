<script setup>
// ============================================================
// COMPONENTS/MODALCARRITO_VC.VUE — Modal del carrito de compras
// Muestra ítems, controles de cantidad, total y checkout
// ============================================================

import { useCarritoStore_vc } from '../stores/carrito.js'
import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'

// ── Store ────────────────────────────────────────────────────
const carritoStore_vc = useCarritoStore_vc()
</script>

<template>
  <!-- TransitionRoot de Headless UI: gestiona la visibilidad con animación -->
  <TransitionRoot appear :show="carritoStore_vc.modalAbierto_vc" as="template">
    <Dialog
      as="div"
      class="relative z-50"
      @close="carritoStore_vc.cerrarModal_vc"
      aria-label="Carrito de compras"
    >

      <!-- Overlay oscuro del fondo -->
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

      <!-- Contenedor del panel del modal -->
      <div class="fixed inset-0 flex items-center justify-center p-4">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0 scale-95 translate-y-4"
          enter-to="opacity-100 scale-100 translate-y-0"
          leave="ease-in duration-200"
          leave-from="opacity-100 scale-100 translate-y-0"
          leave-to="opacity-0 scale-95 translate-y-4"
        >
          <DialogPanel class="contenido-modal_vc w-full max-w-lg">

            <!-- Cabecera del modal -->
            <div class="flex items-center justify-between mb-6">
              <DialogTitle class="text-xl font-bold text-[var(--color-texto-claro_vc)]">
                🛒 Carrito de Compras
                <span v-if="!carritoStore_vc.carritoVacio_vc" class="text-sm font-normal text-[var(--color-texto-muted_vc)] ml-2">
                  ({{ carritoStore_vc.totalUnidades_vc }} unidades)
                </span>
              </DialogTitle>
              <button
                @click="carritoStore_vc.cerrarModal_vc"
                class="w-8 h-8 flex items-center justify-center rounded text-[var(--color-texto-muted_vc)] hover:text-[var(--color-texto-claro_vc)] hover:bg-[var(--color-acento1_vc)] transition-colors"
                aria-label="Cerrar carrito"
              >
                ✕
              </button>
            </div>

            <!-- Estado vacío -->
            <div v-if="carritoStore_vc.carritoVacio_vc" class="text-center py-12">
              <div class="text-5xl mb-4">🛒</div>
              <p class="text-[var(--color-texto-muted_vc)]">Tu carrito está vacío.</p>
              <p class="text-sm text-[var(--color-texto-muted_vc)] mt-1">
                Explora el catálogo y agrega los libros que te interesen.
              </p>
            </div>

            <!-- Lista de ítems del carrito -->
            <div v-else class="flex flex-col gap-4">

              <!-- Ítem individual del carrito -->
              <div
                v-for="item_vc in carritoStore_vc.items_vc"
                :key="item_vc.id_vc"
                class="flex gap-3 p-3 rounded-lg bg-[rgba(11,19,43,0.5)] border border-[var(--color-borde_vc)]"
              >
                <!-- Portada miniatura -->
                <img
                  :src="item_vc.portada_vc"
                  :alt="item_vc.titulo_vc"
                  class="w-14 h-20 object-cover rounded shrink-0"
                />

                <!-- Detalles del ítem -->
                <div class="flex flex-col flex-1 gap-1 min-w-0">
                  <p class="text-sm font-semibold text-[var(--color-texto-claro_vc)] line-clamp-2 leading-tight">
                    {{ item_vc.titulo_vc }}
                  </p>
                  <p class="text-xs text-[var(--color-texto-muted_vc)] truncate">
                    {{ item_vc.autores_vc }}
                  </p>
                  <p class="text-[var(--color-cta_vc)] font-bold text-sm mt-auto">
                    ${{ (item_vc.precio_vc * item_vc.cantidad_vc).toFixed(2) }}
                  </p>
                </div>

                <!-- Controles de cantidad y eliminar -->
                <div class="flex flex-col items-end gap-2 shrink-0">
                  <button
                    @click="carritoStore_vc.eliminarDelCarrito_vc(item_vc.id_vc)"
                    class="boton-peligro_vc text-[10px] px-2 py-1"
                    aria-label="Eliminar del carrito"
                  >
                    ✕
                  </button>

                  <!-- Control de cantidad +/- -->
                  <div class="flex items-center gap-1">
                    <button
                      @click="carritoStore_vc.decrementarCantidad_vc(item_vc.id_vc)"
                      class="w-6 h-6 rounded bg-[var(--color-acento1_vc)] text-[var(--color-texto-claro_vc)] text-xs font-bold flex items-center justify-center hover:bg-[var(--color-acento2_vc)] transition-colors"
                      aria-label="Disminuir cantidad"
                    >
                      −
                    </button>
                    <span class="text-sm font-semibold text-[var(--color-texto-claro_vc)] w-5 text-center">
                      {{ item_vc.cantidad_vc }}
                    </span>
                    <button
                      @click="carritoStore_vc.incrementarCantidad_vc(item_vc.id_vc)"
                      class="w-6 h-6 rounded bg-[var(--color-acento1_vc)] text-[var(--color-texto-claro_vc)] text-xs font-bold flex items-center justify-center hover:bg-[var(--color-acento2_vc)] transition-colors"
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <!-- Divisor -->
              <div class="divisor-gradiente_vc" />

              <!-- Resumen de totales -->
              <div class="flex flex-col gap-2">
                <div class="flex justify-between text-sm text-[var(--color-texto-muted_vc)]">
                  <span>Subtotal ({{ carritoStore_vc.totalUnidades_vc }} unidades)</span>
                  <span class="text-[var(--color-texto-claro_vc)]">${{ carritoStore_vc.totalPrecio_vc }}</span>
                </div>
                <div class="flex justify-between text-sm text-[var(--color-texto-muted_vc)]">
                  <span>IVA (incluido)</span>
                  <span class="text-[var(--color-texto-claro_vc)]">$0.00</span>
                </div>
                <div class="flex justify-between text-base font-bold">
                  <span class="text-[var(--color-texto-claro_vc)]">Total</span>
                  <span class="text-[var(--color-cta_vc)]">${{ carritoStore_vc.totalPrecio_vc }} USD</span>
                </div>
              </div>

              <!-- Botones de acción -->
              <div class="flex gap-3 mt-2">
                <button
                  @click="carritoStore_vc.vaciarCarrito_vc"
                  class="boton-peligro_vc flex-1 py-2"
                >
                  🗑 Vaciar
                </button>
                <button
                  @click="carritoStore_vc.procesarCompra_vc"
                  class="boton-cta_vc flex-1 justify-center py-2 text-sm"
                >
                  💳 Comprar Ahora
                </button>
              </div>
            </div>

          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  </TransitionRoot>
</template>
