# Foco

**Referencia:** apertura de una app de comercio (22,7 s, horizontal, 30 fps, filmada de un monitor). **Gesto:** oscuridad con un solo foco de color que se mueve, y cada objeto se convierte en el siguiente.

**Ejemplo:** [foco.html](../ejemplos/foco.html) · [foco.mp4](../ejemplos/foco.mp4)

![Foco](../ejemplos/foco.webp)

## Cuándo
Presentar una app o una función con aire de evento: portada de web, inicio de una charla, lanzamiento.
No cuando la interfaz debe leerse entera ni con marcas claras y alegres.

## Valores
| | |
|---|---|
| Formato | 1920x1080 a 60 fps |
| Fondo | Negro verdoso `#050a05` y un foco radial `#8fe31b` que se apaga a transparente. Cambia el tono por el de la marca |
| Tipografía | Manrope 600-700, 120-170 px, tracking -.045em |
| Profundidad | Lo activo crece a 1,16 y se enfoca; lo demás baja a 0,86 con 3-10 px de desenfoque |
| Acento | Una palabra por frase, con subrayado que se dibuja |

## Tiempos (del ejemplo)
| Segundo | Qué pasa |
|---|---|
| 0,15-1,6 | El logo cruza con estela, se detiene y sale |
| 1,5-2,4 | El teléfono sube, se enciende y enseña los íconos |
| 2,65-3,5 | La cámara entra en el ícono hasta que su color llena la pantalla |
| 3,5-5,7 | Ese color encoge y es la primera fila de la lista; el foco baja de una en una |
| 5,7-7,8 | Frase en estela; al final se aplasta en una barra de luz |
| 7,7-9,5 | La barra se abre en notificación con dos contornos que se expanden |
| 9,5-11,2 | Se recoge en un punto, y el punto es el logo |

- Nada aparece ni desaparece: ícono → fila → línea → aviso → logo.
- Saltos de cámara con `curva(.8, 0, .12, 1)`.
- El foco de luz viaja despacio, 1-2 s entre puntos, y nunca se detiene del todo.

## Cómo lograrlo
```js
const LUZ = [[0, 960, 1300, 500], [.6, 960, 1180, 1000]];       // llega, x, y, radio
escala = lerp(1, 24, z ** 3);                                   // entra en el ícono: lento y luego de golpe
transformOrigin = '50% 48.75%';                                 // el centro exacto del ícono
```
Para enlazar dos escenas, el último cuadro de una y el primero de la otra comparten color, forma y sitio.

## Variante: toma única

**Referencia:** presentación vertical de un editor de movimiento (32,7 s, 720x1280, 30 fps). Ningún corte: la cámara atraviesa los objetos y cada uno se vuelve el siguiente. **Cambia** respecto a foco: el foco de color pasa a ser un punto de luz con estela, y el espacio es 3D de principio a fin.

| Medido | Valor |
|---|---|
| Nace el punto de luz, tras 1,5 s de negro | 900 ms |
| El punto dibuja el símbolo | 1,5-1,8 s |
| El símbolo se llena, toma grosor y gira | 2,3 s |
| La cámara atraviesa el símbolo | 1533 ms, pico al 33 % |
| Una línea se abre en barras 3D | 967 ms, pico al 11 % |
| Una tarjeta salta al frente | 200 ms |
| La cámara sube y las tarjetas quedan como suelo | 933 ms |
| Implosión en partículas y destello | 1700 ms, pico al 72 % |
| Logo, lema y botón quietos al final | 1,7 s |

- Fondo negro y **una** luz con halo; texto casi blanco con resplandor leve; etiqueta pequeña abajo a la izquierda, con un punto, que nombra la parte.
- La luz cambia de oficio: lápiz, cursor, lector, destello. Nunca hay dos.
- El objeto que se atraviesa necesita un hueco (un aro, un ojal): el siguiente ya está al fondo, diminuto.
- Sonido medido: -14 LUFS, unos 123 golpes por minuto, un golpe por transformación y silencio al abrir y al cerrar.
- Hecho con esta variante: el video de Rostra Pro (32 s, 1920x1080, 30 fps, sin voz). Tiempos que funcionaron: punto 0,75; trazo 2,05-4,4; acero y giro 4,6-6,8; cámara por el ojal 6,8-8,3; tarjeta de frente 9,6; lectura 9,75-11,35; círculo 13,4; panel 16-19; carrusel 19-21,3; cristal 22-26,6; polvo y destello 26,6-27,9; logo 27,9-32.
- Una forma se vuelve otra (tarjeta → llave → círculo) remuestreando los dos contornos a los mismos puntos, por longitud. La proyección radial falla en siluetas con entrantes.
- La tarjeta que espera al fondo entra con fundido; si aparece de golpe se nota dentro del ojal.
- Bucles cortos para la web: no recortes el MP4, que queda en 2-3 s. Renderiza el mismo tramo con `render(t0 + t * 0.6)` y 0,3 s de fundido en cada punta.

## Errores a evitar
- Entrar en el ícono con el origen mal puesto: la cámara acaba en el vecino. Compruébalo con `--cuadro`.
- Texto sobre el punto más brillante del foco.
- Dos focos a la vez.
- Verde sobre negro por costumbre: usa el color de la marca.
