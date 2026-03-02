// ============================================================
// STORES/LIBROS.JS — Store Pinia para gestión del catálogo
//
// ¿Qué hace este archivo?
// Es el "Cerebro" de los libros. Guarda la lista de libros, el estado
// de carga, y orquesta el mecanismo de "Fallback" (Si la API A falla, usa la API B).
// ============================================================

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// ── IMPORTACIONES DE RED ──────────────────────────────────────
// Fíjate que el store NO importa Axios. Importa las funciones limpias
// desde la capa de servicios, logrando un código más desacoplado.
import { 
  buscarEnOpenLibrary_vc, 
  buscarEnGoogleBooks_vc,
  URL_PORTADA_OL_vc
} from '../services/LibrosService.js'

// ── IMPORTACIONES DE UI ───────────────────────────────────────
import { useToast } from 'vue-toastification' // Para alertas en pantalla

// ── FUNCIONES DE APOYO INTERNAS ───────────────────────────────

// Genera un precio inventado pero consistente (el mismo libro siempre cuesta igual)
function generarPrecio_vc(semilla_vc) {
  return parseFloat((12.99 + (semilla_vc % 28)).toFixed(2))
}

// Si un libro no tiene imagen, genera una imagen de reemplazo automáticamente
function portadaFallback_vc(titulo_vc) {
  return `https://placehold.co/200x280/1c2541/5bc0be?text=${encodeURIComponent((titulo_vc || 'E-Book').slice(0, 14))}`
}

// ── DEFINICIÓN DEL STORE (COMPOSITION API) ────────────────────
export const useLibrosStore_vc = defineStore('libros_vc', () => {

  // 1. ESTADO REACTIVO (Variables que actualizan la vista cuando cambian)
  const libros_vc          = ref([])       // Arreglo principal de libros a mostrar
  const cargando_vc        = ref(false)    // Controla si mostramos un "Spinner" o mensaje de carga
  const error_vc           = ref(null)     // Guarda textos de error para mostrar en la UI
  const terminoBusqueda_vc = ref('')       // Lo que el usuario escribió en el input
  const ultimaBusqueda_vc  = ref('')       // Para evitar buscar lo mismo dos veces seguidas
  const fuenteActual_vc    = ref('')       // Nos dice si los datos vinieron de Google u OpenLibrary

  // 2. GETTERS (Propiedades computadas basadas en el estado)
  const tieneResultados_vc = computed(() => libros_vc.value.length > 0)
  const totalLibros_vc     = computed(() => libros_vc.value.length)

  // 3. NORMALIZADORES (Adaptadores de datos)
  // Como cada API devuelve los JSON con nombres diferentes (Google usa 'volumeInfo.title', 
  // Open Library usa 'title'), usamos estas funciones para estandarizar todo
  // a un formato único que nuestra vista (TiendaView.vue) entienda.

  function normalizarOpenLibrary_vc(doc_vc, indice_vc) {
    // Si la API nos da el ID de la portada (cover_i), armamos la URL usando la constante
    // importada desde el servicio. Si no, usamos la imagen de fallback.
    const portada_vc = doc_vc.cover_i
      ? `${URL_PORTADA_OL_vc}/${doc_vc.cover_i}-M.jpg`
      : portadaFallback_vc(doc_vc.title)

    // Creamos un número único basado en letras para calcular un precio ficticio
    const semilla_vc = (doc_vc.key || String(indice_vc))
      .split('')
      .reduce((acc_vc, c_vc) => acc_vc + c_vc.charCodeAt(0), 0)

    // Retornamos un objeto "Limpio" y estandarizado
    return {
      id_vc:          doc_vc.key || `ol-${indice_vc}`,
      titulo_vc:      doc_vc.title || 'Sin título',
      autores_vc:     (doc_vc.author_name || []).slice(0, 2).join(', ') || 'Autor desconocido',
      editorial_vc:   (doc_vc.publisher   || [])[0] || 'Editorial académica',
      anio_vc:        doc_vc.first_publish_year || 'N/D',
      descripcion_vc: doc_vc.subtitle || 'Texto académico de referencia en su área disciplinar.',
      categorias_vc:  (doc_vc.subject || ['Académico']).slice(0, 3),
      paginas_vc:     doc_vc.number_of_pages_median || 0,
      idioma_vc:      (doc_vc.language || ['es'])[0],
      portada_vc,
      precio_vc:      generarPrecio_vc(semilla_vc),
      calificacion_vc: doc_vc.ratings_average
        ? doc_vc.ratings_average.toFixed(1)
        : (3.5 + (semilla_vc % 15) / 10).toFixed(1),
      enlaceVista_vc: doc_vc.key ? `https://openlibrary.org${doc_vc.key}` : '#',
    }
  }

  function normalizarGoogleBooks_vc(volumen_vc) {
    const info_vc     = volumen_vc.volumeInfo || {}
    const venta_vc    = volumen_vc.saleInfo   || {}
    const imagenes_vc = info_vc.imageLinks    || {}

    const portada_vc = imagenes_vc.thumbnail || imagenes_vc.smallThumbnail || portadaFallback_vc(info_vc.title)

    let precio_vc
    if (venta_vc.saleability === 'FOR_SALE' && venta_vc.listPrice) {
      precio_vc = parseFloat(venta_vc.listPrice.amount.toFixed(2))
    } else {
      const semilla_vc = (volumen_vc.id || 'x').split('').reduce((a_vc, c_vc) => a_vc + c_vc.charCodeAt(0), 0)
      precio_vc = generarPrecio_vc(semilla_vc)
    }

    return {
      id_vc:          volumen_vc.id,
      titulo_vc:      info_vc.title || 'Sin título',
      autores_vc:     (info_vc.authors || []).join(', ') || 'Autor desconocido',
      editorial_vc:   info_vc.publisher || 'Editorial académica',
      anio_vc:        (info_vc.publishedDate || '').slice(0, 4) || 'N/D',
      descripcion_vc: info_vc.description || 'Sin descripción disponible.',
      categorias_vc:  info_vc.categories  || ['Académico'],
      paginas_vc:     info_vc.pageCount   || 0,
      idioma_vc:      info_vc.language    || 'es',
      portada_vc,
      precio_vc,
      calificacion_vc: info_vc.averageRating ? info_vc.averageRating.toFixed(1) : (3.5 + Math.random() * 1.4).toFixed(1),
      enlaceVista_vc:  info_vc.previewLink || '#',
    }
  }

  // 4. ACCIONES (Métodos que alteran el estado o hacen peticiones)

  async function obtenerDocsOpenLibrary_vc(consulta_vc, limite_vc) {
    // Definimos qué parámetros exactos necesita la API de Open Library
    const docs_vc = await buscarEnOpenLibrary_vc({
      q:      consulta_vc,
      limit:  limite_vc,
      lang:   'spa', // Forzamos resultados en español
      fields: 'key,title,author_name,cover_i,first_publish_year,publisher,' +
              'subject,number_of_pages_median,language,subtitle,ratings_average',
    })
    // Mapeamos los datos crudos a nuestro formato limpio
    return docs_vc.map(normalizarOpenLibrary_vc)
  }

  async function obtenerVolumenesGoogle_vc(consulta_vc, limite_vc) {
    const volumenes_vc = await buscarEnGoogleBooks_vc({
      q:          consulta_vc,
      printType:  'all',
      maxResults: limite_vc,
      orderBy:    'relevance',
    })
    return volumenes_vc.map(normalizarGoogleBooks_vc)
  }

  /**
   * EL MOTOR PRINCIPAL DE BÚSQUEDA Y FALLBACK
   * Intenta con la API primaria. Si explota, captura el error (catch) e
   * intenta con la secundaria. Si ambas explotan, notifica al usuario.
   */
  async function buscarLibros_vc(consulta_vc, limite_vc = 20) {
    // Prevención de envíos múltiples: Si busco "vue" y ya estoy mostrando "vue", ignora el clic.
    if (consulta_vc === ultimaBusqueda_vc.value && libros_vc.value.length > 0) return

    // Reiniciamos variables antes de buscar
    cargando_vc.value        = true
    error_vc.value           = null
    terminoBusqueda_vc.value = consulta_vc

    try {
      // ── INTENTO 1: Open Library (Sin restricciones) ──
      const resultados_vc = await obtenerDocsOpenLibrary_vc(consulta_vc, limite_vc)

      if (resultados_vc.length > 0) {
        // ¡Éxito! Guardamos los datos y detenemos la ejecución con 'return'
        libros_vc.value         = resultados_vc
        ultimaBusqueda_vc.value = consulta_vc
        fuenteActual_vc.value   = 'Open Library'
        return 
      }

      // Si la API responde bien pero da 0 resultados, forzamos un error 
      // para que el bloque 'catch' se active y pruebe el Plan B.
      throw new Error('Sin resultados en Open Library')

    } catch (errPrimario_vc) {
      console.warn('[LibrosStore] Open Library falló, intentando Google Books…', errPrimario_vc.message)

      try {
        // ── INTENTO 2: Google Books (Plan de contingencia) ──
        const resultadosGB_vc = await obtenerVolumenesGoogle_vc(consulta_vc, limite_vc)

        if (resultadosGB_vc.length > 0) {
          libros_vc.value         = resultadosGB_vc
          ultimaBusqueda_vc.value = consulta_vc
          fuenteActual_vc.value   = 'Google Books'
        } else {
          libros_vc.value = [] // Ni Google encontró nada
        }

      } catch (errFallback_vc) {
        // ── INTENTO 3: Ambas APIs murieron ──
        // Instanciamos el sistema de notificaciones
        const toast_vc = useToast()
        console.error('[LibrosStore] Ambas APIs fallaron:', errFallback_vc)

        // Mostramos alerta roja en la esquina superior derecha
        toast_vc.error(
          'Ocurrió un error al buscar los libros. Verifica tu conexión e intenta de nuevo.',
          { timeout: 5000 }
        )

        // Dejamos un mensaje de error para mostrar en la interfaz (TiendaView.vue)
        error_vc.value  = 'No se pudo conectar con el catálogo. Verifica tu conexión e intenta nuevamente.'
        libros_vc.value = []
      }
    } finally {
      // Ya sea que triunfe o fracase, quitamos el estado de carga
      cargando_vc.value = false
    }
  }

  // Funciones de inicialización y limpieza...
  async function cargarCatalogoInicial_vc() {
    await buscarLibros_vc('metodologia investigacion academica', 24)
  }

  function limpiarResultados_vc() {
    libros_vc.value          = []
    terminoBusqueda_vc.value = ''
    ultimaBusqueda_vc.value  = ''
    error_vc.value           = null
    fuenteActual_vc.value    = ''
  }

  // Todo lo que el Store "Expone" para que los componentes puedan usarlo
  return {
    libros_vc, cargando_vc, error_vc, terminoBusqueda_vc, fuenteActual_vc,
    tieneResultados_vc, totalLibros_vc,
    buscarLibros_vc, cargarCatalogoInicial_vc, limpiarResultados_vc,
  }
})