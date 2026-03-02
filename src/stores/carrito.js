// ============================================================
// STORES/CARRITO.JS — Store Pinia para gestión del carrito
// Lógica transaccional completa con persistencia en localStorage
// y notificaciones toast integradas en cada acción relevante
// ============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// ── Importar useToast de vue-toastification ──────────────────
// Se llama DENTRO de las acciones (no en el cuerpo del store)
// porque Toastification requiere que la app ya esté montada
import { useToast } from 'vue-toastification'

// Clave usada para persistir el carrito en localStorage
const CLAVE_STORAGE_CARRITO_vc = 'ebooks_carrito_vc'

// Límite máximo de copias permitidas del mismo libro en el carrito
const LIMITE_CANTIDAD_vc = 5

export const useCarritoStore_vc = defineStore('carrito_vc', () => {

  // ── Inicialización: cargar estado guardado desde localStorage ──
  function cargarDesdeStorage_vc() {
    try {
      const guardado_vc = localStorage.getItem(CLAVE_STORAGE_CARRITO_vc)
      return guardado_vc ? JSON.parse(guardado_vc) : []
    } catch (err_vc) {
      console.warn('[CarritoStore] Error al cargar desde localStorage:', err_vc)
      return []
    }
  }

  // ── Estado reactivo ──────────────────────────────────────
  const items_vc          = ref(cargarDesdeStorage_vc())
  const modalAbierto_vc   = ref(false)
  const ultimoAgregado_vc = ref(null)

  // ── Persistencia automática con watcher ─────────────────
  watch(
    items_vc,
    (nuevosItems_vc) => {
      try {
        localStorage.setItem(CLAVE_STORAGE_CARRITO_vc, JSON.stringify(nuevosItems_vc))
      } catch (err_vc) {
        console.warn('[CarritoStore] Error al guardar en localStorage:', err_vc)
      }
    },
    { deep: true }
  )

  // ── Getters (computed) ───────────────────────────────────
  const cantidadItems_vc = computed(() => items_vc.value.length)

  const totalUnidades_vc = computed(() =>
    items_vc.value.reduce((suma_vc, item_vc) => suma_vc + item_vc.cantidad_vc, 0)
  )

  const totalPrecio_vc = computed(() => {
    const monto_vc = items_vc.value.reduce(
      (suma_vc, item_vc) => suma_vc + (item_vc.precio_vc * item_vc.cantidad_vc),
      0
    )
    return monto_vc.toFixed(2)
  })

  const carritoVacio_vc = computed(() => items_vc.value.length === 0)

  // ── Acciones ─────────────────────────────────────────────

  function estaEnCarrito_vc(idLibro_vc) {
    return items_vc.value.some(item_vc => item_vc.id_vc === idLibro_vc)
  }

  function encontrarIndice_vc(idLibro_vc) {
    return items_vc.value.findIndex(item_vc => item_vc.id_vc === idLibro_vc)
  }

  /**
   * Agrega un libro al carrito o incrementa su cantidad si ya existe.
   * Dispara un toast de ÉXITO al agregar correctamente.
   * Dispara un toast de ERROR si se supera el límite de LIMITE_CANTIDAD_vc copias.
   * @param {Object} libro_vc - Objeto libro normalizado del store de libros
   */
  function agregarAlCarrito_vc(libro_vc) {
    // Obtener instancia del sistema de notificaciones
    const toast_vc = useToast()

    const indice_vc = encontrarIndice_vc(libro_vc.id_vc)

    if (indice_vc !== -1) {
      // El libro ya existe: verificar si se puede incrementar
      if (items_vc.value[indice_vc].cantidad_vc >= LIMITE_CANTIDAD_vc) {
        // ── Toast ERROR: límite de copias alcanzado ──────────
        toast_vc.error(
          `No puedes agregar más de ${LIMITE_CANTIDAD_vc} copias del mismo libro.`,
          { timeout: 4000 }
        )
        return
      }
      items_vc.value[indice_vc].cantidad_vc++
    } else {
      // Agregar nuevo ítem con cantidad inicial de 1
      items_vc.value.push({
        id_vc:       libro_vc.id_vc,
        titulo_vc:   libro_vc.titulo_vc,
        autores_vc:  libro_vc.autores_vc,
        portada_vc:  libro_vc.portada_vc,
        precio_vc:   libro_vc.precio_vc,
        cantidad_vc: 1,
      })
    }

    // ── Toast ÉXITO: libro agregado correctamente ────────────
    toast_vc.success('📚 Libro agregado al carrito con éxito.')

    // Guardar referencia del último ítem agregado para feedback visual en la tarjeta
    ultimoAgregado_vc.value = libro_vc.id_vc
    setTimeout(() => { ultimoAgregado_vc.value = null }, 2000)
  }

  /**
   * Elimina completamente un ítem del carrito.
   * Dispara un toast de ADVERTENCIA informando la eliminación.
   * @param {string} idLibro_vc - ID del libro a eliminar
   */
  function eliminarDelCarrito_vc(idLibro_vc) {
    const toast_vc  = useToast()
    const indice_vc = encontrarIndice_vc(idLibro_vc)

    if (indice_vc !== -1) {
      const tituloCorto_vc = items_vc.value[indice_vc].titulo_vc.slice(0, 35)
      items_vc.value.splice(indice_vc, 1)

      // ── Toast ADVERTENCIA: libro eliminado del carrito ───────
      toast_vc.warning(`🗑 "${tituloCorto_vc}..." eliminado del carrito.`)
    }
  }

  /**
   * Incrementa en 1 la cantidad de un ítem.
   * Respeta el límite de LIMITE_CANTIDAD_vc; muestra error si se supera.
   * @param {string} idLibro_vc - ID del libro
   */
  function incrementarCantidad_vc(idLibro_vc) {
    const toast_vc  = useToast()
    const indice_vc = encontrarIndice_vc(idLibro_vc)

    if (indice_vc !== -1) {
      if (items_vc.value[indice_vc].cantidad_vc >= LIMITE_CANTIDAD_vc) {
        // ── Toast ERROR: límite de copias al incrementar ─────
        toast_vc.error(`Máximo ${LIMITE_CANTIDAD_vc} copias por título.`)
        return
      }
      items_vc.value[indice_vc].cantidad_vc++
    }
  }

  /**
   * Decrementa en 1 la cantidad; si llega a 0, elimina el ítem.
   * La eliminación por decremento NO dispara toast (es acción silenciosa menor).
   * @param {string} idLibro_vc - ID del libro
   */
  function decrementarCantidad_vc(idLibro_vc) {
    const indice_vc = encontrarIndice_vc(idLibro_vc)
    if (indice_vc !== -1) {
      if (items_vc.value[indice_vc].cantidad_vc <= 1) {
        items_vc.value.splice(indice_vc, 1)
      } else {
        items_vc.value[indice_vc].cantidad_vc--
      }
    }
  }

  /**
   * Vacía completamente el carrito.
   * Dispara un toast de INFORMACIÓN si el carrito tenía ítems.
   */
  function vaciarCarrito_vc() {
    const toast_vc = useToast()

    if (items_vc.value.length > 0) {
      // ── Toast INFORMACIÓN: carrito vaciado ──────────────────
      toast_vc.info('🛒 El carrito ha sido vaciado.')
    }

    items_vc.value = []
  }

  function abrirModal_vc() {
    modalAbierto_vc.value = true
  }

  function cerrarModal_vc() {
    modalAbierto_vc.value = false
  }

  /**
   * Simula el proceso de compra: vacía el carrito y cierra el modal.
   * El toast de confirmación se omite aquí porque el alert nativo
   * ya provee el feedback; puede reemplazarse por toast si se desea.
   */
  function procesarCompra_vc() {
    const toast_vc = useToast()
    const unidades_vc = totalUnidades_vc.value
    const total_vc    = totalPrecio_vc.value

    vaciarCarrito_vc()
    cerrarModal_vc()

    // ── Toast ÉXITO: compra completada ───────────────────────
    // Se lanza DESPUÉS de vaciar para que el mensaje sea el último visible
    setTimeout(() => {
      toast_vc.success(
        `✅ ¡Compra exitosa! ${unidades_vc} libro(s) por $${total_vc} USD. Revisa tu correo.`,
        { timeout: 6000 }
      )
    }, 300)
  }

  return {
    items_vc,
    modalAbierto_vc,
    ultimoAgregado_vc,
    cantidadItems_vc,
    totalUnidades_vc,
    totalPrecio_vc,
    carritoVacio_vc,
    estaEnCarrito_vc,
    agregarAlCarrito_vc,
    eliminarDelCarrito_vc,
    incrementarCantidad_vc,
    decrementarCantidad_vc,
    vaciarCarrito_vc,
    abrirModal_vc,
    cerrarModal_vc,
    procesarCompra_vc,
  }
})
