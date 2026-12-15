<script setup lang="ts">
import { computed } from 'vue'

// actuar ilumina brazos y piernas
// on: partes activas separadas por espacios: percibir (o ver / oir) pensar comunicar (o hablar) actuar
const props = defineProps<{ on?: string }>()
const activo = computed(() => new Set((props.on || '').split(/\s+/).filter(Boolean)))
const es = (...p: string[]) => p.some(x => activo.value.has(x))
</script>

<template>
  <svg class="cuerpo-svg" viewBox="0 0 220 400" role="img" aria-label="Silueta humana con la capacidad activa resaltada">
    <g :class="['figura', { piel: es('percibir', 'sentir') }]">
      <!-- brazos: contorno + relleno -->
      <g :class="['brazos', { on: es('actuar') }]">
        <path class="contorno" d="M72 128 L44 206 L38 268 M148 128 L176 206 L182 268" />
        <path class="relleno" d="M72 128 L44 206 L38 268 M148 128 L176 206 L182 268" />
      </g>
      <!-- piernas -->
      <g :class="['piernas', { on: es('actuar') }]">
        <path class="contorno" d="M92 236 L88 372 M128 236 L132 372" />
        <path class="relleno" d="M92 236 L88 372 M128 236 L132 372" />
      </g>
      <!-- tronco y cuello -->
      <rect class="parte" x="98" y="100" width="24" height="22" rx="6" />
      <path class="parte" d="M70 120 Q110 108 150 120 L144 232 Q110 246 76 232 Z" />
      <!-- orejas (detrás de la cabeza) -->
      <g :class="['oidos', { on: es('percibir', 'oir') }]">
        <ellipse cx="64" cy="66" rx="10" ry="15" />
        <ellipse cx="156" cy="66" rx="10" ry="15" />
      </g>
      <!-- cabeza -->
      <circle class="parte" cx="110" cy="60" r="46" />
    </g>

    <!-- cerebro -->
    <g :class="['cerebro', { on: es('pensar') }]">
      <path d="M80 44 Q78 26 96 24 Q104 14 116 20 Q132 14 140 30 Q148 40 140 50 Q132 58 110 56 Q88 58 80 44 Z" />
      <path class="surco" d="M110 22 L110 54 M94 32 Q100 38 94 46 M126 30 Q120 38 128 46" />
    </g>
    <!-- ondas de sonido hacia la oreja izquierda -->
    <path :class="['sonido', { on: es('percibir', 'oir') }]" d="M44 54 Q36 66 44 78 M34 46 Q22 66 34 86" />
    <!-- ojos -->
    <g :class="['ojos', { on: es('percibir', 'ver') }]">
      <circle cx="94" cy="70" r="6" />
      <circle cx="126" cy="70" r="6" />
      <path class="rayo" d="M134 70 L170 60 M134 70 L172 74 M134 70 L168 86" />
    </g>
    <!-- boca -->
    <g :class="['boca', { on: es('comunicar', 'hablar') }]">
      <path d="M96 88 Q110 100 124 88" />
      <path class="onda" d="M150 92 Q158 98 150 104 M160 86 Q172 98 160 110" />
    </g>
  </svg>
</template>

<style scoped>
.cuerpo-svg { width: 100%; height: 100%; overflow: visible; }
.figura .parte { fill: #e3eaf3; stroke: #a9b9cb; stroke-width: 3; transition: all .4s; }
.figura .contorno { fill: none; stroke: #a9b9cb; stroke-width: 27; stroke-linecap: round; stroke-linejoin: round; transition: all .4s; }
.figura .relleno { fill: none; stroke: #e3eaf3; stroke-width: 21; stroke-linecap: round; stroke-linejoin: round; transition: all .4s; }
.brazos.on .contorno, .piernas.on .contorno { stroke: #004f99; }
.brazos.on .relleno, .piernas.on .relleno { stroke: #0066c5; }
.figura.piel .parte { stroke: #0066c5; stroke-width: 5; }
.figura.piel .contorno { stroke: #0066c5; stroke-width: 29; }
.figura.piel { filter: drop-shadow(0 0 8px rgba(0, 102, 197, .55)); }
.oidos ellipse { fill: #e3eaf3; stroke: #a9b9cb; stroke-width: 3; transition: all .4s; }
.oidos.on ellipse { fill: #0066c5; stroke: #004f99; }
.sonido { fill: none; stroke: #0066c5; stroke-width: 3; stroke-linecap: round; opacity: 0; transition: opacity .4s; }
.sonido.on { opacity: 1; }
.cerebro { opacity: 0; transition: opacity .4s; }
.cerebro.on { opacity: 1; }
.cerebro path { fill: #cfd9e5; stroke: #a9b9cb; stroke-width: 2.5; transition: all .4s; }
.cerebro .surco { fill: none; }
.cerebro.on path { fill: #0066c5; stroke: #004f99; }
.cerebro.on .surco { stroke: #9cc7f0; }
.ojos circle { fill: #8a9bb0; transition: all .4s; }
.ojos.on circle { fill: #0066c5; }
.ojos .rayo { fill: none; stroke: #0066c5; stroke-width: 2.5; stroke-dasharray: 4 4; opacity: 0; transition: opacity .4s; }
.ojos.on .rayo { opacity: 1; }
.boca path { fill: none; stroke: #8a9bb0; stroke-width: 4; stroke-linecap: round; transition: all .4s; }
.boca.on path { stroke: #0066c5; }
.boca .onda { opacity: 0; stroke-width: 3; }
.boca.on .onda { opacity: 1; }
</style>
