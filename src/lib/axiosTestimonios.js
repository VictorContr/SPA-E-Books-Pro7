// =============================================================
// SRC/LIB/AXIOSTESTIMONIOS_VC.JS — Singleton Axios › JSONPlaceholder
//
// Usado EXCLUSIVAMENTE por TestimoniosService_vc.js para obtener
// los datos que se mapean como pseudónimos en la Landing Page.
//
// FLUJO DE DATOS:
//   .env → axiosTestimonios_vc.js → TestimoniosService_vc.js → LandingView.vue
// =============================================================

import axios from 'axios'

const urlBase_vc = import.meta.env.VITE_API_TESTIMONIOS_vc

if (!urlBase_vc) {
  throw new Error(
    '[axiosTestimonios_vc] VITE_API_TESTIMONIOS_vc no está definida. ' +
    'Verifica tu archivo .env en la raíz del proyecto.'
  )
}

/**
 * @constant clienteTestimonios_vc
 * Instancia Singleton de Axios para la API de testimonios (JSONPlaceholder).
 * Timeout más corto (5s) porque es una API pública muy rápida;
 * si tarda más de 5s algo raro está ocurriendo.
 */
const clienteTestimonios_vc = axios.create({
  baseURL: urlBase_vc,
  timeout: 5_000,
  headers: {
    Accept: 'application/json',
  },
})

// ── Interceptor de REQUEST ────────────────────────────────────
clienteTestimonios_vc.interceptors.request.use(
  (configuracion_vc) => {
    if (import.meta.env.DEV) {
      console.info(
        `[Testimonios ▶] ${configuracion_vc.method?.toUpperCase()} ` +
        `${configuracion_vc.baseURL}${configuracion_vc.url}`
      )
    }
    return configuracion_vc
  },
  (error_vc) => Promise.reject(error_vc)
)

// ── Interceptor de RESPONSE ───────────────────────────────────
clienteTestimonios_vc.interceptors.response.use(
  (respuesta_vc) => respuesta_vc,
  (error_vc) => {
    if (import.meta.env.DEV) {
      console.error(
        `[Testimonios ✗] HTTP ${error_vc.response?.status ?? 'sin respuesta'} — ${error_vc.message}`
      )
    }
    return Promise.reject(error_vc)
  }
)

export default clienteTestimonios_vc