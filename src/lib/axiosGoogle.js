// =============================================================
// SRC/LIB/AXIOSGOOGLE_VC.JS — Singleton Axios › Google Books API
//
// ¿Qué hace este archivo?
// Es el cliente configurado para nuestra fuente SECUNDARIA (fallback).
// Entra en acción solo si Open Library falla.
// =============================================================

import axios from 'axios'

// Obtenemos la URL base desde el .env
const urlBase_vc = import.meta.env.VITE_API_GOOGLE_BOOKS_vc

// Validación de seguridad de variables de entorno
if (!urlBase_vc) {
  throw new Error(
    '[axiosGoogle_vc] VITE_API_GOOGLE_BOOKS_vc no está definida. ' +
    'Verifica tu archivo .env en la raíz del proyecto.'
  )
}

// Creamos la instancia para Google Books
const clienteGoogle_vc = axios.create({
  baseURL: urlBase_vc,
  timeout: 8_000, // Google suele ser más rápido, 8 segundos es suficiente límite
  headers: {
    Accept: 'application/json',
  },
})

// ── Interceptor de REQUEST (Para depuración) ──────────────────
clienteGoogle_vc.interceptors.request.use(
  (configuracion_vc) => {
    if (import.meta.env.DEV) {
      console.info(
        `[GoogleBooks ▶] ${configuracion_vc.method?.toUpperCase()} ` +
        `${configuracion_vc.baseURL}${configuracion_vc.url}`
      )
    }
    return configuracion_vc
  },
  (error_vc) => Promise.reject(error_vc)
)

// ── Interceptor de RESPONSE (Manejo de Rate Limit) ────────────
clienteGoogle_vc.interceptors.response.use(
  (respuesta_vc) => respuesta_vc,
  (error_vc) => {
    const estado_vc = error_vc.response?.status

    if (import.meta.env.DEV) {
      // Manejo específico del ERROR 429: "Demasiadas Peticiones"
      // Google Books bloquea temporalmente las IPs que hacen muchas consultas sin API Key.
      if (estado_vc === 429) {
        console.warn(
          '[GoogleBooks ✗] HTTP 429 — Rate limit alcanzado. ' +
          'Considera agregar una API key o cambiar a Open Library como fuente principal.'
        )
      } else {
        console.error(
          `[GoogleBooks ✗] HTTP ${estado_vc ?? 'sin respuesta'} — ${error_vc.message}`
        )
      }
    }

    // Retorna el error al código que hizo la petición
    return Promise.reject(error_vc)
  }
)

export default clienteGoogle_vc