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
  <footer>Raúl Jiménez Ortega <span>Principal Product Engineer · Esri</span></footer>
  <small>Poniente almeriense · Ortofoto PNOA © IGN</small>
</section>

<!--
1 min · Presentación personal. «¿Reconocéis la zona? Es el entorno de El Ejido. Yo trabajo con lo que se ve desde arriba. Muchos de vosotros sabéis lo que ocurre debajo de esos plásticos».

Soy Raúl Jiménez Ortega, ingeniero informático. Trabajo en Esri con datos geográficos e inteligencia artificial. Cuando me enseñan una tabla, suelo preguntar dónde ocurrió cada cosa. Hoy quiero enseñaros por qué. Para interpretar lo que pasa en una finca o una central voy a necesitar vuestra experiencia.

Vamos a seguir un pedido, abrir un mapa del Poniente y probar qué preguntas podemos responder con IA. Al final me gustaría escuchar las vuestras.
-->

---
title: Antes de decir que sí
clicks: 2
---

<section class="folio prompt">
  <div>Un pedido de tomates · Caso hipotético</div>
  <h1>«¿Me lo entregas<br>mañana a las ocho?»</h1>
  <p v-click="1">¿A quién llamaríais antes de decir que sí?</p>
  <p v-click="2" class="follow">¿Qué dato le pediríais?</p>
</section>

<!--
2 min · Si tienes un tomate, enséñalo. «Es última hora de la tarde. Un cliente habitual quiere ampliar el pedido para mañana. Si le digo que sí y fallo, le dejo sin producto. Si digo que no y podía servirlo, pierdo la venta».

[click] Deja cinco segundos de silencio. Recoge una respuesta de alguien que trabaje en la empresa y otra de quien esté estudiando o en prácticas. Si cuesta arrancar, ofrece dos opciones, la finca o el transportista. ¿Alguien llamaría al proveedor de cajas?

[click] Busca una respuesta concreta. Si dicen «al almacén», pregunta qué cifra necesitan y de cuándo. Recuerda una respuesta para el ejercicio de los horarios. Quien tenga otra actividad puede pensar en el último compromiso que adquirió con información incompleta.
-->

---
title: El viaje del pedido
clicks: 3
---

<section class="folio journey">
  <div>El viaje del tomate · Caso hipotético</div>
  <h1>¿Quién tiene el dato?</h1>
  <ol>
    <li>Finca<span v-click="1">Kilos previstos</span></li>
    <li>Central<span v-click="2">Cajas listas</span></li>
    <li>Transporte<span v-click="3">Hora de salida</span></li>
    <li>Cliente<span v-click="3">Hora de recepción</span></li>
  </ol>
</section>

<!--
2 min · Pide que levanten la mano quienes trabajan, estudian o quieren trabajar en cada etapa. ¿Quién presta servicio a varias de ellas?

[click] Podemos predecir cuántos kilos entrarán usando entregas de campañas anteriores. ¿Cómo comprobar si el modelo mejora la previsión de quien conoce la finca? Guarda ambas estimaciones antes de pesar la cosecha y compara los errores durante varias semanas.

[click] Clasificar por calibre cambia cuántas cajas cumplen el pedido. La industria auxiliar también condiciona la respuesta. ¿Hay envases? ¿Hay una parada de mantenimiento? Una cámara toma imágenes. Para saber cómo clasifica el sistema, pregunta al fabricante qué reglas aplica o con qué ejemplos aprendió.

[click] El transportista sabe cuándo sale. El cliente sabe cuándo recibe. Para aprender de los retrasos necesitaremos las dos horas. ¿Cuánto de esto tiene que ver con ChatGPT?
-->

---
title: Dos casos de Almería
clicks: 2
---

<section class="folio local">
  <div>IA en Almería</div>
  <h1>¿Qué se ha probado?</h1>
  <article v-click="1"><strong>En la finca</strong><span>Contar frutos con cámaras<small>Grodi · Ensayo presentado en Las Palmerillas</small></span></article>
  <article v-click="2"><strong>En la central</strong><span>Planificar la producción<small>CASI y CIT COEXPHAL · Proyecto de I+D anunciado en 2026</small></span></article>
</section>

<!--
2 min 30 s · La IA ya se usaba para reconocer patrones y hacer predicciones antes de que conversáramos con ChatGPT. Veamos dos preguntas distintas que se están trabajando aquí.

[click] Grodi describe un robot, Vega 11, que recorre el invernadero sobre raíles y toma imágenes. En Las Palmerillas se presentaron pruebas de recuento en tomate y pimiento. ¿Qué ocurre si una hoja tapa un tomate o si sale en dos fotos? Pediría un recuento manual de contraste. Contar frutos tampoco equivale a saber qué kilos se podrán expedir mañana.

[click] CASI anunció un proyecto coordinado por CIT COEXPHAL con participación de Seyte para conectar el control de producción con su sistema de gestión y utilizar IA. Incluye la planificación de tareas. ¿Qué pediríais para evaluar el proyecto? Podríamos comparar los pedidos completados a tiempo en semanas de carga parecida. Es una propuesta de evaluación. La noticia anuncia objetivos y no acredita ahorros.

Grodi · https://groditech.com/soluciones-invernadero/
Ensayo · https://www.hortidaily.es/article/9851498/muestran-avances-en-fertirriego-control-de-plagas-y-estimacion-de-cosechas/
CASI · https://www.casi.es/casi-y-cit-coexphal-lideran-proyecto-de-id-con-inteligencia-artificial-para-la-optimizacion-y-sostenibilidad-en-centros-hortofruticolas/
-->

---
title: Tres formas de usar la IA
clicks: 3
---

<section class="folio prompt local">
  <div>IA generativa · Volvemos a nuestro pedido</div>
  <h1>El camión se retrasa.</h1>
  <article v-click="1"><strong>Explorar</strong><span>¿Qué opciones tenemos?</span></article>
  <article v-click="2"><strong>Pedir ayuda</strong><span>Redacta un aviso para el cliente.</span></article>
  <article v-click="3"><strong>Delegar</strong><span>Envía el aviso.</span></article>
</section>

<!--
2 min 30 s · Imaginad que el conductor acaba de llamar. ¿Qué podemos hacer con un asistente que entiende lenguaje cotidiano? Si José ha tratado la delegación, enlaza con una idea concreta que haya dicho.

[click] Empecemos con un encargo ficticio. «Dame tres alternativas si el camión no llega a las ocho. ¿Qué necesito confirmar para cada una?». Pregunta a la sala qué alternativa descartarían por experiencia.

[click] «Redacta un aviso breve. Deja en blanco la nueva hora hasta que la confirme el transportista». Una persona revisa el contenido y el destinatario. ¿A quién le parece útil hasta aquí?

[click] ¿Quién le dejaría enviarlo? Para actuar necesita una integración y permisos. ¿Qué pasa si el aviso llega a otro cliente? Incluso al explorar importa qué datos compartimos. Hoy haremos pruebas con información pública o inventada. Antes necesitamos saber qué ocurrió de verdad con ese camión.
-->

---
title: Reconstruir un retraso
clicks: 3
---

<section class="folio clockline">
  <div>Datos del negocio · Pedido 42 · Ejemplo ficticio</div>
  <h1>¿Dónde se perdió el tiempo?</h1>
  <ol>
    <li>06:30<span>Pedido listo</span></li>
    <li v-click="2">07:20<span>Sale el camión</span></li>
    <li>08:10<span>Entrega</span></li>
  </ol>
  <p v-if="$clicks === 1">¿Duró el viaje 100 minutos?</p>
  <p v-click="3">50 min de espera y 50 min de trayecto.</p>
</section>

<!--
3 min 30 s · Entrega prevista a las ocho. El almacén registra «listo» a las 06:30. El cliente firma a las 08:10. Volvamos a la respuesta que nos dio la sala. ¿Podemos explicar ya los diez minutos de retraso?

[click] Por parejas, dedicad veinte segundos a decidir si llamaríais al transportista para reclamar y qué dato pediríais primero. Escucha dos respuestas. Los cien minutos miden el intervalo entre preparación y entrega. ¿Qué falta?

[click] El registro de salida del muelle marca las 07:20. ¿Cuánto tiempo pasó antes de salir? ¿Y en carretera? Para cruzar fuentes necesitamos identificar el mismo pedido, comprobar la fecha y saber qué significa cada hora.

[click] Cincuenta minutos en cada tramo. No sabemos si la espera estaba prevista. Pide la hora de carga acordada y el recorrido habitual antes de atribuir la causa. Si entrenamos un modelo con «listo» como si fuera «salida», ¿qué duración va a predecir? En vuestra empresa, ¿hay dos personas que usan la misma palabra para momentos distintos?
-->

---
title: De un pedido a toda la campaña
clicks: 3
---

<section class="folio local">
  <div>Datos del negocio · Ejercicio en sala</div>
  <h1>¿Pasa cada semana?</h1>
  <article v-click="1"><strong>Reunir</strong><span>Pedido, salida y entrega<small>Almacén, registro del muelle y albarán firmado</small></span></article>
  <article v-click="2"><strong>Comprobar</strong><span>¿Qué viajes faltan?<small>Si solo guardamos reclamaciones, solo vemos una parte.</small></span></article>
  <article v-click="3"><strong>Comparar</strong><span>¿En qué rutas y turnos se repite?</span></article>
</section>

<!--
3 min 30 s · Invita a elegir una tarea propia que se repita cada semana. En una empresa auxiliar podría ser una visita de mantenimiento. ¿Qué tendríais que guardar a partir de mañana para detectar un patrón?

[click] Dibujad mentalmente una fila por entrega. Anotad identificador, hora prometida y real, origen y destino. Una firma puede estar en un PDF, la salida en una hoja de cálculo y el recorrido en un GPS. ¿Qué ocurre si un pedido sale en dos camiones? Quizá haga falta identificar también el viaje.

[click] Pregunta quién registra también las entregas puntuales. Revisa duplicados, horas ausentes, fechas al cruzar medianoche y si «entregado» significa llegada o fin de descarga. ¿Se parece una semana de campaña alta a otra de poca actividad?

[click] Con una tabla podemos comparar cuántas entregas se retrasan de cada cien por ruta y turno. Un asistente podría sugerir cómo agruparlas. Para validar el cálculo, reconstruid varios pedidos a mano y comprobad el denominador. Dos rutas de longitud parecida pueden tener accesos muy distintos. Vamos al mapa.
-->

---
title: ¿Cerca de la finca o de la A-7?
clicks: 2
---

<section class="mapstage">
  <Poniente :step="$clicks" />
  <div class="mapCaption" v-if="$clicks !== 1">{{ $clicks === 0 ? 'Nueva central · ¿Cerca de las fincas o de la A-7?' : '¿Qué acceso comprobaríais con el transportista?' }}</div>
</section>

<!--
3 min · Supuesto para debatir. Si ampliáramos la actividad con una nueva central, ¿buscaríais primero junto a las fincas o junto a una salida de la autovía? Voto a mano alzada. Localiza El Ejido y los invernaderos. Esta ortofoto del Plan Nacional de Ortofotografía Aérea es una fotografía corregida para usarla como mapa.

[click] Superpón la red viaria. Amplía un enlace de la A-7 al sur de El Ejido y pide que alguien siga un posible acceso. Acabamos de usar un sistema de información geográfica, o SIG. Relaciona información que comparte un lugar. Para mostrar estas dos capas bastan las coordenadas.

[click] ¿Alguien cambia de opinión? La proximidad a la carretera no garantiza una entrada para camiones. Faltan viajes reales, restricciones, suelo disponible y suministros. Volvamos a la vista general con el botón de inicio. Si quisiéramos localizar todos los invernaderos, ¿quién dibujaría cada cubierta?

Fuentes · https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web y https://www.ign.es/web/ide-area-nodo-ide-ign
Sin conexión, vuelve a la portada y pregunta qué accesos habría que verificar. Salta después a la figura local de la siguiente diapositiva.
-->

---
title: Qué ve el satélite y qué infiere la IA
clicks: 3
---

<section class="folio geo">
  <div>GeoAI · Almería · Imágenes de 2022 · Estudio de 2026</div>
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
3 min · Esta figura de un equipo de la Universidad de Zhejiang corresponde a otra vista de Almería. La imagen de Sentinel-2 es de 2022. ¿Dónde termina una cubierta y empieza la siguiente? Señala una zona dudosa.

[click] El equipo entrenó un modelo para reconstruir detalles a partir de imágenes de satélite. La imagen parece más nítida. Pregunta si eso significa que el satélite captó todos esos detalles. Parte de lo que vemos es una inferencia aprendida.

[click] El amarillo indica las zonas que el sistema identifica como invernaderos. Es una investigación publicada en 2026. La imagen no permite saber qué se cultiva debajo ni si las cubiertas siguen hoy ahí. El resultado podría convertirse en otra capa del mapa. Eso es un ejemplo de IA aplicada a datos geográficos, o GeoAI.

[click] ¿Cómo lo contrastamos? Revisar una muestra con imágenes independientes de la misma época. Para una decisión de hoy, comprobar además el estado actual. Otro uso de la IA sería predecir retrasos a partir de lugares, horas y viajes previos. Y un asistente conversacional podría ayudarnos a formular una consulta. Son tareas diferentes.

Fuente · https://www.mdpi.com/2072-4292/18/18/3108 · https://creativecommons.org/licenses/by/4.0/
-->

---
title: Fuentes para una decisión
clicks: 3
---

<section class="folio prompt local">
  <div>Fuentes de información</div>
  <h1>¿Qué datos nos faltan?</h1>
  <article v-click="1"><strong>Propios</strong><span>Pedidos, horarios y recorridos</span></article>
  <article v-click="2"><strong>Públicos</strong><span>Ortofotos y carreteras del IGN</span></article>
  <article v-click="3"><strong>De terceros</strong><span>Accesos verificados para camiones</span></article>
</section>

<!--
2 min · Recupera la pregunta inicial. ¿Podemos prometer las ocho? ¿Qué información buscaríais primero?

[click] Podemos empezar con las horas de los viajes que ya hemos hecho. ¿Quién las guarda y con qué permiso podemos usarlas? Para practicar, usemos el pedido ficticio.

[click] Hemos visto dos servicios públicos del Instituto Geográfico Nacional y del Sistema Cartográfico Nacional. Antes de reutilizar datos, revisad su fecha, cobertura, licencia y condiciones de acceso.

[click] Podríamos pedir al transportista que verifique un acceso o encargar un estudio. Acordar qué incluye, cuándo se revisó y cuánto cuesta. No tenemos que comprar nada para el siguiente ejercicio. Vamos a pedirle a un asistente que analice datos ficticios y a comprobar si distingue la espera del trayecto.
-->
