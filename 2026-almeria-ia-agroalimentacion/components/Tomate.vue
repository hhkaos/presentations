<script setup>
const scale = i => 1 - (i - 1) * 0.035
</script>
<template>
  <svg viewBox="0 0 460 460" aria-hidden="true">
    <g transform="rotate(-14 230 230)">
      <path v-for="i in 28" :key="i"
        :transform="`translate(230 265) scale(${scale(i)}) translate(-230 -265)`"
        d="M225 74C327 26 447 102 448 224C449 348 357 440 223 431C108 442 9 348 13 223C17 111 120 31 225 74Z"
        :fill="i===1?'#ee492d':'none'" stroke="#ffad76" :stroke-width="(i%5===0?2.4:1.1)/(scale(i))"/>
      <path fill="#123f34" d="M222 96Q199 46 236 4L253 14Q215 51 236 95Q289 52 365 86Q289 78 259 111Q329 118 360 176Q292 131 242 136Q217 199 160 219Q204 166 202 130Q129 159 75 134Q138 135 190 104Q155 68 122 67Q176 54 222 96Z"/>
    </g>
  </svg>
</template>
