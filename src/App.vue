<script setup>
// ============================================================
// APP.VUE — Componente raíz de la aplicación E-Books
// Gestiona las transiciones de ruta y el router-view
// ============================================================

import { useRoute } from "vue-router";

// Ruta actual para acceder a meta-datos si se requiere
const rutaActual_vc = useRoute();
</script>

<template>
  <!--
    router-view con transición de página suave entre Landing y Tienda.
    El componente raíz actúa como shell transparente; toda la estructura
    visual reside dentro de cada vista.
  -->
  <router-view v-slot="{ Component: Componente_vc, route: ruta_vc }">
    <Transition name="transicion-pagina_vc" mode="out-in" appear>
      <component :is="Componente_vc" :key="ruta_vc.path" />
    </Transition>
  </router-view>
</template>

<style>
/* Transición suave entre vistas del router */
.transicion-pagina_vc-enter-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.transicion-pagina_vc-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.transicion-pagina_vc-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.transicion-pagina_vc-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
