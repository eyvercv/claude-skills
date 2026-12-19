# 52 principios de diseño

Resumen propio, aplicado a interfaces, de [52 Design Principles](https://rpdc.xiaohongshu.com/52-design-principles) de RPDC (equipo de diseño de Xiaohongshu). La página no indica licencia: aquí solo hay paráfrasis y la idea de cada principio, no su texto ni sus ilustraciones. Casi todos vienen de *Universal Principles of Design* (Lidwell, Holden y Butler), Norman, Nielsen y la Gestalt.

Úsala de dos formas: al **plantear** una pantalla, lee la sección que toque; al **revisar**, recorre la lista del final. Cada principio lleva su límite: ninguno es ley.

## 1. Qué construir (alcance)

| Principio | Regla | Límite |
|---|---|---|
| Pareto | El 20 % de las funciones da el 80 % del uso: identifícalo y dale el sitio principal. | Sirve para analizar lo que existe (datos, competencia); al planificar aún no sabes cuál es ese 20 %. |
| Coste-beneficio | Una función entra solo si su beneficio supera su coste (de hacerla, de mantenerla y de complicar la pantalla). | Depende de quién mida; lo emocional o social no se cuantifica bien. |
| Coste de la flexibilidad | Cuantas más cosas hace, peor hace cada una (navaja suiza). | Atajos invisibles para expertos sin estorbar al novato (Nielsen). |
| Función desbordada (*feature creep*) | Las funciones se acumulan solas; fija un punto de parada. | — |
| Navaja de Ockham | Entre soluciones que cumplen igual, la más simple. | No es minimalismo a toda costa: solo entre opciones equivalentes. |
| La forma sigue a la función | Primero qué hace; la decoración después. | — |
| Satisfacción suficiente (*satisficing*) | Resuelve bien ya y mejora después; el óptimo cuesta más de lo que da. El usuario también se conforma con lo «suficiente». | En lo crítico (pagos, datos, seguridad) sí se busca lo mejor. |
| Ley de Tesler | La complejidad no desaparece, se mueve: que la cargue el sistema, no el usuario. | — |
| Basura entra, basura sale | Valida y guía la entrada (formatos, ejemplos, límites) porque la salida depende de ella. | — |
| Diseñado por comité | Muchas voces sin dueño dan un camello. Un responsable decide. | Si no hay prisa y el error sale caro, el consenso compensa. |
| No inventado aquí | No rechaces una solución por venir de fuera: usa el componente, la librería o el patrón probado. | Ocurre sin darse cuenta: pregúntate si lo descartas por mérito. |
| Convergencia | Problemas iguales dan soluciones iguales; para diferenciarte, cambia el planteamiento, no el color. | A veces converger es lo correcto (convenciones). |

## 2. Percepción (Gestalt y composición)

| Principio | Regla | Límite |
|---|---|---|
| Proximidad | Lo relacionado, cerca; lo distinto, lejos. Es la herramienta de agrupar más barata. | — |
| Conexión uniforme | Una línea o un fondo común agrupa más fuerte que la cercanía; útil con mucha información. | No encierres todo en tarjetas. |
| Destino común | Lo que se mueve igual (dirección, velocidad) se lee como un grupo: anima juntos los elementos que van juntos. | — |
| Continuidad | El ojo sigue líneas y ejes: alinea los módulos relacionados en una línea visible o implícita. | — |
| Pregnancia (*Prägnanz*) | Se percibe la forma más simple posible: iconos y siluetas sencillos se entienden antes. | — |
| Figura-fondo | Lo importante debe ser figura clara sobre un fondo que no compita (diálogos, capas, foco). | — |
| Alineación | Todo se alinea a algo: rejilla, borde o eje. Da unidad y estabilidad. | — |
| Contraste | Diferencia (tamaño, peso, color) solo lo que importa más. | Demasiados contrastes = ningún foco. |
| Constancia | Se reconoce lo conocido aunque cambie de tamaño, luz o color: mantén reconocibles logo, iconos y controles en claro, oscuro y tamaños. | — |
| Diagrama de Gutenberg | Con contenido uniforme el ojo empieza arriba a la izquierda y termina abajo a la derecha: ahí van inicio y llamada a la acción. | Una imagen o título fuerte rompe el recorrido; en árabe o hebreo se invierte; los usuarios saltan carruseles. |
| *Horror vacui* | Hay públicos que quieren densidad y otros aire. | Aire para lo premium; densidad para herramientas de trabajo y datos. |
| Relación señal-ruido | Quita todo lo que no informa: bordes, sombras, etiquetas y adornos redundantes. | — |

## 3. Interacción y cognición

| Principio | Regla | Límite |
|---|---|---|
| Ley de Fitts | Objetivos grandes y cercanos se alcanzan antes y con menos errores: la acción principal grande y junto a donde está el dedo o el cursor; mínimo 44×44. | Crece en logaritmo: pasado un tamaño, agrandar ya no ayuda. |
| Ley de Hick | Más opciones, decisión más lenta (RT = a + b·log₂n): agrupa y jerarquiza menús y navegación. | No aplica a tareas de leer y pensar, ni a listas que el usuario ya conoce (escanear no se ralentiza). |
| Ley de Miller | La memoria corta guarda pocos bloques (7±2; hoy se estima ~4): trocea códigos y teléfonos, no pidas recordar entre pantallas. | No es un tope de elementos por menú; va de memoria, no de vista. |
| Umbral de Doherty | Responde en menos de 400 ms; si no, da señal inmediata (estado pulsado, esqueleto, progreso) o actualización optimista. | — |
| Divulgación progresiva | Muestra lo básico y deja lo avanzado a un paso (más opciones, pasos, detalles). | No escondas lo que la mayoría usa. |
| Capas (*layering*) | Agrupa la información en niveles que se puedan abrir o cerrar. | — |
| Modularidad | Divide en piezas independientes (componentes, secciones) que se prueban y cambian solas. | — |
| Cinco perchas | Solo hay cinco formas de ordenar información: categoría, tiempo, lugar, alfabeto y magnitud. Elige la que sirva a la tarea. | — |
| Pirámide invertida | Lo más importante primero: títulos, avisos, correos y vacíos dicen la conclusión en la primera línea. | — |
| Correspondencia (*mapping*) | El control se parece, se coloca y se mueve como lo que controla (deslizador horizontal para un valor que crece a la derecha). | El significado de colores y gestos cambia con la cultura. |
| Modelo mental | Diseña según lo que el usuario espera por otras apps y por el mundo real (carrito, papelera, tirar para recargar). | Basado en investigación, no copiando a ciegas. |
| Coherencia | Lo mismo se ve y se comporta igual en toda la app y como en las apps que ya conoce (Nielsen). | Un sistema crece: se rompe con motivo y luego se normaliza. |
| Efecto de interferencia | Lo que contradice el hábito ralentiza y causa errores (rojo para «seguir», botón principal cambiando de lado). | Respeta convenciones de color e iconos. |
| Restricción | Impide el error antes de que ocurra: desactiva lo que no se puede, limita el formato del campo, usa selectores en vez de texto libre. | — |
| Tolerancia al error (*forgiveness*) | Todo se puede deshacer; previene el error con restricciones y visibilidad. | — |
| Confirmación | Pide confirmar solo lo destructivo o irreversible, con texto corto que diga qué pasa. | Si aparece a menudo, se acepta sin leer: mejor deshacer. Nunca `confirm()` del navegador. |
| Bucle de retroalimentación | Cada acción produce una respuesta visible; el resultado alimenta la siguiente acción (progreso, rachas, sugerencias). | — |
| Línea de deseo | Observa por dónde van de verdad los usuarios (analítica, grabaciones) y pavimenta ese camino. | No todos los atajos se aceptan: seguridad o legalidad mandan. |
| Distribución normal | Diseña para la mayoría del centro de la curva, sin dejar fuera a los extremos (accesibilidad, datos enormes). | La cola larga también suma: nichos con necesidades propias. |
| Jerarquía de necesidades | Funciona → es fiable → es útil → se domina → permite crear. No pulas lo de arriba si falla lo de abajo. | Las necesidades se solapan; no es una escalera estricta. |

## 4. Memoria, emoción y percepción del valor

| Principio | Regla | Límite |
|---|---|---|
| Superioridad de la imagen | Una imagen se recuerda más que el texto: usa ilustración o captura real en vacíos, onboarding y marketing. | Solo con atención; no sustituye a una etiqueta clara. |
| Profundidad de procesamiento | Lo que se entiende a fondo se recuerda: deja que el usuario haga algo con lo aprendido (onboarding interactivo). | — |
| Mera exposición | Lo visto a menudo gusta más: repite marca, color y patrones con constancia. | Lo que molesta desde el principio empeora; el exceso cansa. |
| Efecto Zeigarnik | Lo incompleto se recuerda: barras de progreso, perfiles al 80 %, borradores pendientes. | — |
| Efecto IKEA | Lo que uno configura o construye lo valora más: personalización, plantillas propias. | — |
| Encuadre (*framing*) | La forma de decirlo cambia la decisión («95 % sin fallos» frente a «5 % de fallos»). | Sin manipular: nada de patrones oscuros. |
| Efecto expectativa | Lo que se promete condiciona cómo se vive: textos y estados que fijen expectativas reales. | — |
| Flujo | Sin interrupciones, dificultad a la altura del usuario y respuesta inmediata, se entra en concentración. | Flujo no es adicción: el usuario avanza, no queda atrapado. |

## Revisión rápida antes de entregar

1. ¿Lo principal (Pareto) es lo más grande, cercano y contrastado (Fitts, contraste)?
2. ¿Hay más opciones de las necesarias a la vista (Hick, divulgación progresiva, señal-ruido)?
3. ¿Se agrupa por cercanía y alineación antes que por cajas (proximidad, alineación, conexión uniforme)?
4. ¿Responde en menos de 400 ms o da señal inmediata (Doherty, retroalimentación)?
5. ¿Se puede deshacer y se impide el error antes de confirmar (tolerancia, restricción, confirmación)?
6. ¿Funciona como el usuario espera y como el resto de la app (modelo mental, coherencia, interferencia)?
7. ¿La complejidad la carga el sistema (Tesler, basura entra)?
8. ¿Sobra alguna función o adorno (Ockham, coste-beneficio, *feature creep*)?
