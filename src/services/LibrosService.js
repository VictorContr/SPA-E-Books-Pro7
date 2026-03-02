// =============================================================
// SRC/SERVICES/LIBROSSERVICE_VC.JS — Servicio de catálogo de libros
//
// ¿Por qué existe este archivo? (Patrón de Arquitectura)
// Para separar la LÓGICA DE RED de la LÓGICA DE ESTADO (Pinia).
// Pinia solo debe preocuparse por guardar datos. Este archivo se encarga
// de saber QUÉ endpoints tocar y CÓMO enviar los parámetros.
// =============================================================

// Importamos nuestros "clientes" configurados y la variable de la portada
import clienteOpenLibrary_vc, { URL_PORTADA_OL_vc } from '../lib/axiosOpenLibrary.js'
import clienteGoogle_vc from '../lib/axiosGoogle.js'

/**
 * Función encargada de pedir datos a Open Library.
 * Usa async/await para manejar la asincronía de forma limpia.
 */
async function buscarEnOpenLibrary_vc(parametros_vc) {
  // Petición GET a https://openlibrary.org/search.json
  const respuesta_vc = await clienteOpenLibrary_vc.get('/search.json', {
    params: parametros_vc, // Axios convierte este objeto en un string de consulta (ej. ?q=tesis&limit=10)
  })
  
  // Usamos el operador "Optional Chaining" (?.) y "Nullish Coalescing" (??)
  // Si la data existe, devuelve el arreglo 'docs'. Si es null o falla, devuelve un arreglo vacío [].
  return respuesta_vc.data?.docs ?? []
}

/**
 * Función encargada de pedir datos a Google Books (Nuestro Plan B).
 */
async function buscarEnGoogleBooks_vc(parametros_vc) {
  // Petición GET a https://www.googleapis.com/books/v1/volumes
  const respuesta_vc = await clienteGoogle_vc.get('/volumes', {
    params: parametros_vc,
  })
  
  // Devuelve el arreglo 'items' típico de Google Books
  return respuesta_vc.data?.items ?? []
}

// Exportamos las funciones como un "paquete" de herramientas para que Pinia las consuma
export { buscarEnOpenLibrary_vc, buscarEnGoogleBooks_vc, URL_PORTADA_OL_vc }