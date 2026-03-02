// =============================================================
// SRC/LIB/AXIOSOPENLIBRARY_VC.JS — Singleton Axios › Open Library
//
// ¿Qué hace este archivo?
// Crea una ÚNICA instancia (Singleton) de Axios configurada específicamente
// para hablar con la API de Open Library. Al exportar esta instancia,
// evitamos tener que configurar la URL y los headers en cada petición.
// =============================================================

import axios from "axios";

// 1. LECTURA DE VARIABLES DE ENTORNO
// Usamos import.meta.env (específico de Vite) para leer el archivo .env
// Esto mantiene nuestras URLs separadas del código fuente por seguridad y limpieza.
const urlBase_vc = import.meta.env.VITE_API_OPEN_LIBRARY_vc;

// EXPORTAMOS la URL de portadas para que el servicio y el store puedan usarla
// al momento de armar la imagen de cada libro.
export const URL_PORTADA_OL_vc = import.meta.env.VITE_URL_PORTADA_OL_vc;

// 2. GUARDIA DE SEGURIDAD (Falla rápido)
// Si a ti o a otro desarrollador se le olvida crear el .env, la app explota
// inmediatamente con un error claro, en lugar de fallar silenciosamente.
if (!urlBase_vc || !URL_PORTADA_OL_vc) {
  throw new Error(
    "[axiosOpenLibrary_vc] Faltan variables de entorno. " +
      "Verifica tu archivo .env en la raíz del proyecto.",
  );
}

// 3. CREACIÓN DE LA INSTANCIA (El "Cliente")
const clienteOpenLibrary_vc = axios.create({
  baseURL: urlBase_vc, // Todas las peticiones partirán de https://openlibrary.org
  timeout: 10_000, // Si la API no responde en 10 segundos, aborta la petición (evita cargas infinitas)
  headers: {
    Accept: "application/json", // Le decimos a la API que solo entendemos formato JSON
  },
});

// 4. INTERCEPTOR DE PETICIÓN (REQUEST)
// Esto es como un "portero" que revisa cada petición ANTES de que salga de tu app.
// Útil para inyectar tokens de seguridad o, en este caso, para depuración.
clienteOpenLibrary_vc.interceptors.request.use(
  (configuracion_vc) => {
    // Si estamos en entorno de desarrollo (npm run dev), imprimimos en consola
    if (import.meta.env.DEV) {
      console.info(
        `[OpenLibrary ▶] ${configuracion_vc.method?.toUpperCase()} ` +
          `${configuracion_vc.baseURL}${configuracion_vc.url}`,
      );
    }
    return configuracion_vc; // Dejamos que la petición continúe
  },
  (error_vc) => Promise.reject(error_vc),
);

// 5. INTERCEPTOR DE RESPUESTA (RESPONSE)
// El "portero" que revisa lo que llega de la API ANTES de dárselo a tu aplicación.
clienteOpenLibrary_vc.interceptors.response.use(
  (respuesta_vc) => respuesta_vc, // Si todo salió bien (HTTP 200), pasa la data
  (error_vc) => {
    // Si hay un error (ej. 404 No encontrado, 500 Error de servidor)
    const estado_vc = error_vc.response?.status;
    if (import.meta.env.DEV) {
      console.error(
        `[OpenLibrary ✗] HTTP ${estado_vc ?? "sin respuesta"} — ${error_vc.message}`,
      );
    }
    // Rechazamos la promesa para que el bloque 'catch' en el store se active
    return Promise.reject(error_vc);
  },
);

export default clienteOpenLibrary_vc;
