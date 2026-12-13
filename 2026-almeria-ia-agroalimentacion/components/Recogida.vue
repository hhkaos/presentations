<script setup>
defineProps({ step: Number })
const pedidos = [[60,186],[82,229],[52,267],[113,285],[105,178],[103,340],[65,313],[83,138],[214,183],[243,250],[205,307],[271,324],[419,160],[481,216],[381,235],[477,310],[404,335],[517,273],[352,296],[451,373]]
</script>

<template>
  <svg class="map" viewBox="0 0 570 552" role="img" aria-label="Dos locales, A y B, y veinte pedidos">
    <defs>
      <pattern id="barrio" width="93" height="75" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
        <rect width="93" height="75" fill="#faf7e9"/>
        <path fill="#dedbcb" d="M4 4H89V71H4Z"/>
        <path fill="#cdcbbd" d="M9 10h26v27H9zM40 10h44v12H40zM9 43h38v22H9zM58 33h26v32H58z"/>
      </pattern>
    </defs>
    <rect width="570" height="552" fill="url(#barrio)"/>
    <path fill="#acd1c8" d="M0 400Q180 468 311 441T570 382V560H0Z"/>
    <path fill="none" stroke="#fffcef" stroke-width="15" d="M0 400Q180 468 311 441T570 382M0 90H570M315 0L353 436"/>
    <path fill="#b5ca98" d="M344 101H570V126L355 172ZM0 354L88 337L101 419L0 392Z"/>
    <text x="390" y="506" style="font-size:16px" letter-spacing="5" fill="#34655c">MAR</text>
    <g :opacity="step>=1?1:0" style="transition:opacity .4s">
      <path d="M138 0V450" stroke="#2579a0" stroke-width="26"/>
      <path d="M110 90H166" stroke="#103f33" stroke-width="24"/>
      <path d="M108 90H168" stroke="#fffcef" stroke-width="15"/>
      <text x="173" y="67" font-weight="700" style="font-size:19px" fill="#134335">Puente</text>
    </g>
    <circle v-for="[x,y] in pedidos" :key="x" :cx="x" :cy="y" r="9" fill="#e34423" stroke="white" stroke-width="2"/>
    <g v-for="([x,name]) in [[190,'A'],[430,'B']]" :key="name" :transform="`translate(${x} 250)`">
      <circle r="31" fill="#103f33" stroke="white" stroke-width="3"/>
      <text y="10" text-anchor="middle" fill="white" style="font-size:30px" font-weight="700">{{ name }}</text>
    </g>
  </svg>
</template>
