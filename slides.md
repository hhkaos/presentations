---
theme: default
title: IA aplicada a la agroalimentación
author: Raúl Jiménez Ortega
layout: default
colorSchema: light
transition: fade
fonts:
  provider: none
---

<section class="folio cover portada-video">
  <video class="fondo" src="/capturas/el-ejido-2014-2026.mp4" autoplay loop muted playsinline></video>
  <h1>IA aplicada a la<br>agroalimentación</h1>
  <footer>Raúl Jiménez Ortega</footer>
  <small>El Ejido, 2014 → 2026 · World Imagery Wayback © Esri</small>
</section>

<!--
30 s · No te presentes todavía. Deja la portada en silencio un par de segundos.

«¿Reconocéis la zona?». Espera a que alguien diga El Ejido o el Poniente. El vídeo va de 2014 a 2026: fijaos en cómo cambia. «Exacto. Luego volveremos aquí. Antes quiero saber quién hay en la sala».

Se vuelve aquí dos veces: en el bloque de datos («la imagen de la portada es un dato público y gratuito») y en el cierre, que usa el último fotograma, el de 2026.

Ten el dado de gomaespuma a la vista, encima del atril.
-->

---
title: ¿Quién ha usado IA esta semana?
clicks: 1
---

<section class="folio prompt">
  <h1>¿Quién ha usado un asistente<br>de IA esta semana?</h1>
  <div>A mano alzada 🙋</div>
</section>

<!--
30 s · Levanta tú también la mano para dar ejemplo. Menciona ChatGPT, Gemini, Copilot y Claude como ejemplos, sin recomendar ninguno.

[click] Baja la mano y pide que la mantengan solo quienes lo usaron para trabajar o para estudiar. Comenta lo que ves sin juzgar: «Bastantes» o «Pocos todavía, y es normal».

Opcional, si hay buen ambiente: «¿Y a quién le da un poco de vergüenza reconocer que lo usa en el trabajo?». La pregunta es del debate «Parcela» de Interalmería TV (septiembre de 2026). Suele provocar risas y abre la conversación sobre la confianza.

Esto te sirve para ajustar el nivel. Si casi nadie lo usa, en la demo pasa más despacio por los conceptos básicos.
-->

---
title: ¿Por qué formarse en IA?
---

<section class="folio prompt">
  <h1>¿Por qué creéis que<br>hay que formarse en<br>inteligencia artificial?</h1>
  <i class="dado i-ph-dice-five" aria-hidden="true"></i>
</section>

<!--
2 min · 🎲 MOMENTO DADO. Deja cinco segundos de silencio. Si nadie habla, lanza el dado a alguien de las primeras filas. Después pide que lo pase a otra persona de una fila distinta. Recoge dos o tres respuestas como máximo.

Todas las respuestas valen. Agradece cada una y usa «sí, y…» en lugar de «sí, pero…». Intenta escuchar a alguien que trabaje en una empresa y a alguien que esté estudiando.

Respuestas que suelen salir: para no quedarse atrás, porque lo piden en las empresas, por curiosidad, por miedo a que sustituya puestos o para ahorrar tiempo. Repite la idea clave de cada respuesta en voz alta para que se oiga en toda la sala.

Transición: «Todas son buenas razones. Yo añadiría una más, y os la enseño con lo que leemos cada día».
-->

---
title: Mucho ruido
clicks: 7
---

<section class="folio ruido" :class="{sellado: $clicks >= 6, centro: $clicks >= 7}">
  <div>Lo que leemos sobre IA · Titulares reales</div>
  <p v-click="5" class="pregunta">¿Cuál es grano y cuál es paja?</p>
  <nav class="espectro">
    <span class="c1" :class="{on: $clicks >= 1}">Pánico</span>
    <span class="c2" :class="{on: $clicks >= 2}">Miedo</span>
    <span class="c0" :class="{on: $clicks >= 7}">Curiosidad informada</span>
    <span class="c3" :class="{on: $clicks >= 3}">Presión</span>
    <span class="c4" :class="{on: $clicks >= 4}">Euforia</span>
    <i class="barra"></i>
  </nav>
  <ul>
    <li v-click="1" class="c1" data-sello="Opinión de experto">El «padrino» de la IA deja Google y avisa de los peligros de esta tecnología<em>Geoffrey Hinton, pionero de la IA · Nobel de Física en 2024</em><small>Público · 2 may 2023</small></li>
    <li v-click="1" class="c1" data-sello="Estimación discutida">La inteligencia artificial consume mucha agua: sólo diez consultas a ChatGPT pueden bastar para gastar hasta un litro<small>Genbeta · 11 sep 2023</small></li>
    <li v-click="2" class="c2" data-sello="Extrapolación">La Inteligencia Artificial destruirá uno de cada cuatro empleos actuales en España<small>Vozpópuli · 6 abr 2023</small></li>
    <li v-click="2" class="c2" data-sello="Estudio de parte">Ocho de cada diez empleados comparten secretos de sus empresas en promps de ChatGPT<small>Escudo Digital · 12 oct 2025</small></li>
    <li v-click="3" class="c3" data-sello="Declaración oficial">Óscar López: «Más de la mitad de la industria agroalimentaria española aplica la IA para optimizar sus cosechas»<small>La Moncloa, nota de prensa · 1 jul 2026</small></li>
    <li v-click="3" class="c3" data-sello="Máximo legal">Multas de hasta 35 millones por incumplir la Ley de IA: lo que deben revisar ya las pymes españolas<small>WWWhat's New · 9 feb 2026</small></li>
    <li v-click="4" class="c4" data-sello="Predicción">Adiós definitivo al trabajo: Elon Musk vaticina que la IA eliminará la obligación del empleo en apenas 20 años<small>Vandal · El Español · 1 dic 2025</small></li>
    <li v-click="4" class="c4" data-sello="Hecho" data-tipo="hecho">Swanlaab, Axon y el CDTI invierten 2,5 millones en Grodi para robotizar los invernaderos<small>El Español · Invertia · 25 feb 2026</small></li>
    <div class="banda" v-click="7"></div>
  </ul>
  <aside class="criterio-card" v-click="7"><strong>Criterio</strong><span>¿Quién lo dice?</span><span>¿En qué se basa?</span><span>¿Qué gana?</span></aside>
</section>

<!--
2 min 30 s · Titulares reales, literales y fechados. Fuentes en fuentes-cadena.md. Recorremos las emociones de izquierda a derecha, del pánico a la euforia. Lee solo la emoción de cada columna, no cada titular.

[click] Pánico. Geoffrey Hinton es uno de los pioneros de las redes neuronales y en 2024 recibió el Nobel de Física. En 2023 dejó Google para poder hablar de los riesgos. Al lado, la IA se bebe nuestra agua. En Almería esa palabra pesa.

[click] Miedo. Uno de cada cuatro empleos en España, y ocho de cada diez empleados que pasan secretos de su empresa a ChatGPT. ¿Cuántos de vosotros habéis pegado alguna vez un correo de un cliente en un chat?

[click] Presión. Más de la mitad de la industria agroalimentaria ya usa IA y llegan multas de hasta 35 millones «que deben revisar ya las pymes». Adáptate o quédate atrás.

[click] Euforia. No tendremos que trabajar y llega dinero para robotizar invernaderos aquí al lado.

[click] 🎲 «¿Cuál os creéis? ¿Cuál es grano y cuál es paja?». Mano alzada con dos titulares, por ejemplo el del agua y el de Grodi.

[click] Aparecen los sellos. Todos son titulares reales; lo que cambia es qué hay detrás:
· Hecho: Grodi. Es el único hecho puro del muro.
· Opinión de experto: Hinton. Merece escucharse, pero es una opinión.
· Estimación discutida: el dato del agua sale de un estudio de 2023 sobre GPT-3. Otras estimaciones dan cifras muy distintas según el centro de datos y el método.
· Extrapolación: el informe de Goldman Sachs no daba el dato de España. Lo calculó el periódico.
· Estudio de parte: lo firma una empresa que vende seguridad. Además, el estudio dice 77 % y el titular, «ocho de cada diez».
· Declaración oficial: ¿cómo se ha medido?
· Máximo legal: es el tope para las infracciones más graves, no lo que le pasa a una pyme.
· Predicción: nadie sabe qué pasará dentro de 20 años.

[click] ¿Dónde queremos estar? En medio, pero no por tibieza: con curiosidad informada. Ni pánico ni euforia: criterio. El grano y la paja no se distinguen por verdadero o falso, sino por saber qué tipo de afirmación tienes delante. ¿Quién lo dice? ¿En qué se basa? ¿Qué gana?
-->

---
title: La IA también te la puede colar
clicks: 1
---

<section class="folio prompt">
  <div>Y no solo los titulares</div>
  <h1>¿Habéis pillado a ChatGPT<br>equivocándose sobre algo<br>que domináis?</h1>
  <p v-click="1">Si no sabes del tema... todo suena bien.</p>
</section>

<!--
45 s · Mano alzada. Deja unos segundos. Si alguien levanta la mano, pregúntale brevemente qué error era. Casi siempre los detectamos cuando sabemos del tema.

[click] El ruido no solo viene de los titulares. Si le preguntas a una IA sobre algo que no dominas, la respuesta suena convincente aunque esté mal. A mucha gente ya se la están colando sin que se dé cuenta.
-->

---
title: Mi consejo
clicks: 2
---

<section class="folio prompt ecuacion">
  <div>Mi consejo</div>
  <h1>Para que no nos la cuelen:</h1>
  <ol class="acciones">
    <li v-click="1"><i class="i-ph-book-open-text" aria-hidden="true"></i><strong>Formación</strong><span>Lo básico de la IA,<br>no solo de la generativa:<br>posibilidades, límites y riesgos</span></li>
    <li v-click="2"><i class="i-ph-handshake" aria-hidden="true"></i><strong>Rodearse de profesionales</strong><span>Con experiencia en IA<br>y en cualquier otra área</span></li>
  </ol>
</section>

<!--
1 min · Vale para los titulares y vale para la IA. Y responde a la pregunta del principio: ¿por qué formarse? Para que no te la cuelen.

[click] Formarse no es convertirse en experto. Es entender lo básico: qué es la IA generativa, qué otros tipos de IA existen, qué pueden hacer y, sobre todo, qué no pueden hacer, y qué riesgos tienen. Igual que en el colegio aprendimos matemáticas para que no nos engañen con las cuentas, ahora necesitamos unos conceptos básicos de IA para tener un criterio mínimo. Como ya no estamos en el colegio, nos toca aprender por nuestra cuenta. Eso es lo que vamos a hacer hoy.

(Opcional, pendiente de verificar: el Reglamento europeo de IA ya exige a las empresas que usan IA que su personal tenga un nivel suficiente de alfabetización en IA, según su artículo 4, aplicable desde febrero de 2025).

[click] Y rodearse de profesionales de confianza, con formación y experiencia, ya sea en IA o en cualquier otra área: agronomía, derecho, finanzas, seguridad alimentaria. Personas cuyo criterio respetamos, que nos ayudan a separar el grano de la paja y que nos dicen también lo que no queremos oír. Nadie puede verificarlo todo solo. Democratizar el acceso a la tecnología no es democratizar la experiencia.

Anuncia el cierre: «Al final de la charla volveré a esta idea».
-->

---
title: Sobre mí
clicks: 6
---

<section class="folio sobremi">
  <figure class="foto" role="img" aria-label="Raúl Jiménez dando una charla"></figure>
  <div class="texto">
    <div>Mi experiencia <small style="font-size:0.9rem; color:#aaa;margin-left:.5rem;">| Últimos 12 años</small></div>
    <h1>Tech, datos, mapas e IA</h1>
    <ol class="ruta" v-click="1">
      <li>Informático</li><li>Autónomo</li><li>Startups</li><li>Pymes</li><li>Esri</li>
    </ol>
    <p class="nota" v-click="2">Sobre Esri: producimos software que usan cientos de miles de organizaciones para almacenar, procesar, analizar y visualizar datos geolocalizados<br>5.500 empleados · Más de 100 países</p>
    <article v-click="3"><strong>IA generativa</strong><span>Uso intensivo desde 2023 · formo a compañeros en Esri · charlas en España y fuera</span></article>
    <article v-click="4"><strong>Agritech y datos</strong><span>Como responsable de innovación en Esri España, colaboré con empresas del sector como Hispatec, oSIGris o ASAJA · 3 años profesor del máster de Big Data de la EOI (Madrid)</span></article>
    <article v-click="5"><strong>Vuestro terreno</strong><span>El sector agroalimentario. No soy especialista en agro: en eso me dais mil vueltas.</span></article>
    <footer v-click="6">rauljimenez.info</footer>
  </div>
</section>

<!--
1 min · Vivo aquí, en Almería, aunque trabajo en remoto para Estados Unidos.

[click] He tocado todos los palos: soy ingeniero informático, he trabajado como autónomo, en startups y dirigiendo equipos en pymes, así que conozco vuestra realidad desde dentro. Hoy trabajo en Esri. También hice un MBA, porque me interesa la tecnología cuando resuelve problemas de negocio.

[click] Esri hace software para trabajar con datos geográficos. Gancho: «¿Os acordáis del mapa del COVID de la Universidad Johns Hopkins, el que veíamos todos en 2020? Se hizo con nuestro software». Usaré herramientas de Esri porque las conozco bien, pero también datos públicos y herramientas de otras empresas. Esto no es una presentación comercial.

[click] En IA no tengo formación reglada. Llevo usando la IA generativa desde 2023, y de forma intensiva desde hace algo más de un año. Hoy formo a compañeros en Esri sobre cómo usarla y doy charlas sobre el tema en California y Frankfurt. Justo lo que os decía antes: me he tenido que formar por mi cuenta.

[click] Fui responsable de innovación en Esri España. Entre otras cosas gestionaba el programa de startups, y desde ese puesto tuve relación con empresas del sector que usaban datos para la agricultura de precisión, como Hispatec, aquí en Almería, oSIGris o ASAJA.

Y durante tres años fui profesor del máster de Big Data de la EOI, la escuela de negocios, en Madrid. Me invitó quien era entonces su director, Alberto Oikawa, que hoy es el CTO del grupo Hispatec. El mundo es un pañuelo, y el de los datos en el agro, más.

[click] Pero no soy agrónomo. Vosotros conocéis el sector mucho mejor que yo. Me encantaría que esta charla sirviera para combinar lo que sabemos cada uno. Voy a centrarme en lo que conozco bien y que importa mucho en un sector tan ligado al territorio: los datos y, sobre todo, los datos geográficos.

[click] Si queréis saber más de mí, aquí está mi web.

Fuentes Esri · ficha oficial («hundreds of thousands of organizations», 5.500 empleados): https://www.esri.com/en-us/about/media-relations/fact-sheet · más de 100 países (nota de prensa de 2022): https://esri.com/about/newsroom/?p=487942 · mapa de Johns Hopkins hecho con ArcGIS: https://coronavirus.jhu.edu/map-faq y https://www.esri.com/about/newsroom/arcuser/johns-hopkins-covid-19-dashboard
-->

---
title: Qué vamos a ver
---

<section class="folio pilares">
  <div>Qué vamos a ver</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?<br>¿Y tú con ella?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>GeoAI</strong><span>IA aplicada a mapas y datos geográficos</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
30 s · Cuatro pasos. Primero, las capacidades: qué sabe hacer la IA, con casos de aquí, y qué podéis hacer vosotros mañana con un asistente. Después, los datos: los vuestros y los públicos. Luego, GeoAI: lo último en IA con mapas, y un mapa con datos abiertos de Almería para que juguéis. Por último, el criterio: cómo experimentar sin riesgos innecesarios.

Esta imagen volverá a aparecer para que sepamos en qué punto estamos.
-->

---
title: Bloque 1 · Capacidades
---

<section class="folio pilares activo-1">
  <div>Bloque 1</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?<br>¿Y tú con ella?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>GeoAI</strong><span>IA aplicada a mapas y datos geográficos</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Empezamos por las capacidades: qué sabe hacer la IA.
-->

---
title: Con la IA imitamos capacidades humanas, o las potenciamos
clicks: 6
---

<section class="folio imita">
  <header>
    <div>Bloque 1 · Capacidades</div>
    <h1>Con la IA imitamos capacidades humanas<span v-click="6"><br>… o las potenciamos.</span></h1>
  </header>
  <figure><Cuerpo :on="['','percibir','pensar','comunicar','actuar','percibir pensar comunicar actuar','percibir pensar comunicar actuar'][$clicks]" /></figure>
  <ol>
    <li :class="{activa: $clicks===1, borrosa: $clicks<1}"><i class="i-ph-eye" aria-hidden="true"></i><strong>Percibir</strong><span>Ver, oír y sentir: detectar objetos · reconocer voces · interpretar sensores</span></li>
    <li :class="{activa: $clicks===2, borrosa: $clicks<2}"><i class="i-ph-brain" aria-hidden="true"></i><strong>Pensar</strong><span>Predecir · recomendar · decidir · planificar</span></li>
    <li :class="{activa: $clicks===3, borrosa: $clicks<3}"><i class="i-ph-chat-circle-text" aria-hidden="true"></i><strong>Comunicar</strong><span>Entender y generar texto y voz · traducir · resumir · conversar</span></li>
    <li :class="{activa: $clicks===4, borrosa: $clicks<4}"><i class="i-ph-hand-grabbing" aria-hidden="true"></i><strong>Actuar</strong><span>Manipular objetos · desplazarse sin conductor · aplicar con precisión</span></li>
    <li class="base" :class="{activa: $clicks===5, borrosa: $clicks<5}"><i class="i-ph-graduation-cap" aria-hidden="true"></i><strong>Aprender</strong><span>La base de todas: aprender de los datos</span></li>
  </ol>
</section>

<!--
1 min 30 s · Esta es la idea que quiero que os llevéis. La IA intenta imitar capacidades humanas. Cuando os pregunten «¿para qué sirve la IA en el campo?», pensad en el cuerpo: ¿necesito ojos, oídos o piel, cabeza, voz o manos?

[click] Percibir: reconocer qué hay en una señal. Ver (visión artificial), oír y sentir: la piel son los sensores de temperatura, humedad, luz o CO₂, que en el campo tienen un papel enorme. Detectar y clasificar objetos, reconocer voces, leer lo que dicen los sensores.

[click] Pensar: predecir, recomendar, decidir, planificar. Con lo que llega de los sentidos y los sensores, anticipa y decide.

[click] Comunicar: entender y generar texto y voz, traducir, resumir, conversar. Aquí está la IA generativa.

[click] Actuar: robótica. Manipular objetos, desplazarse sin conductor, aplicar con precisión.

[click] Y debajo de todas, aprender: ninguna de estas capacidades existe sin aprender de datos. Por eso el siguiente bloque es el de los datos.

Una regla para no liarse: ¿qué hay ahí? → percibir. ¿Qué va a pasar o qué hago? → pensar. ¿Cómo lo cuento o lo entiendo? → comunicar. ¿Lo hago? → actuar. Los sistemas reales encadenan varias: Grodi ve el fruto y estima la producción.

Hay más (emociones, por ejemplo el análisis de sentimiento en reseñas), pero con estas cuatro os situáis. [click] … o las potenciamos. La IA puede hacer una tarea en lugar de una persona (un robot que cuenta frutos) o ayudar a una persona a hacerla mejor (un asistente que te prepara una reunión). Las dos cosas caben en el mismo mapa.
-->

---
title: Un mapa, no un catálogo
clicks: 4
---

<section class="folio prompt caminos">
  <div>Bloque 1 · Capacidades</div>
  <h1 style="font-size:3.2rem">Esto no es un catálogo exhaustivo.<br><span v-click="1">Os traigo un mapa</span> <span v-click="2">(mental)</span></h1>
  <ol>
    <li v-click="3"><b>①</b><strong>En el sector</strong><span>Productos y proyectos que ya existen</span></li>
    <li v-click="4"><b>②</b><strong>En tus manos</strong><span>Lo que puedes hacer tú mañana, sin gran inversión</span></li>
  </ol>
</section>

<!--
30 s · Casos de uso hay cientos, están grabados en vídeo y caducan cada pocos meses. Veréis ejemplos, pero son eso: ejemplos, elegidos para que se entienda cada capacidad en distintas partes de la cadena.

[click] Lo que os quiero dar es una forma de ordenarlos.

[click] Un mapa mental: algo que os quede en la cabeza y os sirva para situar cualquier caso nuevo. Cualquier aplicación cae en una capacidad (percibir, pensar, comunicar, actuar), y cuando queráis profundizar, el mapa os dice por dónde buscar.

[click] Lo vamos a recorrer dos veces. Primero, en el sector: productos y proyectos que ya existen, de empresas y centros de investigación, muchos de aquí. Para usarlos hay que comprarlos, contratarlos o desarrollarlos.

[click] Después, en vuestras manos: lo que podéis hacer mañana con un asistente gratuito y lo que ya sabéis. Sin gran inversión.
-->

---
title: Percibir
clicks: 4
---

<section class="folio cap-medio">
  <aside>
    <div>① En el sector · 1 de 4</div>
    <h1><i class="i-ph-eye" aria-hidden="true"></i>Percibir</h1>
    <figure><Cuerpo on="percibir" /></figure>
  </aside>
  <div class="escenario">
    <div :class="{on: $clicks===0}"><video src="/capturas/grodi-robot.mp4" poster="/capturas/grodi-robot.jpg" autoplay loop muted playsinline></video><span class="eslabon">Producción</span><p><strong>Contar y clasificar frutos</strong><span>Grodi · Vega 11 · <a href="https://grodi.es" target="_blank">grodi.es</a></span></p></div>
    <div :class="{on: $clicks===1}"><video src="/capturas/ar-gafas.mp4" poster="/capturas/ar-gafas.jpg" autoplay loop muted playsinline></video><span class="eslabon">Producción</span><p><strong>Reconocer insectos en la hoja</strong><span>AR-Entomozoom · Hispatec y Tecnova · <a href="https://ar-entomozoom.com" target="_blank">ar-entomozoom.com</a></span></p></div>
    <div :class="{on: $clicks===2}"><img src="/capturas/agrisens-trampa.jpg" alt="Trampa digital de AgriSens colgada entre tomateras" /><span class="eslabon">Producción</span><p><strong>Contar insectos en trampas</strong><span>AgriSens · <a href="https://agrisens.es" target="_blank">agrisens.es</a></span></p></div>
    <div :class="{on: $clicks===3}"><img src="/capturas/icoel-linea.jpg" alt="Línea de calibrado y clasificación de Icoel" /><span class="eslabon">Central</span><p><strong>Clasificar tomates por calidad en la central</strong><span>CASI · Línea de Icoel y Tomra · <a href="https://www.freshplaza.com/europe/article/9879984/icoel-and-tomra-partner-for-a-new-line-in-almeria/" target="_blank">freshplaza.com</a></span></p></div>
    <div :class="{on: $clicks===4}"><img src="/casos/poniente-cultivos.jpg" alt="Invernaderos del Poniente coloreados según el cultivo detectado" /><ul class="leyenda"><li style="--c:#8a2be2">Berenjena</li><li style="--c:#f2e600">Pepino</li><li style="--c:#3ddc1f">Pimiento</li><li style="--c:#ff1a1a">Tomate</li></ul><span class="eslabon">Producción</span><p><strong>Detectar invernaderos y clasificar el cultivo desde el satélite</strong><span>Imágenes multiespectrales · Aguilar et al. 2015, con la UAL · <a href="https://doi.org/10.3390/rs70607378" target="_blank">doi.org/10.3390/rs70607378</a></span></p></div>
  </div>
  <footer>Imágenes: Cámaras Andalucía · Tierra y Mar, Canal Sur · Plataforma Tierra (CC BY 4.0) · Icoel · Aguilar et al. 2015 (CC BY 4.0)</footer>
</section>

<!--
2 min 30 s · Percibir: ver, oír y sentir. Ver es lo más maduro. Sentir son los sensores (temperatura, humedad, luz, CO₂): miden, y lo que hace la IA con esas lecturas lo veremos en «pensar». Oír y oler (insectos por el sonido, narices electrónicas) están en investigación; no he encontrado casos aquí.

Grodi, de aquí: el robot Vega 11 va colgado de un raíl por el invernadero, fotografía cada planta y cuenta los frutos. En el piloto de Cajamar en Las Palmerillas: 94 % de acierto contando tomates y 86 % en pimiento, porque las hojas tapan y la forma es irregular. ¿Qué pasa si una hoja tapa un tomate? Por eso se contrasta con un recuento manual.

[click] AR-Entomozoom, de Hispatec y Tecnova. Ojo, aquí hay dos tecnologías distintas. La IA es la que reconoce el insecto en la imagen: para eso la entrenaron con más de 10.000 fotos de cada insecto. Las gafas de realidad aumentada son solo la pantalla: muestran el resultado encima de la planta. Lo mismo se podría ver en el móvil. Que vayan juntas no significa que sean lo mismo. Demostración en campo en 2024.

[click] AgriSens: una trampa con cámara que fotografía la placa adhesiva, cuenta las capturas de Tuta absoluta y avisa según la intensidad de la plaga. Probada en Las Palmerillas; en la encuesta de la jornada fue de las tecnologías con más intención de adopción.

[click] En la central: CASI ha encargado a Icoel y Tomra una línea de clasificación de tomate con un clasificador óptico (TOMRA 5S), prevista para noviembre de 2026. Cámaras que separan el producto por calidad y defectos. Ojo: la noticia habla de «clasificación óptica» y no detalla si usa IA; Tomra sí comercializa modelos de deep learning para detectar defectos (LUCAi), pero no he encontrado que se apliquen a esta línea. La foto es de una línea de Icoel, no necesariamente la de CASI.

[click] Y desde el cielo: un estudio con participación de la UAL que no solo detecta los invernaderos del Poniente, sino que intenta clasificar qué se cultiva debajo (berenjena, pepino, pimiento, tomate). Usa imágenes multiespectrales: el satélite «ve» más colores que el ojo humano, como el infrarrojo, y eso ayuda a distinguir cultivos. Volveremos a esto en el bloque de herramientas.

Fuentes:
Living Labs Cajamar (incluye la foto de AgriSens, CC BY 4.0) · https://www.plataformatierra.es/innovacion/living-labs-cajamar-primeros-resultados-digitalizacion-invernadero
AR-Entomozoom · https://ar-entomozoom.com/
Vídeo Grodi · https://www.youtube.com/watch?v=sUpR-0dj5aM
Vídeo AR-Entomozoom · https://www.youtube.com/watch?v=4O5E20-eN_U
Icoel y Tomra para CASI (FreshPlaza, 5/10/2026) · https://www.freshplaza.com/europe/article/9879984/icoel-and-tomra-partner-for-a-new-line-in-almeria/
Tomra LUCAi · https://www.tomra.com/food/tomra-food-technology/lucai
Aguilar et al. 2015 · https://doi.org/10.3390/rs70607378
-->

---
title: Pensar
clicks: 6
---

<section class="folio cap-medio">
  <aside>
    <div>① En el sector · 2 de 4</div>
    <h1><i class="i-ph-brain" aria-hidden="true"></i>Pensar</h1>
    <figure><Cuerpo on="pensar" /></figure>
  </aside>
  <div class="escenario">
    <div :class="{on: $clicks===0}" class="mensaje"><p><strong>El sensor no es IA.</strong><span>La IA está en interpretar lo que mide.</span></p></div>
    <div :class="{on: $clicks===1}"><img src="/capturas/ikos-sensores.jpg" alt="Sensores de Ikos clavados junto a plantas de pimiento" /><span class="eslabon">Producción</span><p><strong>Decidir cuándo y cuánto regar según los sensores</strong><span>Ikos · Adra · <a href="https://ikosadvanced.com" target="_blank">ikosadvanced.com</a></span></p></div>
    <div :class="{on: $clicks===2}"><img src="/capturas/fertirriego-visita.jpg" alt="Visita a un invernadero de la estación experimental Las Palmerillas" /><span class="etiqueta">Sin IA (por ahora)</span><span class="eslabon">Producción</span><p><strong>Ajustar riego y abono a lo que pide el cultivo</strong><span>Plataforma Tierra y UAL · Misma cosecha, −22 % de agua y −33 % de nitrógeno · <a href="https://www.plataformatierra.es/innovacion/living-labs-cajamar-primeros-resultados-digitalizacion-invernadero" target="_blank">plataformatierra.es</a></span></p></div>
    <div :class="{on: $clicks===3}"><img src="/capturas/pomix-oidio.jpg" alt="Hoja de calabacín con oídio" /><span class="eslabon">Producción</span><p><strong>Avisar del riesgo de oídio</strong><span>POMIX · Ikos · <a href="https://www.plataformatierra.es/innovacion/living-labs-cajamar-primeros-resultados-digitalizacion-invernadero" target="_blank">plataformatierra.es</a></span></p></div>
    <div :class="{on: $clicks===4}"><img src="/capturas/eurosol-invernadero.jpg" alt="Invernadero de pimiento de Eurosol" /><span class="eslabon">Producción</span><p><strong>Anticipar plagas con datos de sensores de humedad, temperatura, luz y CO₂</strong><span>Eurosol y Savian Robotics · Níjar · I+D · <a href="https://www.fhalmeria.com/noticia-36825-28/eurosol-lidera-en-almeria-el-impulso-de-la-inteligencia-artificial-al-servicio-de-la-agricultura" target="_blank">fhalmeria.com</a></span></p></div>
    <div :class="{on: $clicks===5}"><img src="/capturas/grodi-tablet.jpg" alt="Tablet con datos de calibre y producción por planta" /><span class="eslabon">Producción</span><p><strong>Estimar la producción de cada planta</strong><span>Grodi · Vega 11 · <a href="https://grodi.es" target="_blank">grodi.es</a></span></p></div>
    <div :class="{on: $clicks===6}" class="contener"><img src="/capturas/casi-proyecto.jpg" alt="Infografía del proyecto de I+D de CASI para planificar la central con IA" /><span class="eslabon">Central</span><p><strong>Planificar el trabajo en la central</strong><span>CASI y CIT COEXPHAL · Proyecto anunciado · <a href="https://www.casi.es/casi-y-cit-coexphal-lideran-proyecto-de-id-con-inteligencia-artificial-para-la-optimizacion-y-sostenibilidad-en-centros-hortofruticolas/" target="_blank">casi.es</a></span></p></div>
  </div>
  <footer>Imágenes: Portalfruticola · Plataforma Tierra (CC BY 4.0) · FHAlmería · Cámaras Andalucía · CASI</footer>
</section>

<!--
2 min 30 s · Predecir, decidir, planificar. Es lo que convierte lo que se percibe o se mide en una recomendación.

Empieza por el aviso: un termómetro no es inteligencia artificial. El sensor mide; la IA aparece cuando se interpreta lo que mide para avisar o decidir.

[click] Lo más básico y lo que más dinero ahorra: ¿le hace falta agua o abono a la planta? Ikos, de Adra: sensores junto a la planta (humedad, salinidad, temperatura) y una plataforma, IKOS ONE, que según la propia empresa usa IA para decidir el riego. Es lo que dice su web; no he visto resultados publicados.

[click] Y este sí tiene resultados medidos: la herramienta de fertirriego de Plataforma Tierra (Cajamar), construida con el modelo de riego de Las Palmerillas y el modelo de nutrición VEGSYS de la UAL. En un pepino, comparada con el riego convencional: la misma producción con un 22 % menos de agua y un 33 % menos de nitrógeno. Y fijaos en la etiqueta: esto no es IA. Son modelos agronómicos, construidos con décadas de ensayos y conocimiento experto. No todo tiene que ser IA, y a veces no lo será nunca: si un modelo conocido funciona, bienvenido sea. La IA puede complementarlo (afinar con los datos de cada finca, combinarlo con previsiones o con lo que ven las cámaras), y la investigación sigue buscando cómo. Lo importante es resolver el problema, no la etiqueta. Y es la herramienta que más usaban los asistentes de la jornada: un tercio ya trabajaba con ella o con algo parecido.

[click] POMIX, de Ikos (empresa almeriense de sensores y riego): con la temperatura y la humedad del invernadero avisa de cuándo hay condiciones para el oídio. En el calabacín de Las Palmerillas, el aviso coincidió con la aparición real de la enfermedad. No hay cifra de acierto todavía.

[click] Eurosol, en su finca de Níjar, con Savian Robotics: sensores de humedad, temperatura, luz y CO₂ para anticipar brotes de plagas. Es I+D: «los primeros resultados son prometedores, pero aún queda un largo camino», dicen ellos.

[click] Grodi otra vez: con lo que ve, estima el calibre y la producción de cada planta. Lo mismo con AR-Entomozoom: además de reconocer la plaga, propone el tratamiento. Ver y pensar van juntos.

[click] CASI y CIT COEXPHAL anunciaron un proyecto para usar IA en la planificación de tareas de la central. La noticia anuncia objetivos; no hay resultados todavía. Curiosidad: la infografía que publicó CASI está hecha con NotebookLM (lleva su marca abajo a la derecha). La misma herramienta que veremos en la demo.

Alternativa si preguntan: LIFE ACCLIMATE, coordinado por la UAL, con modelos predictivos para el riego. Su objetivo es ahorrar un 25 % de agua: es un objetivo, no un resultado medido.

Fuentes:
Living Labs Cajamar (POMIX) · https://www.plataformatierra.es/innovacion/living-labs-cajamar-primeros-resultados-digitalizacion-invernadero
Eurosol · https://www.fhalmeria.com/noticia-36825-28/eurosol-lidera-en-almeria-el-impulso-de-la-inteligencia-artificial-al-servicio-de-la-agricultura
Ikos · https://ikosadvanced.com
CASI · https://www.casi.es/casi-y-cit-coexphal-lideran-proyecto-de-id-con-inteligencia-artificial-para-la-optimizacion-y-sostenibilidad-en-centros-hortofruticolas/
LIFE ACCLIMATE · https://www.interempresas.net/Robotica/628758-LIFE-ACCLIMATE-resiliencia-ante-condiciones-cambiantes-provocadas-por-cambio-climatico.html
-->

---
title: Comunicar
clicks: 2
---

<section class="folio cap-medio">
  <aside>
    <div>① En el sector · 3 de 4</div>
    <h1 style="font-size:35px"><i class="i-ph-chat-circle-text" aria-hidden="true"></i>Comunicar</h1>
    <figure><Cuerpo on="comunicar" /></figure>
  </aside>
  <div class="escenario">
    <div :class="{on: $clicks===0}" class="mensaje"><p><strong>Sin aprender otra aplicación.</strong><span>El lenguaje es la interfaz.</span></p></div>
    <div :class="{on: $clicks===1}" class="ilustracion">
      <div class="chat">
        <div class="yo">🎤 0:07 · «Hoy he regado el sector 3, doce minutos»</div>
        <div class="ia">Apuntado en el cuaderno de campo. ¿Te paso el plan de riego de mañana?</div>
      </div>
      <span class="etiqueta">Ilustración</span>
      <span class="eslabon">Producción</span><p><strong>Rellenar el cuaderno de campo con notas de voz por WhatsApp</strong><span>Hispatec · Margaret · <a href="https://www.hispatec.com" target="_blank">hispatec.com</a></span></p>
    </div>
    <div :class="{on: $clicks===2}" class="contener marca" style="background:#2148e8"><img src="/capturas/manycontacts.jpg" alt="Logotipo de ManyContacts" /><span class="eslabon">Comercialización</span><p><strong>Atender a clientes por WhatsApp con IA</strong><span>ManyContacts · David Lorenzo · <a href="https://www.manycontacts.com" target="_blank">manycontacts.com</a></span></p></div>
  </div>
  <footer>Imagen: ManyContacts</footer>
</section>

<!--
1 min 30 s · Entender y generar lenguaje. Aquí entra la IA generativa.

Empieza por la idea: la barrera de muchas tecnologías es tener que aprender otra aplicación. Con el lenguaje natural, por voz o por texto, esa barrera baja.

[click] Hispatec, de aquí, con Margaret: el agricultor manda una nota de voz por WhatsApp, se apunta en el cuaderno de campo y el plan de riego le vuelve por el mismo chat, sin abrir ninguna aplicación. Como dicen ellos, el lenguaje natural «es un acelerador en la adopción». (La conversación de la pantalla es una ilustración, no una captura real.)

[click] Y fuera del campo: ManyContacts, de David Lorenzo, almeriense, para que el equipo y agentes de IA atiendan juntos a los clientes por WhatsApp. Sirve a una comercializadora o a una cooperativa igual que a cualquier empresa.

Fuentes:
Hispatec por WhatsApp · Seminario Redagrícola (min 55:34) · https://www.youtube.com/watch?v=D2gF4VY9U8o
Hispatec Margaret · https://www.alimarket.es/alimentacion/noticia/408579/hispatec-avanza-en-la-aplicacion-de-la-ia-al-sector-agro-con-la-comercializacion-de-margaret-professional-assistant
ManyContacts · https://www.manycontacts.com/ (origen almeriense: dato del ponente; la web no lo indica)
-->

---
title: Actuar
clicks: 4
---

<section class="folio cap-medio">
  <aside>
    <div>① En el sector · 4 de 4</div>
    <h1><i class="i-ph-hand-grabbing" aria-hidden="true"></i>Actuar</h1>
    <figure><Cuerpo on="actuar" /></figure>
  </aside>
  <div class="escenario">
    <div :class="{on: $clicks===0}" class="mensaje"><p><strong>Lo más difícil.</strong><span>En el mundo físico, un error se paga.</span></p></div>
    <div :class="{on: $clicks===1}"><img src="/ilustraciones/pulverizador.svg" alt="Ilustración: pulverizador con sensor LiDAR que da más producto a las plantas más grandes" /><span class="etiqueta">Ilustración</span><span class="eslabon">Producción</span><p><strong>Pulverizar la dosis justa según la planta</strong><span>UAL · Sensor LiDAR · Finca UAL-Anecoop</span></p></div>
    <div :class="{on: $clicks===2}"><img src="/capturas/ual-robot-invernadero.jpg" alt="Robot de la Universidad de Almería entre filas de tomate en un invernadero" /><span class="eslabon">Producción</span><p><strong>Recolectar tomates con visión y un brazo robótico</strong><span>UAL · Investigación · <a href="https://www.cde.ual.es/wp-content/uploads/2017/05/Presentación-Robótica-agrícola-F-Rodríguez-2017.pdf" target="_blank">ual.es</a></span></p></div>
    <div :class="{on: $clicks===3}"><img src="/ilustraciones/paletizado.svg" alt="Ilustración: cajas en una cinta, un vehículo sin conductor y un paletizador automático" /><span class="etiqueta">Ilustración</span><span class="eslabon">Central</span><p><strong>Mover cajas y paletizar en la central</strong><span>Vicasol · Vehículos sin conductor · <a href="https://www.aenverde.es/un-vistazo-a-la-transformacion-digital-del-campo-almeriense" target="_blank">aenverde.es</a></span></p></div>
    <div :class="{on: $clicks===4}"><img src="/capturas/la-palma-rafi.jpg" alt="Rafi, el robot humanoide de la cooperativa La Palma, en el estand de Cajamar en Fruit Attraction 2026" /><span class="eslabon">Central</span><p><strong>Despaletizar cajas de 17 kg con un robot humanoide</strong><span>La Palma · Robot «Rafi» · Carchuna (Granada) · <a href="https://www.plataformatierra.es/innovacion/dato-robot-robotizacion-invernadero-ya-ha" target="_blank">plataformatierra.es</a></span></p></div>
  </div>
  <footer>Imágenes: Universidad de Almería (2017) · Plataforma Tierra (CC BY 4.0) · Ilustraciones propias</footer>
</section>

<!--
1 min 30 s · Las manos. Lo más difícil: equivocarse al contar un tomate cuesta poco; equivocarse al pulverizar o al arrancar un fruto, mucho más. Por eso va más despacio.

[click] En la UAL se ha probado un pulverizador que ajusta la dosis a la masa de la planta, con un sensor LiDAR y algoritmos de IA, en la finca UAL-Anecoop.

[click] Y un robot que detecta los tomates con visión artificial (YOLOv8) y los recoge con un brazo. Es investigación. La foto es de un robot del mismo grupo de la UAL en un invernadero de tomate.

[click] Fuera del campo, donde más avanza: Vicasol clasifica con IA y mueve las cajas con vehículos sin conductor hasta un paletizador automático. Ya no hay manipulación manual de cargas en esas líneas.

[click] Y en Carchuna (Granada), la cooperativa La Palma presentó en Fruit Attraction a Rafi, un robot humanoide que desarrolla con una ingeniería gaditana. Ya despaletiza cajas de 17 kilos de forma autónoma y las coloca en las líneas de calibrado; tiene ruedas en vez de piernas. El motivo, según su presidente: falta mano de obra. «No viene a destruir empleo. Viene a hacer lo que el humano no quiere hacer.»

Las dos imágenes anteriores (pulverizador y paletizado) son ilustraciones propias: no hay fotos públicas de esos casos.

Fuentes:
UAL pulverizador (RBVM, ahora da error 404) · https://ingmec.ual.es/ojs/index.php/RBVM25/article/download/20/24/285
UAL robot recolector (CISCI 2024, ahora da error 404) · https://ingmec.ual.es/ojs/index.php/RBVM25/article/view/62
Foto UAL · https://www.cde.ual.es/wp-content/uploads/2017/05/Presentación-Robótica-agrícola-F-Rodríguez-2017.pdf
Vicasol · https://www.aenverde.es/un-vistazo-a-la-transformacion-digital-del-campo-almeriense
La Palma · https://www.plataformatierra.es/innovacion/dato-robot-robotizacion-invernadero-ya-ha (fuente original, CC BY 4.0; Hortidaily la reproduce)
-->

---
title: El mapa completo
clicks: 3
---

<section class="folio tabla-cap">
  <div>① En el sector · Capacidades × cadena de valor</div>
  <h1>El mapa completo.</h1>
  <div class="rejilla">
    <b></b><b>Producción</b><b v-click="1">Central y transformación</b><b v-click="2">Logística</b><b v-click="3">Comercialización</b>
    <strong><i class="i-ph-eye" aria-hidden="true"></i>Percibir</strong><p><span>Contar y clasificar frutos<small>Grodi</small></span><span>Contar insectos en trampas<small>AgriSens</small></span></p><p v-click="1"><span>Clasificar por color, tamaño y calidad<small>Vicasol</small></span><span>Evaluar la aceituna al llegar a la almazara<small>Va_Olives · Jaén</small></span></p><p v-click="2"><span class="idea">Vigilar carga y frío con cámaras y sensores<small>Idea</small></span></p><p v-click="3"><span>Leer albaranes y pedidos en papel o PDF<small>Hispatec · Anunciado</small></span></p>
    <strong><i class="i-ph-brain" aria-hidden="true"></i>Pensar</strong><p><span>Ajustar riego y abono<small>Plataforma Tierra y UAL</small></span><span>Avisar del oídio<small>POMIX · Ikos</small></span></p><p v-click="1"><span>Ordenar la fabricación de pedidos<small>Hispatec · Anunciado</small></span><span>Planificar la central<small>CASI · Proyecto</small></span></p><p v-click="2"><span class="idea">Rutas de reparto<small>Idea</small></span><span class="idea">Dónde abrir un almacén<small>Idea</small></span></p><p v-click="3"><span>Ajustar el pedido de fresco a la venta<small>Plusfresc · 12.000 kg salvados</small></span></p>
    <strong><i class="i-ph-chat-circle-text" aria-hidden="true"></i>Comunicar</strong><p><span>Cuaderno de campo por WhatsApp<small>Hispatec</small></span></p><p v-click="1"><span class="idea">Resumir normas y fichas técnicas<small>Idea</small></span></p><p v-click="2"><span class="idea">Avisar al cliente de una incidencia<small>Idea</small></span></p><p v-click="3"><span>Atender clientes por WhatsApp<small>ManyContacts</small></span><span class="idea">Traducir fichas para exportar<small>Idea</small></span></p>
    <strong><i class="i-ph-hand-grabbing" aria-hidden="true"></i>Actuar</strong><p><span>Pulverizar la dosis justa<small>UAL</small></span><span>Recolectar tomates<small>UAL · Investigación</small></span></p><p v-click="1"><span>Mover cajas y paletizar<small>Vicasol</small></span><span>Despaletizar con un robot humanoide<small>La Palma · Granada</small></span></p><p v-click="2"><em>—</em></p><p v-click="3"><em>—</em></p>
  </div>
  <footer><span class="caso">Caso real</span><span class="idea">Idea para una pyme</span></footer>
</section>

<!--
2 min · El mapa completo. Hasta ahora casi todo era del invernadero: la primera columna. Pero la cadena sigue.

[click] La central y la industria: Vicasol clasifica tomate y pepino por color, tamaño y calidad con IA, y mueve las cajas con vehículos sin conductor y un paletizador. En Jaén, el proyecto Va_Olives probó en la cooperativa San Sebastián, de La Guardia, un sistema de visión que evalúa la aceituna al llegar a la almazara (es de 2018: esto no es nuevo). Hispatec ha anunciado asistentes que ordenan la fabricación de pedidos y leen albaranes. Y en Carchuna (Granada), la cooperativa La Palma enseñó un robot humanoide que despaletiza cajas de 17 kilos.

[click] La logística: aquí no he encontrado casos locales documentados. Las grandes ferias dicen que la IA ya se usa para prever demanda y coordinar rutas, pero no os puedo poner un nombre de aquí con fuente. Así que son ideas: rutas de reparto, vigilar la cadena de frío, y elegir dónde abrir un almacén, que es justo lo que veremos con mapas en el bloque 3.

[click] La comercialización: Plusfresc, una cadena de supermercados, ajusta con IA el pedido de fresco a la venta real y dice haber salvado 12.000 kilos de producto. ManyContacts para atender clientes por WhatsApp. Y cosas que cualquiera puede hacer mañana con un asistente gratuito: traducir una ficha de producto, preparar una respuesta a un cliente.

Fijaos en los huecos y en las ideas con borde discontinuo: ahí no hay que esperar a un robot ni a un proyecto europeo. Ahí está la oportunidad para una pyme.

🎲 «¿En qué casilla estáis vosotros? ¿Qué pondríais en ella?».

Fuentes:
Vicasol · https://www.aenverde.es/un-vistazo-a-la-transformacion-digital-del-campo-almeriense
Va_Olives (2018) · https://www.agronewscastillayleon.com/desarrollan-un-sistema-de-vision-artificial-para-la-clasificacion-de-la-aceituna-y-la-mejora-de-la
Hispatec Margaret Planner y Documents (anunciado, sept. 2026) · https://ecomercioagrario.com/hispatec-lleva-la-inteligencia-artificial-a-las-tareas-diarias-de-las-empresas-hortofruticolas/
La Palma, robot Rafi · https://www.plataformatierra.es/innovacion/dato-robot-robotizacion-invernadero-ya-ha
Plusfresc (Alimarket, 28/09/2026) · https://www.alimarket.es/alimentacion/noticia/431746/plusfresc-salva-12-000-kg-de-producto-fresco-con-un-sistema-de-aprovisionamiento-basado-en-ia
Tendencias de logística (Fruit Logistica Trend Report 2026) · https://www.diarioelcanal.com/la-ia-comienza-a-ser-una-realidad-en-todas-las-fases-de-la-cadena-de-valor-hortofruticola/
Resto: en las notas de cada capacidad.
-->
---
title: Qué cambia con la IA generativa
clicks: 1
---

<section class="folio prompt">
  <div>② En tus manos</div>
  <h1>Lo nuevo no es<br>lo que se puede hacer.</h1>
  <p v-click="1">Es quién puede hacerlo.</p>
</section>

<!--
1 min · Todo lo que hemos visto lo hacen empresas: hay que comprarlo, contratarlo o desarrollarlo. Pero hay otra forma de usar la IA, que no delega la tarea sino que os potencia a vosotros. Muchas de estas cosas ya se podían hacer, pero hacía falta saber programar o contratar a alguien. Ahora podemos pedirlas en lenguaje cotidiano: generar texto, imágenes o código, conversar con documentos y datos, investigar y prototipar.

[click] Las barreras bajan. Eso no convierte a nadie en experto: democratizar el acceso a la tecnología no es democratizar la experiencia profesional. La IA tradicional y la generativa conviven. Si José Saldaña ha hablado de esto esta mañana, enlaza aquí con alguna idea concreta suya.
-->

---
title: Y tú, mañana
clicks: 6
---

<section class="folio imita tu">
  <header>
    <div>② En tus manos · Con un asistente de IA</div>
    <h1>Y a título personal, ¿cómo lo puedes usar tú?</h1>
  </header>
  <figure><Cuerpo :on="['','percibir','pensar','comunicar','actuar','percibir pensar comunicar actuar','percibir pensar comunicar actuar'][$clicks]" /></figure>
  <ol>
    <li :class="{activa: $clicks===1, borrosa: $clicks<1}"><i class="i-ph-eye" aria-hidden="true"></i><strong>Percibir</strong><span>Foto a una hoja o una etiqueta: ¿qué es? · un albarán a texto</span></li>
    <li :class="{activa: $clicks===2, borrosa: $clicks<2}"><i class="i-ph-brain" aria-hidden="true"></i><strong>Pensar</strong><span>Preparar una reunión · interpretar datos · que te lleve la contraria</span></li>
    <li :class="{activa: $clicks===3, borrosa: $clicks<3}"><i class="i-ph-chat-circle-text" aria-hidden="true"></i><strong>Comunicar</strong><span>Redactar contenidos, respuestas, etc. · resumir un documento</span></li>
    <li :class="{activa: $clicks===4, borrosa: $clicks<4}"><i class="i-ph-hand-grabbing" aria-hidden="true"></i><strong>Actuar</strong><span>La fórmula de Excel o la automatización que nunca supiste hacer</span></li>
    <li class="base" :class="{activa: $clicks===5, borrosa: $clicks<5}"><i class="i-ph-graduation-cap" aria-hidden="true"></i><strong>Aprender</strong><span>Que te lo explique para que lo entiendas (a tu nivel) · investigar</span></li>
  </ol>
  <p class="remate" v-click="6">La IA bien usada te ayuda a hacer tu trabajo mejor.</p>
</section>

<!--
2 min · El mismo muñeco, pero ahora sois vosotros. Sin comprar nada: un asistente gratuito y lo que ya sabéis hacer. Son ideas, no casos: os toca probarlas.

[click] Percibir: hacedle una foto a una hoja rara o a una etiqueta y preguntadle qué ve. Ojo: para orientaros, no para decidir el tratamiento; puede equivocarse con mucha seguridad (si no sabes del tema, todo suena bien). O pasar a texto un albarán, una pizarra o unas notas a mano.

[click] Pensar: preparar una reunión con un cliente o la cooperativa («¿qué me van a preguntar?»), analizar el Excel de ventas o de costes, y pedirle que os lleve la contraria con una decisión que ya tenéis tomada. Esa última es de las más útiles.

[click] Comunicar: responder a un cliente en alemán, traducir una ficha técnica, resumir una normativa larga. La IA prepara, vosotros revisáis.

[click] Actuar: aquí no mueve brazos, pero hace cosas por vosotros en el ordenador: la fórmula de Excel que nunca os salía, una macro, una pequeña automatización. Lo que siempre quisisteis hacer y no sabíais programar.

[click] Aprender: que os explique un tema a vuestro nivel, con ejemplos de vuestro sector; preparar un examen de FP o una certificación. Enlaza con «Fórmate».

[click] Esta es la diferencia: en los casos de antes la IA hace la tarea; aquí la hacéis vosotros, mejor y en menos tiempo. Y lo que antes no hacíais por falta de tiempo, ahora sí. Vamos a verlo con un ejemplo en directo: investigar.

🎲 Si da tiempo: «¿Qué tarea vuestra probaríais esta semana?».
-->

---
title: Demo 1 · Investigar casos de uso
clicks: 1
---

<section class="folio demo">
  <div>② En tus manos · Ejemplo: Investigar con IA</div>
  <h1>Gemini Notebook</h1>
  <p><a href="https://notebook.google/">notebook.google</a></p>
  <div v-click="1">
  <p class="usos-intro">Algunos ejemplos:</p>
  <ul class="usos">
    <li><i class="i-ph-magnifying-glass" aria-hidden="true"></i><strong>Casos de uso</strong><span>¿Quién usa ya IA en mi sector?</span></li>
    <li><i class="i-ph-certificate" aria-hidden="true"></i><strong>Certificaciones</strong><span>¿Qué me piden GlobalG.A.P. o ecológico?</span></li>
    <li><i class="i-ph-globe-hemisphere-west" aria-hidden="true"></i><strong>Mercados</strong><span>¿Qué se exporta, adónde y quién compite?</span></li>
    <li><i class="i-ph-coins" aria-hidden="true"></i><strong>Ayudas</strong><span>¿Cumplo los requisitos de esta convocatoria?</span></li>
    <li><i class="i-ph-handshake" aria-hidden="true"></i><strong>Proveedores</strong><span>Comparar fichas técnicas y ofertas</span></li>
    <li><i class="i-ph-graduation-cap" aria-hidden="true"></i><strong>Aprender</strong><span>Sobre IA, un temario o un proyecto de FP</span></li>
  </ul>
  </div>
</section>

<!--
4 min · ⚠️ PROVISIONAL. Pendiente: elegir las fuentes públicas del cuaderno, comprobar las funciones y límites actuales de NotebookLM, preparar dos preguntas y grabar una copia en vídeo por si falla la conexión.

Primer ejemplo de potenciar: investigar. Guion: «Así preparé yo esta parte de la charla». Enseña las fuentes cargadas (noticias, informes y webs públicas). Haz la pregunta en directo. Abre una cita y comprueba que dice lo que afirma la respuesta. Busca a propósito una afirmación sin respaldo o una cifra que convenga comprobar.

[click] Para qué os puede servir. La idea es la misma en todos los casos: cargáis documentos públicos y fiables y le preguntáis a ellos, no a internet en general.
- Casos de uso: noticias, informes sectoriales, webs de empresas.
- Certificaciones: el pliego o la norma de GlobalG.A.P., IFS, BRCGS o del reglamento de producción ecológica. «¿Qué tengo que registrar?», «¿Qué cambia respecto a la versión anterior?».
- Mercados: informes de ICEX, estadísticas de comercio exterior, estudios del observatorio de precios.
- Ayudas: el texto de la convocatoria (BOE, BOJA). «¿Cumplo los requisitos?», «¿Qué documentación piden?». El plazo y los requisitos, comprobadlos siempre en el texto oficial.
- Proveedores: fichas técnicas y ofertas de varios proveedores para compararlas.
- Aprender: sobre la propia IA (guías, cursos, documentación oficial; enlaza con «Fórmate») o, para los estudiantes de FP, temario, apuntes o un proyecto.
Pregunta a la sala si da tiempo: «¿Para qué lo usaríais vosotros?».

Mensaje: vosotros podéis hacer lo mismo con lo que os interese: vuestro cultivo, vuestro mercado o un proveedor. La IA apoyada en fuentes ayuda a investigar, pero no garantiza conclusiones correctas: la cita hay que abrirla. No subáis documentos internos o confidenciales.
-->

---
title: Skills
clicks: 3
---

<section class="folio prompt local">
  <div>② En tus manos · Consejo práctico · Ejemplo</div>
  <h1>¿Lo haces cada semana?<br>Enséñaselo una vez.</h1>
  <article v-click="1"><strong>Qué es</strong><span>Instrucciones y documentos reutilizables.</span></article>
  <article v-click="2"><strong>Ejemplo</strong><span>Responder a clientes: idioma, tono, qué no prometer.</span></article>
  <article v-click="3"><strong>Dónde</strong><span>Claude · Gemini · ChatGPT<small>Gratis en Claude y Gemini (+18) · En ChatGPT, solo planes de empresa</small></span></article>
</section>

<!--
1 min 30 s · Un consejo práctico para empezar mañana. Un ejemplo: un cliente alemán os pregunta por vuestras certificaciones. Si cada semana respondéis preguntas parecidas, no hace falta explicarle a la IA lo mismo cada vez.

[click] Una skill es como un procedimiento escrito para la IA: instrucciones, ejemplos de cómo lo hacéis y los documentos de referencia. Encapsula vuestro know-how para tareas repetitivas. Y se puede revisar y mejorar, como cualquier procedimiento.

[click] Ejemplo: en qué idioma responder, con qué tono, qué certificados tenéis y dónde están, y qué no se puede prometer nunca (plazos, precios). La IA prepara, una persona revisa.

[click] Hoy las tres grandes lo llaman igual: skills. Claude las permite en el plan gratuito (hay que activar «Code execution and file creation» en Settings > Capabilities y crearlas en Customize > Skills). Google ha sustituido los Gems por skills en cuentas personales de mayores de 18 años. Los Gems pasaron a solo lectura el 17 de noviembre de 2026 y desaparecen el 17 de diciembre. OpenAI ha retirado los GPTs personalizados (11 de diciembre de 2026); las skills personales son de planes Business, Enterprise y Edu. En el plan gratuito, lo más parecido son los Proyectos: instrucciones propias y hasta 5 archivos.

Aviso: esto cambia cada pocos meses. Es un buen ejemplo de ruido: hace un mes os habría hablado de Gems y GPTs. Lo importante es la idea, no el nombre.

Cuidado con los datos: lo que pongáis en una skill (documentos, ejemplos) lo lee el proveedor. Nada confidencial si no tenéis un plan de empresa con garantías.

Fuentes (comprobadas el 14 dic 2026):
Claude · https://support.claude.com/en/articles/12512180-use-skills-in-claude
Gemini · https://support.google.com/gemini/answer/18560919
ChatGPT GPTs · https://help.openai.com/en/articles/8554407-gpts-faq
ChatGPT Proyectos · https://help.openai.com/en/articles/10169521-projects-in-chatgpt
ChatGPT skills · https://help.openai.com/articles/20001256
-->

---
title: Bloque 2 · Datos
---

<section class="folio pilares activo-2">
  <div>Bloque 2</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?<br>¿Y tú con ella?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>GeoAI</strong><span>IA aplicada a mapas y datos geográficos</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Hemos visto para qué se puede usar. Todos esos usos tienen algo en común.
-->

---
title: Por qué empezar por los datos
clicks: 2
---

<section class="folio verbos">
  <div>Bloque 2 · Datos</div>
  <h1 style="font-size:4rem">¿Qué tienen en común con la IA?</h1>
  <ul class="razones">
    <li v-click="1">Basura entra, basura sale.</li>
    <li v-click="2">Sin contexto, se lo inventa.</li>
  </ul>
</section>

<!--
1 min 30 s · Todo lo que acabamos de ver, investigar casos, una certificación o un mercado, funciona porque le damos documentos y datos. Y lo mismo pasa con cualquier IA. Por eso empezamos por ahí.

La IA aprende de datos. Los modelos como ChatGPT existen porque se han entrenado con enormes cantidades de texto, seleccionado y depurado. Un ejemplo de aquí: para que las gafas de AR-Entomozoom (Hispatec y Tecnova) reconozcan plagas, tuvieron que crear una base de datos con más de 10.000 imágenes de cada insecto, en distintos estadios (ninfa, pupa, adulto). Y dentro de un invernadero no controlas la luz ni cómo está colocado el insecto. Es el trabajo que no se ve. (Reportaje de Canal Sur, junio de 2024: https://www.youtube.com/watch?v=4O5E20-eN_U, min 2:55.) Sin datos, y sin el trabajo de prepararlos, no habría IA.

[click] En informática se dice desde hace décadas: «garbage in, garbage out», basura entra, basura sale. Si los datos son malos, el resultado será malo, por muy avanzada que sea la IA.

Antes del clic, la broma: «¿Sabéis qué es lo que peor se le da decir a la IA generativa?». Pausa, deja que alguien conteste. «"No lo sé"».

[click] Y por eso: sin contexto, se lo inventa. En la IA generativa hay algo más que los datos: el contexto. Si le preguntas algo sin darle información (documentos, datos, para qué lo quieres), rellena los huecos con lo que le parece más probable, y lo dice con la misma seguridad que si fuera cierto. Por eso en la demo le dábamos fuentes: responde sobre ellas y te cita de dónde lo saca. Vamos a ver qué datos tenéis ya.
-->

---
title: ¿Qué datos generáis?
---

<section class="folio prompt">
  <div>Bloque 2 · Datos</div>
  <h1>Se generan ingentes datos<br>a diario  (¿ejemplos?)</h1>
  <i class="dado i-ph-dice-five" aria-hidden="true"></i>
</section>

<!--
1 min 30 s · 🎲 MOMENTO DADO. Si cuesta arrancar, da pistas: albaranes, pesadas, partes de trabajo, fotos del móvil, mensajes de WhatsApp, lecturas de contadores o rutas de una furgoneta.

Recoge dos respuestas. Pregunta a quien responda: «¿Dónde se guarda? ¿Alguien lo vuelve a mirar?».

No hace falta empezar comprando inteligencia artificial. Se puede empezar por identificar y ordenar los datos que ya tenemos.
-->

---
title: Formas del dato
clicks: 1
---

<section class="folio formas">
  <div>Bloque 2 · Datos</div>
  <h1>Los datos tienen muchas formas</h1>
  <ul>
    <li><i class="i-ph-table" aria-hidden="true"></i>Tablas<small>Pedidos, costes, pesadas</small></li>
    <li><i class="i-ph-file-text" aria-hidden="true"></i>Documentos<small>Mails, contratos, facturas</small></li>
    <li><i class="i-ph-image" aria-hidden="true"></i>Imágenes<small>Fotos, imágenes satélite</small></li>
    <li><i class="i-ph-chart-line-up" aria-hidden="true"></i>Series temporales<small>Agua, energía, temperatura</small></li>
    <li><i class="i-ph-microphone" aria-hidden="true"></i>Audio<small>Notas de campo dictadas</small></li>
    <li><i class="i-ph-polygon" aria-hidden="true"></i>Geometrías<small>Coordenadas, parcelas, rutas</small></li>
  </ul>
  <p v-click="1">La mayoría todos tienen un «dónde» y un «cuándo».</p>
</section>

<!--
1 min · Recorre los seis tipos rápidamente y no leas los ejemplos uno por uno.

[click] Lo geográfico no es un formato aparte. Un albarán tiene una dirección, una foto tiene coordenadas y una lectura de contador tiene una hora y un lugar. Esa componente espacial y temporal es la que nos permite cruzar fuentes distintas.
-->

---
title: Propios, públicos y de terceros
clicks: 3
---

<section class="folio local">
  <div>Bloque 2 · Datos</div>
  <h1>Fuentes de datos</h1>
  <article v-click="1"><strong>Propios</strong><span>Pedidos, partes, sensores, fotos<small>¿Quién los guarda y con qué permiso se pueden usar?</small></span></article>
  <article v-click="2"><strong>Públicos</strong><span>IGN, SIGPAC, AEMET, IFAPA, Copernicus, INE…<small>Revisad licencia, fecha y cobertura: Público ≠ gratuito ≠ abierto</small></span></article>
  <article v-click="3"><strong>De terceros</strong><span>Drones, imágenes comerciales, APIs<small>Acordad qué incluye, cuándo se actualiza y cuánto cuesta</small></span></article>
</section>

<!--
1 min 30 s · [click] Los datos propios suelen estar repartidos entre hojas de cálculo, PDF y el móvil de alguien.

[click] Hay mucha información pública que quizá no conocéis. Sin ir más lejos: el vídeo de la portada, El Ejido de 2014 a 2026, sale de imágenes de satélite públicas y gratuitas (World Imagery Wayback). Está todo en la página de recursos. Que sea pública no significa que se pueda reutilizar para cualquier fin.

[click] A veces compensa pagar a quien captura datos: empresas de drones, sensores o cartografía. Muchas están aquí en Almería.

Combinar fuentes puede generar un valor que ninguna tiene por separado. Vamos a verlo sobre el mapa.
-->

---
title: Ejemplo · Dónde están mis clientes
clicks: 4
---

<section class="folio socio">
  <div class="texto">
    <div>Bloque 2 · Datos · Ejemplo práctico <span class="idea-tag">Idea</span></div>
    <h1>¿Dónde están mis clientes?</h1>
    <ol>
      <li :class="{on: $clicks>=1}"><i class="i-ph-question" aria-hidden="true"></i><span><strong>La pregunta</strong>Quiero vender directo: cajas a domicilio o tienda en la finca. ¿Dónde?</span></li>
      <li :class="{on: $clicks>=2}"><i class="i-ph-stack" aria-hidden="true"></i><span><strong>Los datos</strong>Edad, renta y hogares por barrio</span></li>
      <li :class="{on: $clicks>=3}"><i class="i-ph-chat-circle-text" aria-hidden="true"></i><span><strong>La IA generativa</strong>Te ayuda a plantearlo, cruzar los datos y explicar el resultado</span></li>
      <li :class="{on: $clicks>=4}"><i class="i-ph-sneaker-move" aria-hidden="true"></i><span><strong>Tú</strong>Lo compruebas sobre el terreno antes de decidir</span></li>
    </ol>
  </div>
  <div class="capas">
    <div :class="{on: $clicks<=2}" class="hueco"><i class="i-ph-users-three" aria-hidden="true"></i><p><strong>Grupo de edad predominante</strong><span>Captura pendiente · Living Atlas</span></p></div>
    <div :class="{on: $clicks===3}" class="hueco"><i class="i-ph-coins" aria-hidden="true"></i><p><strong>Poder adquisitivo por habitante</strong><span>Captura pendiente · Living Atlas</span></p></div>
    <div :class="{on: $clicks===4}" class="hueco"><i class="i-ph-house-line" aria-hidden="true"></i><p><strong>Tamaño de los hogares</strong><span>Captura pendiente · Living Atlas</span></p></div>
  </div>
</section>

<!--
2 min · Un ejemplo que podéis hacer sin gran inversión, y que junta datos públicos con IA generativa. Es una idea, no un caso.

[click] La pregunta de negocio: quiero vender directamente al consumidor, con cajas a domicilio o una tienda en la finca. ¿Dónde hay más clientes potenciales?

[click] Los datos ya existen. Gratis: el Atlas de Distribución de Renta de los Hogares del INE da la renta por municipio, distrito y sección censal (el nivel de barrio), con datos de 2024 publicados en octubre de 2026. Y el padrón da la edad. Con licencia de ArcGIS, Living Atlas tiene capas ya preparadas para España: grupo de edad predominante, poder adquisitivo, tamaño de los hogares (fuente: Michael Bauer Research).

[click] La IA generativa no tiene los datos: os ayuda a usarlos. Descargáis la tabla del INE de los municipios de Almería, la subís al asistente y le preguntáis: «¿qué municipios a menos de 30 km de mi finca tienen más hogares y más renta?», «hazme un gráfico», «explícame qué significa esta columna». Y le pedís que os lleve la contraria: «¿qué me falta para decidir?».

[click] Y vosotros lo comprobáis sobre el terreno: hablad con gente, mirad la competencia. Los datos orientan; no deciden.

Ojo: los datos de renta son agregados por zona y vienen de Hacienda; no dicen nada de una persona concreta. No subáis al asistente datos personales de vuestros clientes.

Capas de Living Atlas (requieren suscripción a ArcGIS Online):
Predominant Age Group in Spain · https://www.arcgis.com/home/item.html?id=a41bdde5b6c2405384776a5315be8c03
Purchasing Power per Capita in Spain · https://www.arcgis.com/home/item.html?id=f641c6ddf2f8465d882e18e091dbe197 (se retira en diciembre de 2026)
Average Household Size and Total Households in Spain · https://www.arcgis.com/home/item.html?id=5b8ed9e4b7cf48e7954bcbe091a7af84
INE ADRH (gratis) · https://www.ine.es/experimental/atlas/experimental_atlas.htm · https://www.ine.es/dyngs/Prensa/ADRH2023.htm
-->

---
title: Bloque 3 · GeoAI
---

<section class="folio pilares activo-3">
  <div>Bloque 3</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?<br>¿Y tú con ella?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>GeoAI</strong><span>IA aplicada a mapas y datos geográficos</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Ya sabemos qué datos tenemos y cuáles hay disponibles. ¿Qué podemos hacer con ellos?
-->

---
title: GeoAI
clicks: 2
---

<section class="folio geotabs">
  <div>Bloque 3 · GeoAI · Inteligencia artificial aplicada a datos y mapas geo</div>
  <ul class="pestanas"><li :class="{on: $clicks===0}"><i class="i-ph-chat-circle-text" aria-hidden="true"></i>Preguntar a un mapa</li><li :class="{on: $clicks===1}"><i class="i-ph-gas-pump" aria-hidden="true"></i>Buscador de gasolineras</li><li :class="{on: $clicks===2}"><i class="i-ph-arrows-left-right" aria-hidden="true"></i>Detectar cambios</li></ul>
  <div class="pantalla">
    <div :class="{on: $clicks===0}"><video v-if="$clicks===0" src="/capturas/esri-geoai-trigo.mp4" autoplay loop muted playsinline></video><p><strong>«¿Cuántos condados (~provincias) produjeron menos trigo en 2022 que en 2017?»</strong><span>Muéstralos en el mapa. Cual fue el que produjo más en 2022. Llévame allí. Qué diferencia hay con respecto a la media de 2022</span></p></div>
    <div :class="{on: $clicks===1}"><iframe v-if="$clicks===1" src="https://www.youtube-nocookie.com/embed/xode5ITR2XQ?autoplay=1&mute=1&rel=0" title="Buscador de gasolineras en España con chat #IA" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><p><strong>«Muéstrame todas las gasolineras de Almería capital en el mapa y en una tabla»</strong><span>Buscador de gasolineras de España · Datos públicos · Plantilla Data Explorer, sin programar · Hecho por mí</span></p></div>
    <div :class="{on: $clicks===2}"><video v-if="$clicks===2" src="/capturas/esri-geoai-cambios.mp4" autoplay loop muted playsinline></video><p><strong>Antes y después: identificar qué ha cambiado</strong><span>Imágenes de radar de un glaciar · Podrían ser las canteras de Macael ;P</span></p></div>
  </div>
  <footer>Vídeos: Esri, «What's new in geospatial AI» (noviembre de 2026) · Gasolineras: vídeo propio</footer>
</section>

<!--
4 min · Tres ejemplos de lo último en IA con mapas. No son de aquí ni todos de agricultura, pero son lo más nuevo y os ayudan a imaginar. Los he elegido porque se habla con el mapa, en lenguaje cotidiano. Trabajo en Esri: os enseño lo que conozco, no os lo vendo. Hay herramientas parecidas de otros fabricantes y de código abierto.

Preguntar a un mapa: un mapa de producción de trigo de Estados Unidos entre 2017 y 2022. Se le pregunta «¿cuántos condados produjeron menos trigo en 2022 que en 2017?», «muéstramelos», «¿cuál produjo más?», «llévame allí», «¿cómo se compara con la media nacional?». Imaginadlo con las superficies de cultivo de Almería o con las entradas de vuestra cooperativa. Está en beta.

[click] Sin programar: este lo he hecho yo con datos públicos de las gasolineras de España y una plantilla que convierte un mapa en una aplicación con la que se conversa. Sin escribir código. En el vídeo le pido las gasolineras de Almería capital en el mapa y en una tabla; también se le puede preguntar la más barata cerca de aquí o dónde está más cara y responde con una tabla y la marca en el mapa. Imaginadlo con vuestros puntos de venta, almacenes o clientes. La plantilla está en beta.

App · https://arcgis-devlabs.maps.arcgis.com/apps/instant/dataexplorer/index.html?appid=b6c441daf6c6480f96b53fae793fd9b2
Vídeo · https://www.youtube.com/watch?v=xode5ITR2XQ (necesita conexión a internet en la sala)

[click] Detectar cambios: compara imágenes de dos fechas y señala lo que ha cambiado, no píxel a píxel sino por su significado. El ejemplo son glaciares con radar; aquí podrían ser invernaderos nuevos o abandonados, o daños tras una DANA o un temporal.

Ojo: todo esto requiere licencias de ArcGIS, y lo que está en beta puede cambiar. Lo importante no es la herramienta, sino la idea: preguntarle a los datos en vuestro idioma. Y lo de siempre: la respuesta hay que comprobarla.

Fuente · https://www.esri.com/arcgis-blog/products/arcgis/geoai/whats-new-in-geospatial-ai-november-2026
-->

---
title: Recurso · Datos abiertos
clicks: 1
---

<section class="folio recurso">
  <div class="texto">
    <div>Bloque 3 · Recurso</div>
    <h1>Algunos datos<br>Por si queréis jugar.</h1>
    <p class="sub">Un mapa con datos públicos de Almería, gratis y sin registrarse.</p>
    <ul>
      <li><i class="i-ph-drop" aria-hidden="true"></i>Nitratos en el agua</li>
      <li><i class="i-ph-plant" aria-hidden="true"></i>Parcelas y cultivos (SIGPAC)</li>
      <li><i class="i-ph-map-trifold" aria-hidden="true"></i>Usos del suelo y satélite</li>
      <li><i class="i-ph-users-three" aria-hidden="true"></i>Población y comercios</li>
    </ul>
    <p class="remate" v-click="1">Con estos datos + los vuestros + IA imagina lo que podríais hacer... 🤔</p>
    <a class="abrir" href="https://www.arcgis.com/apps/mapviewer/index.html?webmap=c3cde22e6d2d48429c5910499bae041b" target="_blank"><i class="i-ph-arrow-square-out" aria-hidden="true"></i>Abrir el mapa</a>
  </div>
  <figure>
    <img src="/capturas/mapa-datos-abiertos.jpg" alt="Mapa de Almería con puntos de control de nitratos en verde, amarillo y rojo; los rojos se concentran en la costa">
    <figcaption>Nitratos en aguas subterráneas, 2024 · MITECO</figcaption>
  </figure>
</section>

<!--
1 min · Os dejo un recurso. He reunido en un mapa datos públicos que se pueden abrir sin cuenta: nitratos en el agua, zonas de uso sostenible de fitosanitarios, parcelas de Catastro, recintos SIGPAC y cultivo declarado, usos del suelo (SIOSE y Sentinel-2 año a año), población por sección censal y comercios de OpenStreetMap.

Al abrirlo se ve la capa de nitratos: verde bajo, amarillo medio, rojo alto. Es lo que dicen los datos públicos; no lo interpreto más allá.

[click] Esto conecta con el buscador de gasolineras: con estos datos y los vuestros (clientes, fincas, almacenes) se puede montar una app parecida a la que se le pregunta en lenguaje normal. Y lo de siempre: revisad la licencia de cada capa antes de reutilizarla.

Mapa · https://www.arcgis.com/apps/mapviewer/index.html?webmap=c3cde22e6d2d48429c5910499bae041b
Fuentes: MITECO (nitratos, ZUSF), Catastro (INSPIRE), FEGA (SIGPAC), IGN (SIOSE), INE (censo 2025, publicado por Esri España), OpenStreetMap, Copernicus Sentinel-2 y Esri/Impact Observatory.
-->

---
title: Bloque 4 · Criterio
---

<section class="folio pilares activo-4">
  <div>Bloque 4</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?<br>¿Y tú con ella?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>GeoAI</strong><span>IA aplicada a mapas y datos geográficos</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Y ahora, lo que hace que todo esto funcione: el criterio.
-->

---
title: ¿Qué os frena?
---

<section class="folio prompt">
  <div>Bloque 4 · Criterio</div>
  <h1>¿Hay algo que os<br>frene u os inquiete<br>a la hora de usar IA?</h1>
  <i class="dado i-ph-dice-five" aria-hidden="true"></i>
</section>

<!--
1 min 30 s · 🎲 MOMENTO DADO. Recoge dos o tres respuestas. Respuestas probables: privacidad, no fiarse de lo que dice, no saber por dónde empezar, el coste o el miedo a equivocarse.

Conecta cada respuesta con una de las cuatro precauciones de la siguiente diapositiva. Si alguien plantea algo que no tiene respuesta fácil, dilo y recógelo para el café.
-->

---
title: Cuatro precauciones
clicks: 4
---

<section class="folio formas precauciones">
  <div>Bloque 4 · Criterio</div>
  <h1>Experimentar con cabeza</h1>
  <ul>
    <li v-click="1"><i class="i-ph-lock-key" aria-hidden="true"></i>Privacidad<small>Mucho cuidado con dónde envías los datos personales, y/o sensibles</small></li>
    <li v-click="2"><i class="i-ph-shield-check" aria-hidden="true"></i>Permisos<small>Da los mínimos privilegios posibles (a correos, PC, etc). Prueba en entornos seguros</small></li>
    <li v-click="3"><i class="i-ph-check-circle" aria-hidden="true"></i>Verificación<small>Desconfía proporcionalmente a la importancia. La IA se equivoca (aunque sea convincente)</small></li>
    <li v-click="4"><i class="i-ph-handshake" aria-hidden="true"></i>Profesionales<small>Prototipa tus ideas, pero confían en profesionales para las cosas serias</small></li>
  </ul>
</section>

<!--
2 min · No es una clase de derecho ni un mensaje de miedo.

[click] RGPD y confidencialidad: antes de introducir datos de clientes, empleados o información comercial, evaluad al proveedor y sus condiciones. Un proveedor extranjero no es automáticamente ilegal.

[click] Seguridad: cuanto más puede hacer un agente, más hay que limitar lo que puede tocar y más hay que supervisarlo.

[click] Fiabilidad: comprobad las fuentes y los resultados con otro método.

[click] Para lo que afecta a clientes, a la seguridad alimentaria o a decisiones agronómicas, contad con profesionales. Que podamos hacer algo nosotros mismos no significa que debamos hacerlo sin ayuda. Antes de invertir: problema claro, datos adecuados, prueba de bajo riesgo y medición frente a la alternativa de siempre. Es no «poner el carro delante del caballo», como dijo Federico Bert (IICA) en un seminario con Hispatec: incorporar tecnología por incorporarla, sin un fin concreto (https://www.youtube.com/watch?v=D2gF4VY9U8o, min 34:35).
-->

---
title: Lo que nos llevamos
clicks: 4
---

<section class="folio imita llevamos2">
  <header>
    <div>Resumen</div>
    <h1>Lo que nos llevamos</h1>
  </header>
  <figure><Cuerpo :on="$clicks>=1 ? 'percibir pensar comunicar actuar' : ''" /></figure>
  <ol>
    <li :class="{activa: $clicks===1, borrosa: $clicks<1}"><i class="i-ph-compass" aria-hidden="true"></i><strong>Un mapa mental</strong><span>La IA percibe, piensa, comunica y actúa. Buscad por ahí lo que os interese.</span></li>
    <li :class="{activa: $clicks===2, borrosa: $clicks<2}"><i class="i-ph-lightning" aria-hidden="true"></i><strong>Úsala ya, a tu favor</strong><span>Potencia lo que ya sabes hacer: investigar, redactar, analizar, aprender.</span></li>
    <li :class="{activa: $clicks===3, borrosa: $clicks<3}"><i class="i-ph-database" aria-hidden="true"></i><strong>Los datos, primero</strong><span>Los tuyos y los públicos. Ordena antes de automatizar.</span></li>
    <li :class="{activa: $clicks===4, borrosa: $clicks<4}"><i class="i-ph-scales" aria-hidden="true"></i><strong>Criterio</strong><span>Fórmate, verifica y rodéate de profesionales en los que confíes.</span></li>
  </ol>
</section>

<!--
1 min · Di lo que has dicho, con el muñeco del principio: es el ancla.

[click] Un mapa mental. La IA intenta imitar capacidades humanas: percibir, pensar, comunicar y actuar. Cuando oigáis hablar de una herramienta nueva, preguntaos cuál de ellas imita, y cuando busquéis una solución, buscad por ahí.

[click] Úsala ya, a tu favor. No hace falta una gran inversión: con un asistente podéis investigar, preparar una reunión, redactar o aprender a vuestro nivel. Y lo que hacéis bien, enseñádselo una vez (skills).

[click] Los datos, primero. Sin datos no hay IA, y basura entra, basura sale. Mirad lo que ya tenéis y lo que es público (el mapa que os dejo). Y una frase que escuché a un grupo de productores de CREA, en Argentina: «Si el proceso es caótico, lo único que vamos a hacer con la IA es acelerar el caos. Primero pulimos el proceso y después automatizamos». (CREA Región SudOeste, «IA en el agro», min 31 y 1:26:47: https://www.youtube.com/watch?v=wZer8aPnRLY)

[click] Criterio. Lo del principio: para que no os la cuelen, ni los titulares ni la propia IA. Formarse, verificar en proporción a lo que nos jugamos, y tener cerca a profesionales en los que confiar.
-->
---
title: Vuelta al ruido
---

<section class="folio prompt criterio">
  <div>Volviendo al principio</div>
  <h1>Ninguna IA sustituye<br>a las personas<br>en las que confías.</h1>
</section>

<!--
30 s · Cierra el círculo del inicio. Al principio hablamos de titulares que asustan o prometen demasiado. Formarse ayuda, pero lo que más ayuda es tener cerca a gente con criterio: alguien que sepa de agronomía, alguien que sepa de datos, alguien que sepa de derecho. Personas que se respetan profesionalmente y se dicen las cosas claras.

Por eso me gustaría que hoy no fuera solo una charla.
-->

---
title: Sigamos conversando
---

<section class="folio cover final cierre">
  <div class="texto">
    <h1>¿Qué problema te gustaría resolver?</h1>
    <p class="cafe"><i class="i-ph-coffee" aria-hidden="true"></i>Tomemos un café y lo hablamos.</p>
    <p class="lema">Compartir conocimiento · Explorar ideas · Aprender juntos</p>
    <footer>Raúl Jiménez Ortega</footer>
  </div>
  <a class="qr" href="https://links.rauljimenez.info/" target="_blank">
    <img src="/qr-links.svg" alt="Código QR a links.rauljimenez.info">
    <strong>rauljimenez.info</strong>
  </a>
  <small>El Ejido, 2026 · World Imagery Wayback © Esri</small>
</section>

<!--
1 min 30 s · Me encantaría conocer mejor los retos y las experiencias del sector agroalimentario almeriense. Si tenéis una necesidad, una idea o simplemente curiosidad, tomemos un café. Me interesa especialmente juntar a gente del campo y de la tecnología para que se conozcan.

Preguntas para llevarse: ¿qué información os gustaría tener y no tenéis? ¿Qué datos recogéis pero no aprovecháis? ¿Qué decisión os gustaría mejorar?

La imagen de fondo es la de la portada, ya en 2026: cerramos donde empezamos.

QR · https://links.rauljimenez.info/ (ahí están el contacto y los recursos). Deja el QR unos segundos en pantalla para que lo escaneen.

Enlaza con la ponencia de George Mandalin si encaja: el turismo y el comercio también son territorio y datos.
-->
