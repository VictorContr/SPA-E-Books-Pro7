// ============================================================
// STORES/FAVORITOS.JS — Store Pinia para lista de deseos
// Gestión de favoritos con persistencia en localStorage
// y notificaciones toast en cada acción relevante
// ============================================================

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// ── Importar useToast de vue-toastification ──────────────────
import { useToast } from 'vue-toastification'

const CLAVE_STORAGE_FAVORITOS_vc = 'ebooks_favoritos_vc'

export const useFavoritosStore_vc = defineStore('favoritos_vc', () => {

  function cargarDesdeStorage_vc() {
    try {
      const guardado_vc = localStorage.getItem(CLAVE_STORAGE_FAVORITOS_vc)
      return guardado_vc ? JSON.parse(guardado_vc) : []
    } catch (err_vc) {
      console.warn('[FavoritosStore] Error al cargar desde localStorage:', err_vc)
      return []
    }
  }

  // ── Estado reactivo ──────────────────────────────────────
  const favoritos_vc    = ref(cargarDesdeStorage_vc())
  const panelAbierto_vc = ref(false)

  // ── Persistencia automática ──────────────────────────────
  watch(
    favoritos_vc,
    (nuevosFavoritos_vc) => {
      try {
        localStorage.setItem(CLAVE_STORAGE_FAVORITOS_vc, JSON.stringify(nuevosFavoritos_vc))
      } catch (err_vc) {
        console.warn('[FavoritosStore] Error al guardar en localStorage:', err_vc)
      }
    },
    { deep: true }
  )

  // ── Getters ──────────────────────────────────────────────
  const totalFavoritos_vc = computed(() => favoritos_vc.value.length)
  const favoritosVacio_vc = computed(() => favoritos_vc.value.length === 0)

  // ── Acciones ─────────────────────────────────────────────

  function esFavorito_vc(idLibro_vc) {
    return favoritos_vc.value.some(fav_vc => fav_vc.id_vc === idLibro_vc)
  }

  /**
   * Agrega un libro a la lista de favoritos.
   * Dispara un toast de ÉXITO confirmando la acción.
   * @param {Object} libro_vc - Objeto libro normalizado
   */
  function agregarFavorito_vc(libro_vc) {
    const toast_vc = useToast()

    if (!esFavorito_vc(libro_vc.id_vc)) {
      favoritos_vc.value.push({
        id_vc:        libro_vc.id_vc,
        titulo_vc:    libro_vc.titulo_vc,
        autores_vc:   libro_vc.autores_vc,
        portada_vc:   libro_vc.portada_vc,
        precio_vc:    libro_vc.precio_vc,
        agregadoEn_vc: new Date().toISOString(),
      })

      // ── Toast ÉXITO: libro agregado a favoritos ──────────
      toast_vc.success('♥ Agregado a tus favoritos.')
    }
  }

  /**
   * Elimina un libro de la lista de favoritos.
   * Dispara un toast de INFORMACIÓN confirmando la eliminación.
   * @param {string} idLibro_vc - ID del libro a eliminar
   */
  function eliminarFavorito_vc(idLibro_vc) {
    const toast_vc  = useToast()
    const indice_vc = favoritos_vc.value.findIndex(fav_vc => fav_vc.id_vc === idLibro_vc)

    if (indice_vc !== -1) {
      favoritos_vc.value.splice(indice_vc, 1)

      // ── Toast INFORMACIÓN: libro eliminado de favoritos ──
      toast_vc.info('♡ Eliminado de tus favoritos.')
    }
  }

  /**
   * Alterna el estado de favorito: agrega con toast de éxito
   * o elimina con toast de información, según corresponda.
   * @param {Object} libro_vc - Objeto libro normalizado
   */
  function alternarFavorito_vc(libro_vc) {
    if (esFavorito_vc(libro_vc.id_vc)) {
      eliminarFavorito_vc(libro_vc.id_vc)
    } else {
      agregarFavorito_vc(libro_vc)
    }
  }

  /**
   * Vacía completamente la lista de favoritos.
   * Acción silenciosa (sin toast) ya que se usa en flujos internos
   * como "mover todo al carrito".
   */
  function limpiarFavoritos_vc() {
    favoritos_vc.value = []
  }

  function abrirPanel_vc()  { panelAbierto_vc.value = true  }
  function cerrarPanel_vc() { panelAbierto_vc.value = false }

  return {
    favoritos_vc,
    panelAbierto_vc,
    totalFavoritos_vc,
    favoritosVacio_vc,
    esFavorito_vc,
    agregarFavorito_vc,
    eliminarFavorito_vc,
    alternarFavorito_vc,
    limpiarFavoritos_vc,
    abrirPanel_vc,
    cerrarPanel_vc,
  }
})
