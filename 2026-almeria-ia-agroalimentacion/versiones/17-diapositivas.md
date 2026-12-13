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
35 s · «¿Reconocéis la zona? Estamos mirando El Ejido desde arriba».

Soy Raúl Jiménez, ingeniero informático. Trabajo en Esri con mapas, datos e inteligencia artificial. Mi especialidad es la tecnología. Para entender el campo cuento con vosotros. Muchos de vosotros conocéis mucho mejor que yo lo que pasa bajo esos plásticos. Sigamos un tomate desde la finca hasta el cliente. Veremos qué datos genera ese viaje, qué añade un mapa y qué podemos probar con IA.
-->

---
title: ¿Qué se cultiva bajo el plástico?
clicks: 1
---

<section class="folio evidence">
  <div>Poniente almeriense · Universidad de Almería</div>
  <h1>¿Dónde están<br>los tomates?</h1>
  <p v-click="1">En rojo, los invernaderos con tomate en otoño de 2013.</p>
  <img src="/casos/poniente.png" alt="Mapa de referencia del estudio. Los invernaderos con tomate aparecen en rojo." />
  <small>Aguilar et al. (2015) · Fig. 2 · CC BY 4.0</small>
</section>

<!--
45 s · ¿Qué os ha llamado la atención en la portada? Desde arriba se ven los invernaderos. ¿Alguien se atreve a decir qué hay debajo? Este segundo mapa es de otra fecha y otra extensión.

[click] Aquí sí lo sabemos. El equipo de la Universidad de Almería y sus colaboradores reunieron datos de referencia de 694 invernaderos. En 2015 publicaron cómo entrenaron un árbol de decisión para distinguir cuatro cultivos con imágenes de satélite de distintas fechas. Lo que veis es la referencia con la que contrastar las predicciones. El modelo tuvo más dificultades con pepino y berenjena. Es investigación, no un inventario actual.

Fuente y figura 2 · https://doi.org/10.3390/rs70607378 · https://creativecommons.org/licenses/by/4.0/
-->

---
title: ¿Qué decisión os toca tomar?
clicks: 1
---

<section class="folio prompt">
  <div>Un momento para pensar</div>
  <h1>¿Qué decisión tomáis<br>cada semana con<br>información a medias?</h1>
  <p v-click="1">Guardadla en mente hasta el final.</p>
</section>

<!--
45 s · Puede ser en vuestra empresa, en clase o en las prácticas. ¿Cuánto material pido? ¿A qué cliente visito primero? Deja cinco segundos de silencio. Si alguien se anima, recoge una respuesta y recuérdala para el cierre.

[click] Vamos a recorrer la cadena, a poner los datos en un mapa y a probar cómo trabajar con ellos. Al final me gustaría saber qué probaríais vosotros con vuestra decisión.
-->

---
title: El viaje de un tomate
clicks: 2
---

<section class="folio">
  <div>Un pedido para mañana · Caso hipotético</div>
  <h1>¿Llegarán los tomates<br>a tiempo?</h1>
  <p v-click="1">¿Cuántos kilos podremos recoger?</p>
  <p v-click="2" class="follow">¿A qué hora tendrá que salir el camión?</p>
</section>

<!--
55 s · Si tienes un tomate a mano, enséñalo. «Nos acaba de entrar un pedido para mañana. ¿A quién llamaríais antes de confirmarlo?». Espera dos respuestas. Si hay estudiantes, invítales a imaginar que están en su primer día de prácticas.

[click] Empecemos por la finca. ¿Quién nos puede decir qué cantidad está lista para recoger?

[click] Y ahora pensemos en quien coordina los envíos. Entre ambas llamadas, ¿qué podría fallar en la central?
-->

---
title: De la finca al cliente
clicks: 1
---

<section class="folio journey">
  <div>El viaje de un tomate</div>
  <h1>¿Quién tiene el dato?</h1>
  <ol>
    <li>Finca<span v-click="1">Kilos previstos</span></li>
    <li>Central<span v-click="1">Cajas listas</span></li>
    <li>Transporte<span v-click="1">Hora de llegada</span></li>
    <li>Cliente<span v-click="1">Cajas recibidas</span></li>
  </ol>
</section>

<!--
45 s · Haced un gesto cuando lleguemos a vuestro trabajo o al que os gustaría dedicaros. ¿Quién está en el campo? ¿Y en el almacén, el transporte o la venta? ¿Quién da servicio a varias de estas personas?

[click] Cada cual tiene una pieza. Imaginad que tenemos tomates suficientes pero falta el envase que pide el cliente. ¿A quién se nos ha olvidado llamar? A la empresa de envases. La industria auxiliar también decide si el pedido sale.
-->

---
title: Contar en el invernadero
clicks: 1
---

<section class="folio prompt field">
  <div>Finca e industria auxiliar · Grodi</div>
  <h1>¿Cómo contaríais<br>los frutos de todo<br>un invernadero?</h1>
  <p v-click="1">Vega 11 recorre el cultivo sobre raíles y toma imágenes.</p>
</section>

<!--
55 s · ¿Contaríais planta por planta o tomaríais una muestra? Escucha una idea antes de avanzar.

[click] Grodi fabrica un robot que lleva cámaras por encima del cultivo. El movimiento lo hace la máquina. Reconocer frutos en las fotos es la tarea de visión artificial. En una jornada en Las Palmerillas, en El Ejido, se presentaron ensayos de recuento en tomate y pimiento. No extrapoles las cifras del ensayo a otras fincas. ¿Qué pasa cuando una hoja tapa el fruto?

Producto · https://groditech.com/soluciones-invernadero/
Ensayo · https://www.hortidaily.es/article/9851498/muestran-avances-en-fertirriego-control-de-plagas-y-estimacion-de-cosechas/
-->

---
title: Contar dos veces
clicks: 1
---

<section class="folio count">
  <div>Otro estudio · Visión artificial · 2019</div>
  <h1>¿Cuántos tomates veis?</h1>
  <img src="/casos/tomate-017.png" alt="Dos tomates con tres círculos azules de detección superpuestos" />
  <p v-click="1">Dos tomates.<br>Tres detecciones.</p>
  <small>Liu, Mao y Kim (2019) · Fig. 17 · CC BY 4.0</small>
</section>

<!--
45 s · Esta imagen procede de una investigación distinta, sin relación con Grodi. ¿Dos o tres? Pedid que levanten dos o tres dedos. Cada círculo azul marca lo que el algoritmo interpretó como un tomate.

[click] Uno de los frutos se contó de más. Es un falso positivo. Antes de usar el resultado, comprobaría una muestra a mano. ¿Y puede ocurrir al revés?

Fuente y figura 17 · https://doi.org/10.3390/s19092023 · https://creativecommons.org/licenses/by/4.0/
-->

---
title: Cuando un tomate tapa a otro
clicks: 1
---

<section class="folio missed">
  <div>Visión artificial · Liu, Mao y Kim (2019)</div>
  <h1>¿Y cuál se ha perdido?</h1>
  <div class="samples">
    <img src="/casos/tomate-016.png" alt="Dos ejemplos de detección de tomates superpuestos. A la derecha falta una detección." />
  </div>
  <p v-click="1">En la foto de la derecha hay un tercer fruto detrás.</p>
  <small>Fig. 16a · Detalle · CC BY 4.0</small>
</section>

<!--
30 s · Mirad la foto de la derecha, arriba a la derecha.

[click] El fruto que asoma por detrás se quedó fuera del recuento. Si probamos un sistema solo con frutos separados, ¿qué vamos a aprender de cómo funciona en nuestra finca?

Fuente y figura 16a · https://doi.org/10.3390/s19092023 · https://creativecommons.org/licenses/by/4.0/
-->

---
title: IA antes de ChatGPT
clicks: 1
---

<section class="folio">
  <div>Finca · Predicción · Caso hipotético</div>
  <h1>¿Cuántos kilos<br>llegarán mañana?</h1>
  <p v-click="1">Una predicción que podemos comprobar al pesar la cosecha.</p>
</section>

<!--
50 s · Contar frutos y anticipar kilos son tareas distintas. La IA ya se utilizaba antes de ChatGPT, como acabamos de ver en el ejemplo de 2019. Pensemos en una central que guarda los kilos recibidos cada día por finca y campaña. Un modelo podría aprender de esas entradas y de las condiciones de cultivo para estimar las de mañana. Es un ejemplo hipotético.

[click] ¿Cómo sabríamos si aporta algo? Compararíamos sus errores durante varias semanas con los de una regla sencilla, como usar los kilos de ayer. Una báscula registra el peso. La predicción es otra tarea.
-->

---
title: La central de El Alquián
clicks: 1
---

<section class="folio prompt">
  <div>Central · CASI · El Alquián · 2016</div>
  <h1>Una máquina mira<br>cada tomate desde<br>varios ángulos.</h1>
  <p v-click="1">¿Eso basta para decir que usa IA?</p>
</section>

<!--
50 s · En 2016 CASI anunció la puesta en marcha de una planta con calibradores que combinaban imágenes de un tomate desde varios ángulos para detectar imperfecciones. La cooperativa también describe el registro de calibre, origen y pedido.

[click] ¿Qué le preguntaríais al fabricante? Por ejemplo, si el sistema aplica reglas fijas o ha aprendido de ejemplos. La nota confirma visión 3D y automatización. Deja abierta la técnica de clasificación. Volvamos a nuestro pedido. El cliente acaba de llamar para preguntar por su pedido.

Fuente · https://www.casi.es/casi-pone-en-marcha-un-moderno-centro-de-confeccion-de-tomate/
-->

---
title: El pedido sale de la central
clicks: 1
---

<section class="folio">
  <div>Expedición · Caso hipotético</div>
  <h1>«Aquí pone que<br>ya está listo».</h1>
  <p v-click="1">¿Listo para cargar o en camino?</p>
</section>

<!--
40 s · ¿Qué contestaríais al cliente si en vuestra pantalla pone «listo»? Deja que dos personas expliquen qué entienden por esa palabra.

[click] El almacén ha cerrado el palé. El conductor todavía espera en el muelle. ¿Qué hora conviene guardar para que el próximo turno sepa qué ha pasado? La salida real del camión. Si confundimos la hora de preparación con la de salida, incluso un buen modelo aprenderá de una duración equivocada.
-->

---
title: IA generativa
clicks: 1
---

<section class="folio prompt">
  <div>Transporte y cliente · IA generativa · Caso hipotético</div>
  <h1>El pedido se retrasa.<br>¿Qué le digo al cliente?</h1>
  <p v-click="1">«Redacta un aviso breve. Deja en blanco la nueva hora de entrega hasta que la confirme el transportista».</p>
</section>

<!--
50 s · Cambiamos de tarea. Podemos conversar con un asistente para preparar el mensaje. Para ensayar, inventemos el pedido y omitamos los datos del cliente.

[click] Pide que alguien revise el borrador. ¿Quién debería confirmar la hora? ¿Le daríais al asistente permiso para enviarlo?
-->

---
title: Tres formas de usar la IA
clicks: 2
---

<section class="folio levels">
  <div>¿Qué responsabilidad le damos?</div>
  <h1>Explorar.</h1>
  <h1 v-click="1">Pedir ayuda.</h1>
  <h1 v-click="2">Delegar.</h1>
</section>

<!--
55 s · Podemos explorar posibles causas de un retraso con datos ficticios. Este es el terreno en el que vamos a experimentar hoy.

[click] Podemos pedir un borrador y revisarlo.

[click] O podríamos autorizar el envío. ¿Qué pasaría si se equivoca de destinatario? Los permisos y las consecuencias cambian. Incluso al explorar importa qué información compartimos.
-->

---
title: La dimensión geográfica
clicks: 1
---

<section class="folio">
  <div>Los datos del negocio</div>
  <h1>Dos fincas.<br>La misma cosecha.</h1>
  <p v-click="1">¿Tardará lo mismo en llegar a la central?</p>
</section>

<!--
35 s · Volvamos al camión. Imaginad dos fincas que entregan los mismos kilos. ¿Qué tendría que aparecer en nuestra tabla de entradas para entender las diferencias?

[click] El origen, el destino y la hora nos permiten relacionar los registros con otras fuentes. Un sistema de información geográfica, o SIG, sirve para reunir y analizar datos según dónde están. Vamos a probarlo cambiando una decisión de escala.
-->

---
title: Una nueva central
clicks: 1
---

<section class="folio dilemma">
  <div>Caso hipotético · El Ejido</div>
  <h1>¿Dónde abriríamos una<br>central de manipulado?</h1>
  <p v-click="1">¿Cerca de las fincas o cerca de la A-7?</p>
</section>

<!--
30 s · Imaginad que tenemos que recibir hortalizas de varias fincas, prepararlas y enviarlas en camión. ¿Qué miraríais primero?

[click] Votemos a mano alzada. ¿Quién priorizaría el viaje de entrada? ¿Y la salida? Quizá haya una zona que cumpla ambas condiciones. Acepta una tercera opción. Es un supuesto para debatir, no una inversión anunciada.
-->

---
title: El Ejido y la A-7
clicks: 1
---

<Poniente :step="$clicks" />

<!--
75 s · Empezamos con una ortofoto, una fotografía aérea corregida para usarla como mapa. Localiza el núcleo urbano de El Ejido y los invernaderos. ¿Dónde buscaríais un emplazamiento?

[click] Añade la red viaria. Sigue la A-7 al sur del núcleo y amplía un enlace. ¿Podría llegar un tráiler desde la finca hasta aquí? La cercanía en línea recta no nos da tiempos ni garantiza accesos. Pregunta si alguien cambia de opinión.

El mapa combina dos capas sin IA. Para comparar alternativas necesitaríamos fincas y volúmenes del negocio, parcelas disponibles, itinerarios y restricciones. Habría que comprobar también los suministros.

Usa el interruptor Carreteras, la rueda y el botón de inicio. Si no hay conexión, vuelve a la portada para señalar los invernaderos y pregunta qué información falta.

Fuentes del IGN y del Sistema Cartográfico Nacional · https://pnoa.ign.es/pnoa-imagen/visualizadores-y-servicios-web y https://www.ign.es/web/ide-area-nodo-ide-ign
-->

---
title: Qué preguntar a la IA
clicks: 1
---

<section class="folio prompt">
  <div>Una pregunta para la IA</div>
  <h1>¿Qué nos falta<br>para decidir?</h1>
  <p v-click="1">«Prepara una lista de preguntas para el transportista y los agricultores. ¿Cómo comprobaríamos cada respuesta?»</p>
</section>

<!--
35 s · El mapa nos ha dado contexto. ¿Qué le pediríais ahora a un asistente?

[click] Esta es una propuesta de consulta, no una respuesta generada. Démosle primero el contexto de la central. Por ejemplo, si pregunta cuánto tarda el camión, podemos comparar sus sugerencias con los registros de viajes en campaña.

Acabamos de combinar dos capas. Si quisiéramos identificar invernaderos en miles de imágenes, ¿cómo podría ayudarnos la IA? Esa pregunta abre el bloque de GeoAI.
-->
