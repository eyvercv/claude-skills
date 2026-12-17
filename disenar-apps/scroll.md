# Página que se cuenta al bajar

Para una portada de lanzamiento, una campaña o una marca que quiera una experiencia al hacer scroll. Una app, un panel o una web de uso diario **no** la necesitan. Resumen adaptado de [scroll-craft](https://github.com/nateherkai/scroll-craft) (Nate Herk, [MIT](licencias/scroll-craft-MIT.txt)); las piezas con código están en `mengto`.

## Antes de escribir código

1. **La curva de lo que se siente**: una línea por sección, primero la emoción y después qué la causa. Dos secciones seguidas con la misma emoción: sobra una.
2. **Un solo momento cumbre.** Se lleva el mejor material, el tramo de scroll más largo y una sección tranquila justo antes.
3. **La frase que alguien le diría a un amigo**: «es la web donde ___». Si el hueco lo llena el nombre de un efecto, no hay idea.
4. **Un gesto propio**, programado para esta página. Cambiar el color de un efecto conocido no cuenta.

## Qué hace el scroll en cada sección

| Recurso | Qué pasa | Para | Cuidado |
|---|---|---|---|
| Rebobinar | El scroll adelanta un video | Abrir | 2,2-3 pantallas de alto, dos como máximo; codifica con muchos cuadros clave (`-g 6`) o irá a tirones |
| Fijar | La pantalla se queda y cambian las frases | Argumentar | Desde 1,2 pantallas; los textos se solapan un 15 %, nunca un hueco vacío |
| Descubrir | Una cortina revela otro estado | Antes y después | `clip-path`, no tamaño |
| Desplazar de lado | El contenido va en horizontal | Opciones, catálogo | Cada pieza se detiene entera |
| Capas | Fondo, objeto y primer plano a distinta velocidad | Portada con fondo | El titular, siempre legible |
| Nada | Se lee | Detalles, precios | Es lo que más hace falta |

- Al menos cuatro recursos distintos en una página larga, y nunca el mismo dos veces seguidas.
- El video que se rebobina avanza durante **todo** el tiempo que se ve, también al entrar y salir; si no, parece una página rota. Su posición persigue al scroll con suavidad (0,18 por cuadro).
- El final se cierra y se sostiene: no se apaga hasta volverse un pie de página.

## Lo que delata una plantilla

Flecha o ratón que dice «baja», contadores `01 / 06`, una etiqueta pequeña encima de cada título, todo centrado, texto con degradado, cifras inventadas, texto dibujado dentro de una imagen.

## Comprobar

- [ ] Capturas de cada sección en 6 posiciones de scroll, en 1280 y 390: los fallos viven entre dos estados.
- [ ] Contraste medido sobre el cuadro más claro que pasa por debajo del texto.
- [ ] Con movimiento reducido se lee todo, sin fijar ni rebobinar.
- [ ] Bájala de corrido y escribe una palabra por sección. Si no coincide con la curva, cambia la página.
- [ ] Un iPhone real si hay video: Chrome sin ventana no reproduce sus fallos. Si no lo probaste, dilo.
