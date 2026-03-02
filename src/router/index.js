// ============================================================
// ROUTER/INDEX.JS — Configuración de Vue Router
// Define las dos rutas principales del SPA
// ============================================================

import { createRouter, createWebHistory } from 'vue-router'

// Importación lazy (carga diferida) de las vistas para optimizar el bundle
const VistaLanding_vc = () => import('../views/LandingView.vue')
const VistaTienda_vc  = () => import('../views/TiendaView.vue')

// Definición del arreglo de rutas de la aplicación
const rutas_vc = [
  {
    path: '/',
    name: 'landing_vc',
    component: VistaLanding_vc,
    meta: { titulo_vc: 'E-Books — Literatura Académica' }
  },
  {
    path: '/tienda',
    name: 'tienda_vc',
    component: VistaTienda_vc,
    meta: { titulo_vc: 'E-Books — Explorar Catálogo' }
  },
  // Ruta de respaldo: redirige cualquier ruta no encontrada al landing
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

// Crear la instancia del enrutador con historial HTML5
const enrutador_vc = createRouter({
  history: createWebHistory(),
  routes: rutas_vc,
  // Comportamiento del scroll al navegar entre rutas
  scrollBehavior(hacia_vc, desde_vc, posicionGuardada_vc) {
    if (posicionGuardada_vc) return posicionGuardada_vc
    return { top: 0, behavior: 'smooth' }
  }
})

// Guard de navegación: actualizar el título del documento en cada ruta
enrutador_vc.afterEach((ruta_vc) => {
  document.title = ruta_vc.meta.titulo_vc || 'E-Books'
})

export default enrutador_vc
