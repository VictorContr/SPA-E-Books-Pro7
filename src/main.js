// ============================================================
// MAIN.JS — Punto de entrada principal de la aplicación E-Books
// Inicializa Vue 3, Pinia, Vue Router y Vue Toastification
// ============================================================

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import enrutador_vc from './router/index.js'
import './assets/main.css'

// ── Importar Vue Toastification y su hoja de estilos base ────
// El paquete es "vue-toastification@next" (compatible con Vue 3)
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

// ── Opciones globales del sistema de notificaciones ─────────
// Estas opciones se aplican a TODOS los toasts de la aplicación
// salvo que se sobreescriban en la llamada individual a useToast()
const opcionesToast_vc = {
  // Posición en pantalla: esquina superior derecha
  position: 'top-right',

  // Tiempo de vida de cada notificación en milisegundos
  timeout: 3000,

  // Cierra la notificación si el usuario hace clic en ella
  closeOnClick: true,

  // Pausa el contador mientras el cursor está sobre el toast
  pauseOnHover: true,

  // Muestra una barra de progreso del tiempo restante
  hideProgressBar: false,

  // Permite cerrar manualmente con el botón ×
  closeButton: 'button',

  // Icono contextual según el tipo de toast (éxito, error, etc.)
  icon: true,

  // Número máximo de toasts visibles al mismo tiempo
  maxToasts: 5,

  // Nuevo toast del mismo tipo reemplaza al anterior en lugar de apilarse
  filterBeforeCreate: (toast_vc, toasts_vc) => {
    if (toasts_vc.filter(t_vc => t_vc.type === toast_vc.type).length !== 0) {
      return false
    }
    return toast_vc
  },
}

// Crear la instancia principal de la aplicación Vue
const aplicacion_vc = createApp(App)

// Crear e instalar el gestor de estado Pinia
const gestionEstado_vc = createPinia()
aplicacion_vc.use(gestionEstado_vc)

// Instalar el enrutador de vistas
aplicacion_vc.use(enrutador_vc)

// ── Instalar Vue Toastification con la configuración definida ──
// IMPORTANTE: debe instalarse DESPUÉS de Pinia para que los stores
// puedan acceder a useToast() desde el primer ciclo de vida
aplicacion_vc.use(Toast, opcionesToast_vc)

// Montar la aplicación en el elemento #app del DOM
aplicacion_vc.mount('#app')
