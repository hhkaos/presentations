<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useNav } from '@slidev/client'

const props = defineProps({ step: Number })
const frame = ref()

const { next, prev } = useNav()
function send() {
  frame.value?.contentWindow?.postMessage({ roads: props.step > 0 }, location.origin)
}
watch(() => props.step, send)
function receive(event) {
  if (event.origin !== location.origin || event.source !== frame.value?.contentWindow) return
  if (event.data === 'next') next()
  if (event.data === 'prev') prev()
}
onMounted(() => window.addEventListener('message', receive))
onBeforeUnmount(() => window.removeEventListener('message', receive))
</script>

<template>
  <section class="atlas" @click.stop>
    <iframe ref="frame" src="/mapa.html" title="Mapa interactivo del Poniente almeriense" @load="send()" />
  </section>
</template>

<style scoped>
iframe {width:100%;height:100%;border:0}
</style>
