<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

// Franja de progreso por bloques: aparece desde «Bloque 1» y desaparece en el cierre.
// Los bloques se localizan por el título de su diapositiva separadora; el ancho de
// cada columna es proporcional a su número de diapositivas.
const { slides, currentSlideNo } = useNav()

const BLOQUES = [
  { prefijo: 'Bloque 1', nombre: 'Capacidades' },
  { prefijo: 'Bloque 2', nombre: 'Datos' },
  { prefijo: 'Bloque 3', nombre: 'GeoAI' },
  { prefijo: 'Bloque 4', nombre: 'Criterio' },
]
const FIN = 'Lo que nos llevamos' // primera diapositiva sin franja

const tramos = computed(() => {
  const titulos = slides.value.map(r => String(r.meta?.slide?.title ?? ''))
  const inicio = BLOQUES.map(b => titulos.findIndex(t => t.startsWith(b.prefijo)) + 1)
  const fin = titulos.findIndex(t => t.startsWith(FIN)) + 1 || titulos.length + 1
  if (inicio.some(n => n === 0)) return []
  return BLOQUES.map((b, i) => ({ ...b, desde: inicio[i], hasta: (inicio[i + 1] ?? fin) - 1 }))
})

const visible = computed(() => {
  const t = tramos.value
  return t.length > 0 && currentSlideNo.value >= t[0].desde && currentSlideNo.value <= t[t.length - 1].hasta
})
</script>

<template>
  <nav v-if="visible" class="franja-bloques" aria-label="Bloques de la charla">
    <div
      v-for="t in tramos"
      :key="t.nombre"
      :style="{ flexGrow: t.hasta - t.desde + 1 }"
      :class="{
        visto: currentSlideNo > t.hasta,
        actual: currentSlideNo >= t.desde && currentSlideNo <= t.hasta,
      }"
    >{{ t.nombre }}</div>
  </nav>
</template>

<style scoped>
.franja-bloques {
  position: absolute; top: 0; left: 0; right: 0; z-index: 20;
  display: flex; gap: 2px; height: 18px;
  pointer-events: none;
}
.franja-bloques > div {
  flex-basis: 0;
  background: #d6e6f7; color: #4a6a8c;
  font: 600 10px/18px system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase;
  text-align: center; white-space: nowrap; overflow: hidden;
  transition: background .4s, color .4s;
}
.franja-bloques > div.visto { background: #0066c5; color: rgba(255,255,255,.75) }
.franja-bloques > div.actual { background: #003e7a; color: #fff }
</style>
