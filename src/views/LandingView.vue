<script setup>
// ============================================================
// VIEWS/LANDINGVIEW.VUE — Landing Page de alta conversión
// Testimonios dinámicos desde jsonplaceholder + FAQ con Headless UI
// ============================================================

import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/vue";
import { obtenerTestimonios_vc } from '../services/TestimoniosService.js'

// ── Router ───────────────────────────────────────────────────
const enrutador_vc = useRouter();

// ── Estado de testimonios ────────────────────────────────────
/** Índice del testimonio actualmente visible */
const indiceTestimonio_vc = ref(0);
/** Arreglo de pseudónimos obtenidos de la API de todos */
const pseudonimos_vc = ref([]);
/** Estado de carga de testimonios */
const cargandoTestimonios_vc = ref(true);

/**
 * Textos reales de reseñas para combinar con los datos de la API
 * Se usan con los pseudónimos generados dinámicamente
 */
const opiniones_vc = ref([
  {
    texto_vc:
      "Encontré todos los textos que necesitaba para mi doctorado en un solo lugar. La interfaz es intuitiva y los precios son muy accesibles.",
    rol_vc: "Estudiante de Doctorado en Educación",
    calificacion_vc: 5,
  },
  {
    texto_vc:
      "Como investigador, necesito acceso a literatura actualizada constantemente. E-Books me ahorra horas de búsqueda en fuentes dispersas.",
    rol_vc: "Investigador Senior, UNAM",
    calificacion_vc: 5,
  },
  {
    texto_vc:
      "La calidad del catálogo académico es excepcional. Encontré revistas indexadas que no estaban en ninguna otra plataforma local.",
    rol_vc: "Docente universitaria de Metodología",
    calificacion_vc: 5,
  },
  {
    texto_vc:
      "Increíble plataforma. Compré tres libros de epistemología y llegaron al instante. El proceso de compra es fluido y seguro.",
    rol_vc: "Maestrante en Filosofía de la Ciencia",
    calificacion_vc: 4,
  },
  {
    texto_vc:
      "Mi equipo de investigación usa E-Books como recurso bibliográfico principal. La relación calidad-precio es inmejorable.",
    rol_vc: "Coordinadora de Posgrado",
    calificacion_vc: 5,
  },
]);

/**
 * Testimonio actualmente en pantalla, fusionando datos de API y opiniones locales
 * Usa el índice para rotar entre testimonios combinados
 */
const testimonioActual_vc = computed(() => {
  const opinion_vc = opiniones_vc.value[indiceTestimonio_vc.value];
  const pseudonimo_vc =
    pseudonimos_vc.value[indiceTestimonio_vc.value] || "Académico verificado";
  return { ...opinion_vc, nombre_vc: pseudonimo_vc };
});

/**
 * Avanza al siguiente testimonio (ciclo circular)
 */
function siguienteTestimonio_vc() {
  indiceTestimonio_vc.value =
    (indiceTestimonio_vc.value + 1) % opiniones_vc.value.length;
}

/**
 * Retrocede al testimonio anterior (ciclo circular)
 */
function anteriorTestimonio_vc() {
  indiceTestimonio_vc.value =
    (indiceTestimonio_vc.value - 1 + opiniones_vc.value.length) %
    opiniones_vc.value.length;
}

/**
 * Salta directamente a un testimonio por índice
 * @param {number} indice_vc - Índice del testimonio a mostrar
 */
function irATestimonio_vc(indice_vc) {
  indiceTestimonio_vc.value = indice_vc;
}

/**
 * Consume la API jsonplaceholder/todos y mapea los títulos como pseudónimos
 * Se combina con el arreglo local de opiniones_vc
 */
async function cargarPseudonimosDesdeAPI_vc() {
  try {
    // El servicio encapsula la URL, el cliente Axios y los parámetros
    const todos_vc = await obtenerTestimonios_vc(10)

    pseudonimos_vc.value = todos_vc.map((todo_vc) => {
      const palabras_vc = todo_vc.title
        .split(' ')
        .slice(0, 2)
        .map((p_vc) => p_vc.charAt(0).toUpperCase() + p_vc.slice(1))
      return `Dr. ${palabras_vc.join(' ')}`
    })
  } catch (err_vc) {
    console.warn('[LandingView] Error al cargar pseudónimos:', err_vc)
    pseudonimos_vc.value = [
      'Dr. Carlos Mendoza', 'Dra. Ana Torres', 'Prof. Luis Reyes',
      'Dra. María Soto',   'Dr. Pablo Ríos'
    ]
  } finally {
    cargandoTestimonios_vc.value = false
  }
}

// ── FAQ: preguntas frecuentes ────────────────────────────────
const preguntasFrecuentes_vc = ref([
  {
    pregunta_vc: "¿Los libros están disponibles inmediatamente tras la compra?",
    respuesta_vc:
      "Sí. Al completar tu compra, recibirás un enlace de descarga instantánea en el correo registrado. Los archivos están en formato PDF/EPUB de alta resolución sin DRM.",
  },
  {
    pregunta_vc: "¿Los textos están actualizados con las últimas ediciones?",
    respuesta_vc:
      "Nuestro catálogo se sincroniza con bases de datos académicas globales. Priorizamos las ediciones más recientes y siempre indicamos el año de publicación en cada ficha.",
  },
  {
    pregunta_vc: "¿Puedo usar los libros para investigación y publicaciones?",
    respuesta_vc:
      "Los libros adquiridos son para uso personal y académico. Para publicaciones institucionales o reproducciones masivas, consulta nuestra política de licencias institucionales.",
  },
  {
    pregunta_vc: "¿Qué métodos de pago aceptan?",
    respuesta_vc:
      "Aceptamos tarjetas Visa, Mastercard, American Express, PayPal y transferencias bancarias. Todos los pagos se procesan con encriptación SSL de grado bancario.",
  },
  {
    pregunta_vc:
      "¿Puedo solicitar un reembolso si el contenido no satisface mis necesidades?",
    respuesta_vc:
      "Ofrecemos garantía de satisfacción de 7 días. Si el contenido no corresponde a la descripción, procesamos el reembolso completo sin preguntas.",
  },
]);

// ── Beneficios de la plataforma ──────────────────────────────
const beneficios_vc = ref([
  {
    icono_vc: "🎓",
    titulo_vc: "Fuentes Verificadas",
    descripcion_vc:
      "Cada título es auditado y proviene de editoriales académicas reconocidas internacionalmente.",
  },
  {
    icono_vc: "⚡",
    titulo_vc: "Acceso Inmediato",
    descripcion_vc:
      "Descarga en segundos. Sin esperas, sin envíos. El conocimiento cuando lo necesitas.",
  },
  {
    icono_vc: "🔍",
    titulo_vc: "Buscador Potente",
    descripcion_vc:
      "Motor de búsqueda semántico conectado a Google Books API con más de 10M de títulos.",
  },
  {
    icono_vc: "💰",
    titulo_vc: "Precios Académicos",
    descripcion_vc:
      "Tarifas justas pensadas para investigadores y estudiantes, sin suscripciones forzosas.",
  },
  {
    icono_vc: "🌐",
    titulo_vc: "Multidisciplinar",
    descripcion_vc:
      "Desde metodología cuantitativa hasta humanidades digitales. Todo en un solo lugar.",
  },
  {
    icono_vc: "🔒",
    titulo_vc: "Pago Seguro",
    descripcion_vc:
      "Infraestructura con cifrado SSL y verificación de identidad en cada transacción.",
  },
]);

// ── Estadísticas de la plataforma ───────────────────────────
const estadisticas_vc = ref([
  { valor_vc: "10M+", etiqueta_vc: "Títulos disponibles" },
  { valor_vc: "98%", etiqueta_vc: "Satisfacción general" },
  { valor_vc: "150+", etiqueta_vc: "Editoriales asociadas" },
  { valor_vc: "24/7", etiqueta_vc: "Acceso permanente" },
]);

/** Navega a la vista de la Tienda */
function irATienda_vc() {
  enrutador_vc.push({ name: "tienda_vc" });
}

// ── Lifecycle ────────────────────────────────────────────────
onMounted(() => {
  cargarPseudonimosDesdeAPI_vc();

  // Auto-rotar testimonios cada 6 segundos
  setInterval(siguienteTestimonio_vc, 6000);
});
</script>

<template>
  <main class="min-h-screen fondo-textura_vc font-sans">
    <!-- ══════════════════════════════════════════════════════
         SECCIÓN 1: HERO — Propuesta de valor principal
         ══════════════════════════════════════════════════════ -->
    <section
      class="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden"
      aria-labelledby="titulo-hero_vc">
      <!-- Fondo decorativo: círculos de brillo -->
      <div
        class="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true">
        <div
          class="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[var(--color-acento2_vc)] opacity-5 blur-3xl" />
        <div
          class="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[var(--color-cta_vc)] opacity-5 blur-3xl" />
        <div
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--color-acento1_vc)] opacity-5 blur-3xl" />
      </div>

      <div class="relative z-10 max-w-4xl mx-auto animar-entrada_vc">
        <!-- Etiqueta pre-título -->
        <span class="etiqueta_vc mb-6 inline-flex">
          📚 Literatura Académica de Vanguardia
        </span>

        <!-- Título dominante H1 -->
        <h1
          id="titulo-hero_vc"
          class="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-6 font-serif">
          El conocimiento que<br />
          <span class="texto-gradiente_vc">impulsa tu investigación</span>
        </h1>

        <!-- Subtítulo académico -->
        <p
          class="text-xl md:text-2xl text-[var(--color-texto-muted_vc)] max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Accede al catálogo más completo de libros académicos, revistas de
          investigación y textos de posgrado. Todo con respaldo científico
          verificado.
        </p>

        <!-- CTAs principales -->
        <div class="flex flex-wrap gap-4 justify-center">
          <button
            @click="irATienda_vc"
            class="boton-cta_vc text-base"
            aria-label="Explorar el catálogo de libros">
            Explorar Catálogo →
          </button>
          <button
            @click="irATienda_vc"
            class="boton-secundario_vc text-base"
            aria-label="Buscar literatura académica">
            🔍 Buscar Literatura
          </button>
        </div>

        <!-- Micro-estadísticas debajo de los CTAs -->
        <p class="mt-8 text-sm text-[var(--color-texto-muted_vc)]">
          Más de
          <span class="text-[var(--color-acento2_vc)] font-semibold"
            >50,000 investigadores</span
          >
          confían en E-Books para sus proyectos académicos.
        </p>
      </div>

      <!-- Flecha de scroll hacia abajo -->
      <div
        class="absolute bottom-8 left-1/2 -translate-x-1/2 pulsando_vc"
        aria-hidden="true">
        <svg
          class="w-6 h-6 text-[var(--color-acento2_vc)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>

    <div class="divisor-gradiente_vc mx-8" />

    <!-- ══════════════════════════════════════════════════════
         SECCIÓN 2: PUNTOS DE DOLOR + BENEFICIOS
         ══════════════════════════════════════════════════════ -->
    <section
      class="py-24 px-6 max-w-6xl mx-auto"
      aria-labelledby="titulo-beneficios_vc">
      <!-- Bloque de puntos de dolor -->
      <div class="max-w-3xl mx-auto text-center mb-16 animar-entrada_vc">
        <span class="etiqueta_vc mb-4 inline-flex">¿Te suena familiar?</span>
        <h2
          id="titulo-beneficios_vc"
          class="text-3xl md:text-4xl font-bold font-serif mb-6">
          Encontrar literatura validada<br />
          <span class="texto-gradiente_vc">toma horas que no tienes.</span>
        </h2>
        <p class="text-[var(--color-texto-muted_vc)] text-lg leading-relaxed">
          Bases de datos fragmentadas, paywalls agresivos, catálogos
          desactualizados. El tiempo que pierdes buscando es tiempo que robas a
          tu investigación.
          <strong class="text-[var(--color-acento2_vc)]">
            E-Books resuelve eso.</strong
          >
        </p>
      </div>

      <!-- Grid de beneficios -->
      <div class="grid-beneficios_vc">
        <article
          v-for="(beneficio_vc, indice_vc) in beneficios_vc"
          :key="indice_vc"
          class="tarjeta_vc p-6 flex flex-col gap-4"
          :style="{ animationDelay: `${indice_vc * 0.1}s` }">
          <div class="text-4xl">{{ beneficio_vc.icono_vc }}</div>
          <h3 class="text-lg font-bold text-[var(--color-texto-claro_vc)]">
            {{ beneficio_vc.titulo_vc }}
          </h3>
          <p class="text-[var(--color-texto-muted_vc)] text-sm leading-relaxed">
            {{ beneficio_vc.descripcion_vc }}
          </p>
        </article>
      </div>
    </section>

    <div class="divisor-gradiente_vc mx-8" />

    <!-- ══════════════════════════════════════════════════════
         SECCIÓN 3: ESTADÍSTICAS + MOCKUP VISUAL
         ══════════════════════════════════════════════════════ -->
    <section
      class="py-24 px-6 bg-[var(--color-secundario_vc)]"
      aria-label="Estadísticas de la plataforma">
      <div class="max-w-6xl mx-auto">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <!-- Columna de texto y estadísticas -->
          <div class="flex flex-col gap-8">
            <div>
              <span class="etiqueta_vc mb-4 inline-flex"
                >Por qué elegirnos</span
              >
              <h2 class="text-3xl md:text-4xl font-bold font-serif mb-4">
                Plataforma diseñada para<br />
                <span class="texto-gradiente_vc">el rigor académico</span>
              </h2>
              <p class="text-[var(--color-texto-muted_vc)] leading-relaxed">
                Construida por investigadores para investigadores. Cada decisión
                de diseño prioriza tu productividad y el acceso eficiente al
                conocimiento.
              </p>
            </div>

            <!-- Grid de estadísticas -->
            <div class="grid grid-cols-2 gap-4">
              <div
                v-for="(stat_vc, i_vc) in estadisticas_vc"
                :key="i_vc"
                class="p-4 rounded-lg border border-[var(--color-borde_vc)] bg-[rgba(11,19,43,0.5)]">
                <div class="text-3xl font-black text-[var(--color-cta_vc)]">
                  {{ stat_vc.valor_vc }}
                </div>
                <div class="text-xs text-[var(--color-texto-muted_vc)] mt-1">
                  {{ stat_vc.etiqueta_vc }}
                </div>
              </div>
            </div>

            <button @click="irATienda_vc" class="boton-cta_vc self-start">
              Comenzar ahora →
            </button>
          </div>

          <!-- Mockup visual de la plataforma -->
          <div class="relative">
            <div
              class="rounded-2xl overflow-hidden border border-[var(--color-borde_vc)] shadow-2xl bg-[var(--color-primario_vc)]">
              <!-- Barra simulada de navegador -->
              <div
                class="flex items-center gap-2 px-4 py-3 bg-[var(--color-secundario_vc)] border-b border-[var(--color-borde_vc)]">
                <div class="w-3 h-3 rounded-full bg-red-500 opacity-70"></div>
                <div
                  class="w-3 h-3 rounded-full bg-yellow-500 opacity-70"></div>
                <div class="w-3 h-3 rounded-full bg-green-500 opacity-70"></div>
                <div
                  class="flex-1 mx-4 h-6 rounded bg-[var(--color-acento1_vc)] flex items-center px-3">
                  <span class="text-[10px] text-[var(--color-texto-muted_vc)]"
                    >ebooks.academico.com/tienda</span
                  >
                </div>
              </div>
              <!-- Contenido simulado de la UI -->
              <div class="p-6 space-y-4">
                <div
                  class="h-8 rounded bg-[var(--color-acento1_vc)] opacity-50 w-3/4"></div>
                <div class="grid grid-cols-3 gap-3">
                  <div
                    v-for="n_vc in 6"
                    :key="n_vc"
                    class="rounded-lg overflow-hidden border border-[var(--color-borde_vc)]">
                    <div
                      class="h-20 bg-gradient-to-br from-[var(--color-acento1_vc)] to-[var(--color-secundario_vc)] opacity-60"></div>
                    <div class="p-2 space-y-1">
                      <div
                        class="h-2 rounded bg-[var(--color-acento1_vc)] opacity-60"></div>
                      <div
                        class="h-2 rounded bg-[var(--color-acento1_vc)] opacity-40 w-2/3"></div>
                      <div
                        class="h-3 rounded bg-[var(--color-cta_vc)] opacity-70 w-1/2 mt-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Efecto de brillo detrás del mockup -->
            <div
              class="absolute -inset-4 -z-10 rounded-3xl bg-[var(--color-acento2_vc)] opacity-5 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>

    <div class="divisor-gradiente_vc mx-8" />

    <!-- ══════════════════════════════════════════════════════
         SECCIÓN 4: TESTIMONIOS DINÁMICOS (consumo API)
         ══════════════════════════════════════════════════════ -->
    <section
      class="py-24 px-6 max-w-4xl mx-auto"
      aria-labelledby="titulo-testimonios_vc">
      <div class="text-center mb-12">
        <span class="etiqueta_vc mb-4 inline-flex"
          >Lo que dicen los académicos</span
        >
        <h2
          id="titulo-testimonios_vc"
          class="text-3xl md:text-4xl font-bold font-serif">
          Respaldados por la comunidad<br />
          <span class="texto-gradiente_vc">científica global</span>
        </h2>
      </div>

      <!-- Estado de carga de testimonios -->
      <div v-if="cargandoTestimonios_vc" class="flex justify-center py-12">
        <div
          class="w-8 h-8 border-2 border-[var(--color-acento2_vc)] border-t-transparent rounded-full girando_vc"></div>
      </div>

      <!-- Carrusel de testimonios -->
      <div v-else class="relative">
        <div
          class="tarjeta_vc p-8 md:p-12 text-center animar-fade_vc"
          :key="indiceTestimonio_vc">
          <!-- Estrellas de calificación -->
          <div
            class="flex justify-center gap-1 mb-6"
            aria-label="Calificación 5 de 5 estrellas">
            <span
              v-for="n_vc in 5"
              :key="n_vc"
              class="text-xl"
              :class="
                n_vc <= testimonioActual_vc.calificacion_vc
                  ? 'text-yellow-400'
                  : 'text-gray-600'
              ">
              ★
            </span>
          </div>

          <!-- Comillas decorativas -->
          <div
            class="text-6xl text-[var(--color-acento2_vc)] opacity-30 font-serif leading-none mb-2"
            aria-hidden="true">
            "
          </div>

          <!-- Texto del testimonio -->
          <p
            class="text-lg md:text-xl text-[var(--color-texto-claro_vc)] leading-relaxed mb-8 italic font-light">
            {{ testimonioActual_vc.texto_vc }}
          </p>

          <!-- Autor (datos de la API + rol local) -->
          <div class="flex flex-col items-center gap-1">
            <div
              class="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-acento2_vc)] to-[var(--color-cta_vc)] flex items-center justify-center text-[var(--color-primario_vc)] font-black text-lg">
              {{
                testimonioActual_vc.nombre_vc?.charAt(4)?.toUpperCase() || "A"
              }}
            </div>
            <p class="font-bold text-[var(--color-texto-claro_vc)]">
              {{ testimonioActual_vc.nombre_vc }}
            </p>
            <p class="text-sm text-[var(--color-texto-muted_vc)]">
              {{ testimonioActual_vc.rol_vc }}
            </p>
          </div>
        </div>

        <!-- Controles del carrusel -->
        <div class="flex items-center justify-center gap-6 mt-8">
          <button
            @click="anteriorTestimonio_vc"
            class="boton-secundario_vc py-2 px-4 text-lg"
            aria-label="Testimonio anterior">
            ‹
          </button>

          <!-- Indicadores de posición -->
          <div
            class="flex gap-2"
            role="tablist"
            aria-label="Seleccionar testimonio">
            <button
              v-for="(_, idx_vc) in opiniones_vc"
              :key="idx_vc"
              @click="irATestimonio_vc(idx_vc)"
              class="transition-all duration-300 rounded-full"
              :class="
                idx_vc === indiceTestimonio_vc
                  ? 'w-6 h-2 bg-[var(--color-cta_vc)]'
                  : 'w-2 h-2 bg-[var(--color-acento1_vc)]'
              "
              :aria-label="`Ir al testimonio ${idx_vc + 1}`"
              :aria-selected="idx_vc === indiceTestimonio_vc"
              role="tab" />
          </div>

          <button
            @click="siguienteTestimonio_vc"
            class="boton-secundario_vc py-2 px-4 text-lg"
            aria-label="Testimonio siguiente">
            ›
          </button>
        </div>
      </div>
    </section>

    <div class="divisor-gradiente_vc mx-8" />

    <!-- ══════════════════════════════════════════════════════
         SECCIÓN 5: FAQ CON HEADLESS UI DISCLOSURE
         ══════════════════════════════════════════════════════ -->
    <section
      class="py-24 px-6 max-w-3xl mx-auto"
      aria-labelledby="titulo-faq_vc">
      <div class="text-center mb-12">
        <span class="etiqueta_vc mb-4 inline-flex">Preguntas frecuentes</span>
        <h2
          id="titulo-faq_vc"
          class="text-3xl md:text-4xl font-bold font-serif">
          Todo lo que necesitas<br />
          <span class="texto-gradiente_vc">saber antes de empezar</span>
        </h2>
      </div>

      <!-- Lista de acordeones FAQ con Headless UI Disclosure -->
      <div class="flex flex-col gap-3">
        <Disclosure
          v-for="(faq_vc, indice_vc) in preguntasFrecuentes_vc"
          :key="indice_vc"
          v-slot="{ open: estaAbierto_vc }"
          as="div"
          class="tarjeta_vc overflow-hidden">
          <!-- Botón del acordeón -->
          <DisclosureButton
            class="w-full flex items-center justify-between p-5 text-left transition-colors"
            :class="estaAbierto_vc ? 'bg-[rgba(91,192,190,0.08)]' : ''"
            :aria-expanded="estaAbierto_vc">
            <span class="font-semibold text-[var(--color-texto-claro_vc)] pr-4">
              {{ faq_vc.pregunta_vc }}
            </span>
            <span
              class="text-[var(--color-acento2_vc)] transition-transform duration-300 shrink-0 text-xl"
              :class="estaAbierto_vc ? 'rotate-45' : ''"
              aria-hidden="true">
              +
            </span>
          </DisclosureButton>

          <!-- Panel de respuesta con transición -->
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 max-h-96"
            leave-to-class="opacity-0 max-h-0">
            <DisclosurePanel
              class="px-5 pb-5 text-[var(--color-texto-muted_vc)] leading-relaxed border-t border-[var(--color-borde_vc)] pt-4">
              {{ faq_vc.respuesta_vc }}
            </DisclosurePanel>
          </transition>
        </Disclosure>
      </div>
    </section>

    <div class="divisor-gradiente_vc mx-8" />

    <!-- ══════════════════════════════════════════════════════
         SECCIÓN 6: CTA FINAL DE CONVERSIÓN
         ══════════════════════════════════════════════════════ -->
    <section
      class="py-24 px-6 text-center bg-gradient-to-b from-[var(--color-secundario_vc)] to-[var(--color-primario_vc)]"
      aria-labelledby="cta-final_vc">
      <div class="max-w-2xl mx-auto">
        <h2
          id="cta-final_vc"
          class="text-4xl md:text-5xl font-bold font-serif mb-6">
          Tu próxima<br />
          <span class="texto-gradiente_vc">publicación empieza aquí</span>
        </h2>
        <p class="text-[var(--color-texto-muted_vc)] text-lg mb-10">
          Únete a más de 50,000 investigadores que ya usan E-Books como su
          fuente principal de literatura académica.
        </p>
        <button
          @click="irATienda_vc"
          class="boton-cta_vc text-lg"
          aria-label="Ir a la tienda de libros">
          🚀 Explorar el Catálogo
        </button>
        <p class="text-xs text-[var(--color-texto-muted_vc)] mt-4">
          Sin suscripción obligatoria. Paga solo lo que necesitas.
        </p>
      </div>
    </section>

    <!-- ══════════════════════════════════════════════════════
         FOOTER
         ══════════════════════════════════════════════════════ -->
    <footer
      class="bg-[var(--color-primario_vc)] border-t border-[var(--color-borde_vc)] py-12 px-6"
      role="contentinfo">
      <div class="max-w-6xl mx-auto">
        <div class="grid md:grid-cols-4 gap-8 mb-8">
          <!-- Columna de marca -->
          <div class="md:col-span-2">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl">📚</span>
              <span
                class="text-xl font-bold font-serif text-[var(--color-cta_vc)]"
                >E-Books</span
              >
            </div>
            <p
              class="text-sm text-[var(--color-texto-muted_vc)] leading-relaxed max-w-sm">
              La plataforma líder en literatura académica digital. Acceso
              inmediato a libros, revistas y textos de posgrado verificados.
            </p>
          </div>

          <!-- Columna de plataforma -->
          <div>
            <h3
              class="text-xs font-bold text-[var(--color-acento2_vc)] uppercase tracking-wider mb-4">
              Plataforma
            </h3>
            <ul class="space-y-2 text-sm text-[var(--color-texto-muted_vc)]">
              <li>
                <button
                  @click="irATienda_vc"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors">
                  Catálogo
                </button>
              </li>
              <li>
                <a
                  href="#"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >Novedades</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >Por disciplina</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >Revistas indexadas</a
                >
              </li>
            </ul>
          </div>

          <!-- Columna legal y contacto -->
          <div>
            <h3
              class="text-xs font-bold text-[var(--color-acento2_vc)] uppercase tracking-wider mb-4">
              Legal & Contacto
            </h3>
            <ul class="space-y-2 text-sm text-[var(--color-texto-muted_vc)]">
              <li>
                <a
                  href="#"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >Términos de uso</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >Política de privacidad</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >Licencias institucionales</a
                >
              </li>
              <li>
                <a
                  href="mailto:soporte@ebooks.com"
                  class="hover:text-[var(--color-texto-claro_vc)] transition-colors"
                  >soporte@ebooks.com</a
                >
              </li>
            </ul>
          </div>
        </div>

        <!-- Copyright -->
        <div class="divisor-gradiente_vc mb-6" />
        <div
          class="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-texto-muted_vc)]">
          <p>
            © 2025 E-Books Academic Platform. Todos los derechos reservados.
          </p>
          <p>Construido con Vue 3 · Tailwind CSS v4 · Google Books API</p>
        </div>
      </div>
    </footer>
  </main>
</template>
