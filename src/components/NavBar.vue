<script setup>
// ============================================================
// COMPONENTS/NAVBAR_VC.VUE — Barra de navegación de la Tienda
// Solo presente en TiendaView; incluye botones de carrito y favoritos
// ============================================================

import { useCarritoStore_vc }   from '../stores/carrito.js'
import { useFavoritosStore_vc } from '../stores/favoritos.js'
import { useRouter } from 'vue-router'

// ── Stores y router ──────────────────────────────────────────
const carritoStore_vc   = useCarritoStore_vc()
const favoritosStore_vc = useFavoritosStore_vc()
const enrutador_vc      = useRouter()

/** Navega al landing page */
function irALanding_vc() {
  enrutador_vc.push({ name: 'landing_vc' })
}
</script>

<template>
  <nav
    class="sticky top-0 z-40 flex items-center justify-between px-6 py-4 border-b border-[var(--color-borde_vc)] bg-[rgba(11,19,43,0.95)] backdrop-blur-lg"
    aria-label="Navegación principal de la tienda"
  >
    <!-- Logo / Marca -->
    <button
      @click="irALanding_vc"
      class="flex items-center gap-2 text-[var(--color-cta_vc)] font-bold text-lg tracking-tight hover:opacity-80 transition-opacity"
      aria-label="Volver al inicio"
    >
      <span class="text-2xl">📚</span>
      <span class="font-serif">E-Books</span>
    </button>

    <!-- Slot para título central (opcional) -->
    <slot name="titulo_vc" />

    <!-- Acciones del usuario: Favoritos + Carrito -->
    <div class="flex items-center gap-3">

      <!-- Botón de favoritos con contador -->
      <button
        @click="favoritosStore_vc.abrirPanel_vc"
        class="relative flex items-center gap-2 boton-secundario_vc py-2 px-3"
        aria-label="`Favoritos: ${favoritosStore_vc.totalFavoritos_vc} libros`"
      >
        <span>♥</span>
        <span class="hidden sm:inline text-xs">Favoritos</span>
        <span
          v-if="favoritosStore_vc.totalFavoritos_vc > 0"
          class="contador-badge_vc"
        >
          {{ favoritosStore_vc.totalFavoritos_vc }}
        </span>
      </button>

      <!-- Botón del carrito con contador -->
      <button
        @click="carritoStore_vc.abrirModal_vc"
        class="relative flex items-center gap-2 boton-cta_vc py-2 px-4 text-sm"
        aria-label="`Carrito: ${carritoStore_vc.totalUnidades_vc} artículos`"
      >
        <span>🛒</span>
        <span class="hidden sm:inline">Carrito</span>
        <span
          v-if="carritoStore_vc.totalUnidades_vc > 0"
          class="counter-badge_vc absolute -top-2 -right-2 bg-[var(--color-primario_vc)] text-[var(--color-cta_vc)] border border-[var(--color-cta_vc)] rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-black"
        >
          {{ carritoStore_vc.totalUnidades_vc }}
        </span>
      </button>

    </div>
  </nav>
</template>
