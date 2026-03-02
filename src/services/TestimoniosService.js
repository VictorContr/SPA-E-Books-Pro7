// =============================================================
// SRC/SERVICES/TESTIMONIOSSERVICE_VC.JS — Servicio de testimonios
//
// RESPONSABILIDAD ÚNICA: obtener los datos de la API de JSONPlaceholder
// que se usan para generar pseudónimos dinámicos en la Landing Page.
//
// FLUJO DE DATOS:
//   LandingView.vue (onMounted)
//     → obtenerTestimonios_vc()
//       → clienteTestimonios_vc
//         → GET https://jsonplaceholder.typicode.com/todos?_limit=10
// =============================================================

import clienteTestimonios_vc from '../lib/axiosTestimonios.js'

/**
 * Obtiene un listado de "todos" de JSONPlaceholder.
 * La Landing Page mapea el campo `title` de cada todo como pseudónimo
 * académico para los testimonios de la sección Social Proof.
 *
 * @param {number} [limite_vc=10] - Cantidad de registros a solicitar
 * @returns {Promise<Array>} Array de objetos { id, title, completed, ... }
 */
async function obtenerTestimonios_vc(limite_vc = 10) {
  // GET https://jsonplaceholder.typicode.com/todos?_limit=10
  // El parámetro _limit es propio de JSONPlaceholder para paginar resultados
  const respuesta_vc = await clienteTestimonios_vc.get('/todos', {
    params: { _limit: limite_vc },
  })

  // Devolver el array completo; el componente se encarga del mapeo a pseudónimos
  return respuesta_vc.data ?? []
}

export { obtenerTestimonios_vc }