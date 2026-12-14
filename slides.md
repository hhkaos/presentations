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

<section class="folio cover">
  <h1>IA aplicada a la<br>agroalimentación</h1>
  <footer>Raúl Jiménez Ortega</footer>
  <small>Poniente almeriense · Ortofoto PNOA © IGN</small>
</section>

<!--
30 s · No te presentes todavía. Deja la portada en silencio un par de segundos.

«¿Reconocéis la zona?». Espera a que alguien diga El Ejido o el Poniente. «Exacto. Luego volveremos aquí. Antes quiero saber quién hay en la sala».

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

Esto te sirve para ajustar el nivel. Si casi nadie lo usa, en las demos pasa más despacio por los conceptos básicos.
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
    <h1>Datos, mapas e IA</h1>
    <ol class="ruta" v-click="1">
      <li>Ing. Informático</li><li>Autónomo</li><li>Startups</li><li>Pymes</li><li>Esri</li>
    </ol>
    <p class="nota" v-click="2">Esri: producimos software que usan cientos de miles de organizaciones para almacenar, procesar, analizar y visualizar datos geolocalizados<br>5.500 empleados · Más de 100 países</p>
    <article v-click="3"><strong>IA generativa</strong><span>Uso intensivo desde 2023 · formo a compañeros en Esri · charlas en California y Frankfurt</span></article>
    <article v-click="4"><strong>Agritech</strong><span>Como responsable de innovación en Esri España, colaboré con empresas del sector como Hispatec, oSIGris o ASAJA</span></article>
    <article v-click="5"><strong>Vuestro terreno</strong><span>El sector agroalimentario. No soy especialista en agronomía: eso lo ponéis vosotros.</span></article>
    <footer v-click="6">rauljimenez.info</footer>
  </div>
</section>

<!--
1 min · Vivo aquí, en Almería, aunque trabajo en remoto para Estados Unidos.

[click] He tocado todos los palos: soy ingeniero informático, he trabajado como autónomo, en startups y dirigiendo equipos en pymes, así que conozco vuestra realidad desde dentro. Hoy trabajo en Esri. También hice un MBA, porque me interesa la tecnología cuando resuelve problemas de negocio.

[click] Esri hace software para trabajar con datos geográficos. Gancho: «¿Os acordáis del mapa del COVID de la Universidad Johns Hopkins, el que veíamos todos en 2020? Se hizo con nuestro software». Usaré herramientas de Esri porque las conozco bien, pero también datos públicos y herramientas de otras empresas. Esto no es una presentación comercial.

[click] En IA no tengo formación reglada. Llevo usando la IA generativa desde 2023, y de forma intensiva desde hace algo más de un año. Hoy formo a compañeros en Esri sobre cómo usarla y doy charlas sobre el tema en California y Frankfurt. Justo lo que os decía antes: me he tenido que formar por mi cuenta.

[click] Fui responsable de innovación en Esri España. Entre otras cosas gestionaba el programa de startups, y desde ese puesto tuve relación con empresas del sector que usaban datos para la agricultura de precisión, como Hispatec, aquí en Almería, oSIGris o ASAJA.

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
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>Herramientas</strong><span>IA, mapas y pruebas en directo</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
30 s · Cuatro pasos. Primero, dónde se usa ya la IA en el sector y cómo investigarlo vosotros mismos. Después, los datos: los vuestros y los que están a vuestra disposición. Luego, las herramientas: la IA de siempre, los mapas y la IA generativa, con pruebas en directo. Por último, el criterio: cómo experimentar sin riesgos innecesarios.

Esta imagen volverá a aparecer para que sepamos en qué punto estamos.
-->

---
title: Bloque 1 · Capacidades
---

<section class="folio pilares activo-1">
  <div>Bloque 1</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>Herramientas</strong><span>IA, mapas y pruebas en directo</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Empezamos por los casos.
-->

---
title: Un mapa, no un catálogo
clicks: 1
---

<section class="folio prompt">
  <div>Bloque 1 · Capacidades</div>
  <h1>No os traigo un catálogo<br>de casos. Os traigo un mapa.</h1>
  <p v-click="1">Para que cada uno busque lo que le interesa.</p>
</section>

<!--
30 s · Casos de uso hay cientos, están grabados en vídeo y caducan cada pocos meses. No tiene sentido repetirlos. Lo que os quiero dar es una forma de ordenarlos en la cabeza.

[click] Y después, una herramienta para investigar por vuestra cuenta lo que os interese.
-->

---
title: Lo que la IA imita
clicks: 7
---

<section class="folio cuerpo" :class="{pines: $clicks >= 7}">
  <div>Bloque 1 · Capacidades · Casos de Almería</div>
  <h1>La IA imita capacidades humanas.</h1>
  <ol>
    <li v-click="1"><p><span class="pin">Grodi · Vega 11<small>Cuenta frutos y estima madurez</small></span><span class="pin">AgriSens<small>Trampa que cuenta Tuta</small></span></p><b><i class="i-ph-eye"></i>Ver</b><p><span>AR-Entomozoom<small>Gafas que señalan plagas · Hispatec y Tecnova</small></span><span>Satélite<small>Detectar invernaderos · Bai et al. 2026</small></span></p></li>
    <li v-click="2"><p><span>Eurosol y Savian<small>Sensores de clima en Níjar</small></span></p><b><i class="i-ph-thermometer"></i>Sentir</b><p><span>Ikos<small>Sensores en la planta: clima y salinidad</small></span></p></li>
    <li v-click="3"><p><span class="pin">POMIX · Ikos<small>Avisa del riesgo de oídio</small></span><span>CASI y CIT COEXPHAL<small>Planificar la producción</small></span></p><b><i class="i-ph-brain"></i>Pensar</b><p><span>LIFE ACCLIMATE · UAL<small>Riego con modelos predictivos</small></span></p></li>
    <li v-click="4"><p><span>Hispatec · Margaret<small>Asistente por WhatsApp y voz</small></span></p><b><i class="i-ph-chat-circle-text"></i>Hablar</b><p><span>Agualytics<small>Asistente de plagas y enfermedades</small></span><span>ManyContacts<small>Atender clientes por WhatsApp con IA</small></span></p></li>
    <li v-click="5"><p><span>UAL · Pulverizador<small>Dosis según la planta, con IA y LiDAR</small></span></p><b><i class="i-ph-hand-grabbing"></i>Actuar</b><p><span>UAL · Robot recolector<small>Visión y brazo para tomate · Investigación</small></span></p></li>
    <li v-click="6" class="apagado"><p><span>Sin casos locales<small>Detección acústica: en investigación</small></span></p><b><i class="i-ph-ear"></i>Oír · Oler</b><p><span>Sin casos locales<small>Narices electrónicas: en investigación</small></span></p></li>
  </ol>
  <footer v-click="7"><i class="i-ph-map-pin"></i>Probado en Las Palmerillas (Cajamar), El Ejido</footer>
</section>

<!--
3 min · Esta es la idea que quiero que os llevéis: la IA intenta imitar capacidades humanas. Cuando os pregunten «¿para qué sirve la IA en el campo?», pensad en el cuerpo: ¿necesito ojos, sentidos, cabeza, voz o manos? Y todo lo que veis aquí está en Almería.

[click] VER. Es lo más maduro. Grodi: un robot que va sobre un raíl por el invernadero, fotografía cada planta y cuenta los frutos. En el piloto de Cajamar: 94 % de acierto contando tomates, 86 % en pimiento (las hojas tapan y la forma es irregular). AgriSens: una trampa adhesiva con cámara que cuenta capturas de Tuta. AR-Entomozoom: gafas de realidad aumentada que señalan las zonas con plaga (Hispatec y Tecnova, demostración en campo en 2024). Y desde el cielo: el estudio que veremos después, que detecta invernaderos en imágenes de satélite.

[click] SENTIR. Como la piel: temperatura, humedad, salinidad. Eurosol, en su finca de Níjar, con sensores de clima que intentan anticipar brotes de plagas (es I+D: «aún queda un largo camino», dicen ellos). Ikos, almeriense, con sensores pegados a la planta. Ojo: el sensor no es IA. La IA está en interpretar lo que mide.

[click] PENSAR: predecir, decidir, planificar. POMIX, de Ikos: con temperatura y humedad avisa de cuándo hay condiciones para el oídio; en el calabacín de Las Palmerillas, el aviso coincidió con la aparición real de la enfermedad. CASI y CIT COEXPHAL: IA para planificar el trabajo en las centrales (proyecto anunciado, sin resultados todavía). LIFE ACCLIMATE, coordinado por la UAL: modelos predictivos para el riego; su objetivo es ahorrar un 25 % de agua (objetivo, no resultado medido).

[click] HABLAR: el lenguaje, la IA generativa. Hispatec, de aquí, con Margaret: el agricultor manda una nota de voz por WhatsApp, se apunta en el cuaderno de campo y el plan de riego le vuelve por el mismo chat, sin abrir ninguna aplicación. Como dicen ellos, el lenguaje natural «es un acelerador en la adopción». Agualytics, asistente para diagnosticar plagas, premiado en Cajamar Innova Retos 2026. Y fuera del campo: ManyContacts, de David Lorenzo, almeriense, para que el equipo y agentes de IA atiendan juntos a los clientes por WhatsApp (sirve a una comercializadora o a una cooperativa igual que a cualquier empresa).

[click] ACTUAR: las manos. Lo más difícil. En la UAL hay un pulverizador que ajusta la dosis a la planta (probado en la finca UAL-Anecoop) y un robot que detecta y recolecta tomates (investigación).

[click] Y lo que falta. Oír y oler: hay investigación (narices electrónicas para la madurez, detección de insectos por el sonido), pero no he encontrado casos aquí. 🎲 «¿Dónde os gustaría tener unos ojos, una nariz o unas manos que no se cansan?».

[click] Y casi la mitad de lo que veis se ha probado aquí al lado: en Las Palmerillas, la estación experimental de Cajamar en El Ejido. No hay que irse a Silicon Valley.

Fuentes:
Living Labs Cajamar (Grodi, AgriSens, POMIX) · https://www.plataformatierra.es/innovacion/living-labs-cajamar-primeros-resultados-digitalizacion-invernadero
AR-Entomozoom · https://ar-entomozoom.com/
Biyectiva y UAL (alternativa para «Ver») · https://biyectiva.com/2026/07/23/sistema-de-ia-para-la-deteccion-autonoma-de-plagas-en-invernaderos-universidad-de-almeria/
Eurosol · https://www.fhalmeria.com/noticia-36825-28/eurosol-lidera-en-almeria-el-impulso-de-la-inteligencia-artificial-al-servicio-de-la-agricultura
Ikos · https://www.portalfruticola.com/noticias/2023/05/10/tecnologia-de-ultima-generacion-para-el-ahorro-de-agua
CASI · https://www.casi.es/casi-y-cit-coexphal-lideran-proyecto-de-id-con-inteligencia-artificial-para-la-optimizacion-y-sostenibilidad-en-centros-hortofruticolas/
LIFE ACCLIMATE · https://www.interempresas.net/Robotica/628758-LIFE-ACCLIMATE-resiliencia-ante-condiciones-cambiantes-provocadas-por-cambio-climatico.html
Hispatec Margaret · https://www.alimarket.es/alimentacion/noticia/408579/hispatec-avanza-en-la-aplicacion-de-la-ia-al-sector-agro-con-la-comercializacion-de-margaret-professional-assistant
Hispatec por WhatsApp · Seminario Redagrícola «Cómo incorporar la IA en tu empresa agrícola» (min 55:34) · https://www.youtube.com/watch?v=D2gF4VY9U8o
ManyContacts · https://www.manycontacts.com/ (origen almeriense: dato del ponente; la web no lo indica)
UAL pulverizador · https://ingmec.ual.es/ojs/index.php/RBVM25/article/download/20/24/285
UAL robot recolector · https://ingmec.ual.es/ojs/index.php/RBVM25/article/view/62
-->

---
title: Demo 1 · Investigar casos de uso
clicks: 1
---

<section class="folio demo">
  <div>Demo 1) Investigar con IA</div>
  <h1>Gemini Notebook</h1>
  <p><a href="https://notebook.google/">notebook.google</a></p>
  <div v-click="1">
  <p class="usos-intro">Algunos ejemplos, no una lista cerrada:</p>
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

Guion: «Así preparé yo esta parte de la charla». Enseña las fuentes cargadas (noticias, informes y webs públicas). Haz la pregunta en directo. Abre una cita y comprueba que dice lo que afirma la respuesta. Busca a propósito una afirmación sin respaldo o una cifra que convenga comprobar.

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
title: Bloque 2 · Datos
---

<section class="folio pilares activo-2">
  <div>Bloque 2</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>Herramientas</strong><span>IA, mapas y pruebas en directo</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Hemos visto para qué se puede usar. Todos esos usos tienen algo en común.
-->

---
title: Por qué empezar por los datos
clicks: 3
---

<section class="folio verbos">
  <div>Bloque 2 · Datos</div>
  <h1 style="font-size:4rem">¿Qué tienen en común con la IA?</h1>
  <ul class="razones">
    <li v-click="1">Sin datos, no hay IA.<small>AR-Entomozoom: más de 10.000 imágenes de cada insecto</small></li>
    <li v-click="2">Basura entra, basura sale.</li>
    <li v-click="3">Sin contexto, se lo inventa.</li>
  </ul>
</section>

<!--
1 min 30 s · Todo lo que acabamos de ver, investigar casos, una certificación o un mercado, funciona porque le damos documentos y datos. Y lo mismo pasa con cualquier IA. Por eso empezamos por ahí.

[click] La IA aprende de datos. Los modelos como ChatGPT existen porque se han entrenado con enormes cantidades de texto, seleccionado y depurado. Un ejemplo de aquí: para que las gafas de AR-Entomozoom (Hispatec y Tecnova) reconozcan plagas, tuvieron que crear una base de datos con más de 10.000 imágenes de cada insecto, en distintos estadios (ninfa, pupa, adulto). Y dentro de un invernadero no controlas la luz ni cómo está colocado el insecto. Es el trabajo que no se ve. (Reportaje de Canal Sur, junio de 2024: https://www.youtube.com/watch?v=4O5E20-eN_U, min 2:55.) Sin datos, y sin el trabajo de prepararlos, no habría IA.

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
  <h1>El dato tiene muchas formas</h1>
  <ul>
    <li><i class="i-ph-table" aria-hidden="true"></i>Tablas<small>Pedidos, costes, pesadas</small></li>
    <li><i class="i-ph-file-text" aria-hidden="true"></i>Documentos<small>Contratos, certificaciones</small></li>
    <li><i class="i-ph-image" aria-hidden="true"></i>Imágenes<small>Fotos, cámaras, ortofotos</small></li>
    <li><i class="i-ph-chart-line-up" aria-hidden="true"></i>Series temporales<small>Agua, energía, temperatura</small></li>
    <li><i class="i-ph-microphone" aria-hidden="true"></i>Audio<small>Notas de campo dictadas</small></li>
    <li><i class="i-ph-polygon" aria-hidden="true"></i>Geometrías<small>Parcelas, rutas, redes</small></li>
  </ul>
  <p v-click="1">Casi todos tienen un «dónde» y un «cuándo».</p>
</section>

<!--
1 min · Recorre los seis tipos rápidamente y no leas los ejemplos uno por uno.

[click] Lo geográfico no es un formato aparte. Un albarán tiene una dirección, una foto tiene coordenadas y una lectura de contador tiene una hora y un lugar. Esa componente espacial y temporal es la que nos permite cruzar fuentes distintas.
-->

---
title: Muchos datos no son buenos datos
clicks: 3
---

<section class="folio clockline">
  <div>Bloque 2 · Datos · Ejemplo ficticio</div>
  <h1>¿Por qué llegó tarde el pedido?</h1>
  <ol>
    <li>06:30<span>«Listo» en el almacén</span></li>
    <li v-click="2">07:20<span>Sale el camión</span></li>
    <li>08:10<span>Entrega (prevista a las 08:00)</span></li>
  </ol>
  <p v-if="$clicks === 1">¿Fueron 100 minutos de viaje?</p>
  <p v-click="3">50 min de espera + 50 min de trayecto.</p>
</section>

<!--
2 min 30 s · Ejemplo ficticio. Un pedido debía entregarse a las ocho. El almacén lo marca como «listo» a las 06:30 y el cliente firma a las 08:10.

[click] ¿Ha sido culpa del transportista? Escucha una o dos respuestas rápidas a mano alzada.

[click] El registro del muelle dice que el camión salió a las 07:20. Para cruzar las fuentes hay que identificar el mismo pedido y saber qué significa cada hora.

[click] Cincuenta minutos de espera y cincuenta de trayecto. Si entrenamos un modelo con «listo» como si fuera «salida», aprenderá un viaje que nunca existió.

Mensaje: tener muchos datos no significa tener buenos datos. La IA no compensa la falta de calidad ni sustituye el conocimiento del negocio. «¿En vuestra empresa hay dos personas que usan la misma palabra para momentos distintos?».
-->

---
title: Propios, públicos y de terceros
clicks: 3
---

<section class="folio local">
  <div>Bloque 2 · Datos</div>
  <h1>No todos los datos<br>tienen que ser tuyos</h1>
  <article v-click="1"><strong>Propios</strong><span>Pedidos, partes, sensores, fotos<small>¿Quién los guarda y con qué permiso se pueden usar?</small></span></article>
  <article v-click="2"><strong>Públicos</strong><span>IGN, SIGPAC, AEMET, IFAPA, Copernicus, INE…<small>Público ≠ gratuito ≠ abierto: revisad licencia, fecha y cobertura</small></span></article>
  <article v-click="3"><strong>De terceros</strong><span>Drones, imágenes comerciales, APIs<small>Acordad qué incluye, cuándo se actualiza y cuánto cuesta</small></span></article>
</section>

<!--
1 min 30 s · [click] Los datos propios suelen estar repartidos entre hojas de cálculo, PDF y el móvil de alguien.

[click] Hay mucha información pública que quizá no conocéis. Está todo en la página de recursos. Que sea pública no significa que se pueda reutilizar para cualquier fin.

[click] A veces compensa pagar a quien captura datos: empresas de drones, sensores o cartografía. Muchas están aquí en Almería.

Combinar fuentes puede generar un valor que ninguna tiene por separado. Vamos a verlo sobre el mapa.
-->

---
title: El mismo territorio, capas nuevas
clicks: 2
---

<section class="mapstage">
  <Poniente :step="$clicks" />
  <div class="mapCaption" v-if="$clicks !== 1">{{ $clicks === 0 ? 'Ortofoto del IGN · ¿Qué preguntas le haríais a este mapa?' : 'Cada capa responde a una pregunta. Juntas, a preguntas nuevas.' }}</div>
</section>

<!--
3 min · Volvemos a la portada, pero ahora es un mapa vivo. La ortofoto del PNOA es una fotografía aérea corregida para usarla como mapa. ¿Qué preguntas le haríais? Recoge una.

[click] Superpón la red viaria. Acabamos de usar un SIG, un sistema de información geográfica: una herramienta para organizar, relacionar y analizar información que tiene una localización. Pide que alguien busque una salida de la A-7.

[click] Ejemplos de preguntas que un SIG responde sin IA: dónde están mis clientes, cuáles están expuestos a un riesgo de inundación, qué hay cerca o cómo ordenar las visitas. Un cruce espacial o el cálculo de una ruta no necesitan inteligencia artificial.

Sin conexión: vuelve a la portada y describe las capas.

Fuentes · https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web y https://www.ign.es/web/ide-area-nodo-ide-ign
-->

---
title: Bloque 3 · Herramientas
---

<section class="folio pilares activo-3">
  <div>Bloque 3</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>Herramientas</strong><span>IA, mapas y pruebas en directo</span></li>
    <li><i class="i-ph-users-three" aria-hidden="true"></i><strong>Criterio</strong><span>Probar con cabeza y en buena compañía</span></li>
  </ol>
</section>

<!--
5 s · Ya sabemos qué datos tenemos y cuáles hay disponibles. ¿Qué podemos hacer con ellos?
-->

---
title: La IA no nació con ChatGPT
clicks: 4
---

<section class="folio verbos">
  <div>Bloque 3 · Herramientas</div>
  <h1>La IA no nació con ChatGPT</h1>
  <ul>
    <li v-click="1">Detectar</li>
    <li v-click="2">Clasificar</li>
    <li v-click="3">Predecir</li>
    <li v-click="4">Encontrar patrones</li>
  </ul>
</section>

<!--
1 min · Lleva años haciendo cosas con verbos sencillos.

[click] Detectar una plaga en una foto. [click] Clasificar los tomates por calibre o defectos. [click] Predecir los kilos que entrarán la semana que viene. [click] Encontrar patrones en los consumos de agua o en los retrasos.

Ojo: la IA no es lo mismo que los sensores, los robots, los mapas o la automatización. Se pueden combinar sin ser lo mismo.
-->

---
title: Qué ve el satélite y qué infiere la IA
clicks: 3
---

<section class="folio geo">
  <div>Bloque 3 · GeoAI · Almería · Imágenes de 2022 · Estudio de 2026</div>
  <h1>¿Dónde hay invernaderos?</h1>
  <figure>
    <div><i role="img" aria-label="Observación de Sentinel-2"></i>Satélite</div>
    <div v-click="1"><i role="img" aria-label="Detalle reconstruido por el modelo"></i>Reconstrucción</div>
    <div v-click="2"><i role="img" aria-label="Cubiertas detectadas en amarillo"></i>Detección</div>
  </figure>
  <p v-click="3">¿Qué comprobaríais sobre el terreno?</p>
  <small>Bai et al. (2026) · Fig. 16, detalles de la zona I · CC BY 4.0</small>
</section>

<!--
2 min 30 s · IA + SIG = GeoAI. Esta figura es de un equipo de la Universidad de Zhejiang y muestra una zona de Almería. La imagen de Sentinel-2 es de 2022.

[click] El modelo reconstruye detalles a partir de la imagen de satélite. Parece más nítida, pero parte de lo que vemos es una inferencia aprendida, no algo que el satélite captó.

[click] En amarillo, lo que el sistema identifica como invernaderos. El resultado puede convertirse en otra capa del mapa. No dice qué se cultiva debajo ni si las cubiertas siguen ahí hoy.

[click] ¿Cómo lo contrastamos? Con una muestra de imágenes independientes de la misma época y comprobando el estado actual. Para una empresa de riego o de plásticos, una capa así puede ser el punto de partida de un estudio de mercado.

Fuente · https://www.mdpi.com/2072-4292/18/18/3108 · https://creativecommons.org/licenses/by/4.0/
-->

---
title: Qué cambia con la IA generativa
clicks: 1
---

<section class="folio prompt">
  <div>Bloque 3 · IA generativa</div>
  <h1>Lo nuevo no es<br>lo que se puede hacer.</h1>
  <p v-click="1">Es quién puede hacerlo.</p>
</section>

<!--
1 min · Muchas de estas cosas ya se podían hacer, pero hacía falta saber programar o contratar a alguien. Ahora podemos pedirlas en lenguaje cotidiano: generar texto, imágenes o código, conversar con documentos y datos, investigar y prototipar.

[click] Las barreras bajan. Eso no convierte a nadie en experto: democratizar el acceso a la tecnología no es democratizar la experiencia profesional. La IA tradicional y la generativa conviven. Si José Saldaña ha hablado de esto esta mañana, enlaza aquí con alguna idea concreta suya.
-->

---
title: Explorar, asistir, delegar
clicks: 3
---

<section class="folio prompt local">
  <div>Bloque 3 · Tres formas de usar la IA · Ejemplo ficticio</div>
  <h1>Un cliente alemán<br>pide una certificación.</h1>
  <article v-click="1"><strong>Explorar</strong><span>¿Qué piden en Alemania?</span></article>
  <article v-click="2"><strong>Asistir</strong><span>Redacta la respuesta y la reviso.</span></article>
  <article v-click="3"><strong>Delegar</strong><span>Responde tú a sus correos.</span></article>
</section>

<!--
2 min · [click] Explorar: investigar, aprender, generar y cuestionar ideas. Mejor con información pública o inventada. Hay que comprobar las fuentes, porque la IA puede equivocarse.

[click] Asistir: redactar, resumir o preparar un presupuesto. Una persona revisa y valida el resultado antes de usarlo.

[click] Delegar: la IA actúa por nosotros con acceso al correo, a documentos o a sistemas. Pregunta a mano alzada: «¿Quién le dejaría responder?». Aquí los riesgos crecen: hacen falta permisos limitados, supervisión y, a veces, asesoramiento técnico y jurídico.

Las demos de hoy son del primer nivel: explorar.

Referencia · Decálogo de la AEPD sobre la delegación de tareas en asistentes: https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-un-decalogo-para-delegar-tareas-en-asistentes (pendiente de verificar)
-->

---
title: Skills
clicks: 3
---

<section class="folio prompt local">
  <div>Bloque 3 · Skills · Ejemplo ficticio</div>
  <h1>¿Lo haces cada semana?<br>Enséñaselo una vez.</h1>
  <article v-click="1"><strong>Qué es</strong><span>Instrucciones y documentos reutilizables.</span></article>
  <article v-click="2"><strong>Ejemplo</strong><span>Responder a clientes: idioma, tono, qué no prometer.</span></article>
  <article v-click="3"><strong>Dónde</strong><span>Claude · Gemini · ChatGPT<small>Gratis en Claude y Gemini (+18) · En ChatGPT, solo planes de empresa</small></span></article>
</section>

<!--
1 min 30 s · Volvemos al cliente alemán. Si cada semana respondéis preguntas parecidas, no hace falta explicarle a la IA lo mismo cada vez.

[click] Una skill es como un procedimiento escrito para la IA: instrucciones, ejemplos de cómo lo hacéis y los documentos de referencia. Encapsula vuestro know-how para tareas repetitivas. Y se puede revisar y mejorar, como cualquier procedimiento.

[click] Ejemplo: en qué idioma responder, con qué tono, qué certificados tenéis y dónde están, y qué no se puede prometer nunca (plazos, precios). Es «asistir»: la IA prepara, una persona revisa.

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
title: ¿Qué os gustaría llevaros?
---

<section class="folio prompt">
  <div>Antes de las demos</div>
  <h1>Si hoy pudierais llevaros<br>una sola cosa que probar,<br>¿qué sería?</h1>
  <i class="dado i-ph-dice-five" aria-hidden="true"></i>
</section>

<!--
30 s · 🎲 MOMENTO DADO, rápido: una o dos respuestas. Apúntalas mentalmente y, si encaja, conecta alguna con las demos o con el cierre.

Transición: «Vamos a probar dos cosas más con un mismo caso».
-->

---
title: El caso de las demos
---

<section class="folio prompt">
  <div>Experimentemos juntos · Caso ficticio</div>
  <h1>Una cooperativa quiere<br>vender cestas de verdura<br>directamente al consumidor.</h1>
  <p>¿Por dónde empezamos?</p>
</section>

<!--
30 s · ⚠️ PROVISIONAL. Caso, herramientas y orden pendientes de verificar.

Es un caso inventado, pero es una pregunta de negocio realista: abrir un canal corto de venta. Para investigar el mercado podríamos usar NotebookLM, como antes. Ahora vamos a buscar zonas y a explorar el territorio.
-->

---
title: Demo 2 · Preguntar a los datos de población
---

<section class="folio demo">
  <div>Demo 2 de 3 · 3 min</div>
  <h1>¿En qué zonas buscar clientes?</h1>
  <dl>
    <dt>Pregunta</dt><dd>Comparar hogares y población de varias zonas en lenguaje natural</dd>
    <dt>Herramienta</dt><dd>Asistente de IA conectado a servicios de localización (MCP)</dd>
    <dt>¿Lo puedes repetir?</dt><dd class="no">Demostración especializada: requiere una cuenta y configuración previa</dd>
  </dl>
</section>

<!--
3 min · ⚠️ PROVISIONAL. Pendiente: verificar qué datos demográficos hay para España, el acceso, el coste y la API key. Prepara una respuesta de referencia para validar el resultado.

Mensaje: el lenguaje natural da acceso a información especializada. Los datos demográficos generan hipótesis, no demanda real.
-->

---
title: Demo 3 · Conversar con un mapa
---

<section class="folio demo">
  <div>Demo 3 de 3 · 3 min</div>
  <h1>Conversar con un mapa</h1>
  <dl>
    <dt>Pregunta</dt><dd>¿Qué hay cerca? ¿Qué zonas cumplen varias condiciones?</dd>
    <dt>Herramienta</dt><dd>Mapa web de Almería con capas públicas y un asistente</dd>
    <dt>¿Lo puedes repetir?</dt><dd class="no">Inspiración: hacerlo en producción requiere profesionales</dd>
  </dl>
</section>

<!--
3 min · ⚠️ PROVISIONAL. Pendiente: elegir las capas, comprobar las capacidades del asistente (arcgis-assistant o Data Explorer), los permisos y si se puede compartir públicamente. Prepara capturas por si falla.

Mensaje: la misma pregunta se puede responder con un SIG convencional. Comprueba siempre la respuesta con un método independiente.
-->

---
title: Bloque 4 · Criterio
---

<section class="folio pilares activo-4">
  <div>Bloque 4</div>
  <ol>
    <li><i class="i-ph-person-arms-spread" aria-hidden="true"></i><strong>Capacidades</strong><span>¿Qué sabe hacer la IA?</span></li>
    <li><i class="i-ph-database" aria-hidden="true"></i><strong>Datos</strong><span>¿Qué tengo? ¿Qué hay disponible?</span></li>
    <li><i class="i-ph-map-trifold" aria-hidden="true"></i><strong>Herramientas</strong><span>IA, mapas y pruebas en directo</span></li>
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
  <h1>¿Qué es lo que más<br>os frena o inquieta<br>a la hora de usar IA?</h1>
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
    <li v-click="1"><i class="i-ph-lock-key" aria-hidden="true"></i>Privacidad<small>Nada de datos personales ni sensibles sin evaluar antes</small></li>
    <li v-click="2"><i class="i-ph-shield-check" aria-hidden="true"></i>Permisos<small>Cuidado con dar acceso a correo o sistemas</small></li>
    <li v-click="3"><i class="i-ph-check-circle" aria-hidden="true"></i>Verificación<small>Puede inventar o calcular mal</small></li>
    <li v-click="4"><i class="i-ph-handshake" aria-hidden="true"></i>Profesionales<small>Un prototipo no está listo para producción</small></li>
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

<section class="folio verbos llevamos">
  <div>Resumen</div>
  <h1>Lo que nos llevamos</h1>
  <ul>
    <li v-click="1">Empieza por tus datos.</li>
    <li v-click="2">Mira también los que no son tuyos.</li>
    <li v-click="3">Prueba poco, verifica mucho.</li>
    <li v-click="4">Ordena antes de automatizar.</li>
  </ul>
</section>

<!--
1 min · Di lo que has dicho.

[click] No hace falta empezar comprando IA. Identificad y ordenad lo que ya tenéis y aseguraos de que es bueno.

[click] Hay muchos datos públicos aprovechables, y el «dónde» y el «cuándo» permiten combinarlos.

[click] Experimentad con bajo riesgo, comprobad los resultados y medid el valor antes de automatizar nada crítico.

[click] Una frase que escuché a un grupo de productores de CREA, en Argentina: «Si el proceso es caótico, lo único que vamos a hacer con la IA es acelerar el caos. Primero pulimos el proceso y después automatizamos». Es «basura entra, basura sale» aplicado a la forma de trabajar. (CREA Región SudOeste, «IA en el agro», min 31 y 1:26:47: https://www.youtube.com/watch?v=wZer8aPnRLY)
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

<section class="folio cover final">
  <h1>¿Qué problema te gustaría resolver?</h1>
  <p>Compartir conocimiento · Explorar ideas · Aprender juntos</p>
  <footer>Raúl Jiménez Ortega <span>rauljimenez.info</span></footer>
  <small>Poniente almeriense · Ortofoto PNOA © IGN</small>
</section>

<!--
1 min 30 s · Me encantaría conocer mejor los retos y las experiencias del sector agroalimentario almeriense. Si tenéis una necesidad, una idea o simplemente curiosidad, tomemos un café. Me interesa especialmente juntar a gente del campo y de la tecnología para que se conozcan.

Preguntas para llevarse: ¿qué información os gustaría tener y no tenéis? ¿Qué datos recogéis pero no aprovecháis? ¿Qué decisión os gustaría mejorar?

QR: pendiente. Solo se añadirá cuando exista una página de recursos real en la web.

Enlaza con la ponencia de George Mandalin si encaja: el turismo y el comercio también son territorio y datos.
-->
