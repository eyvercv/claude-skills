# App de escritorio en Rust (Windows)

## Estructura que funcionó

```
app/          motor + interfaz       instalador/   instalador y desinstalador
i18n/         un JSON por idioma     herramientas/ empaquetar.sh, licencias.py
marca/        logo, tokens, video    docs/         la web (GitHub Pages)
```

| Pieza | Con qué | Por qué |
|---|---|---|
| Ventana principal | `egui`/`eframe` con `glow` | Se dibuja al instante, un solo ejecutable. No ordena textos de derecha a izquierda |
| Ventana flotante | Hilo propio, ventana Win32 por capas, Direct2D y DirectWrite | Transparencia real, no roba el foco, sí ordena cualquier escritura |
| Motor | El que ya existía, sin navegador | Reescribir lo que funciona solo añade errores |

De Alvuelo se copian casi tal cual: `app/src/ui/anim.rs` (movimiento interrumpible), `theme.rs` (colores y letra), `glass.rs`, `widgets.rs`, `i18n.rs`, `update.rs` y la carpeta `instalador/` entera. Cambia nombre, identificador, colores y textos.

## Velocidad: en qué se va el tiempo

Mide por tramos (abrir micrófono, cargar modelo, procesar, pegar) con un caso real, y ataca el mayor. En Alvuelo, de 6,3 s a 0,3 s:

1. **Trabajar mientras el usuario habla**, no al soltar la tecla. Fue casi toda la mejora.
2. **Probar el procesador antes que la gráfica**: en una gráfica integrada, un modelo en continuo iba más rápido en CPU.
3. Dejar cargado lo caro unos minutos; cargarlo al pulsar, no al soltar.
4. Esperas fijas heredadas (`sleep` de 60 ms): bájalas probando, no a cero.
5. **Mide la CPU de la ventana quieta y animando.** Con `glow` y vsync, el driver de Intel gira un núcleo entero esperando al monitor y frena el resto: `glow_options.vsync = false` y `DwmFlush()` al empezar cada fotograma (ver `theme::wait_for_screen` en Alvuelo).

Compara candidatos con los mismos archivos: tiempo **y** errores. El más rápido con peor texto no gana.

## Compilar

- Perfil `rapido` (sin `lto`, 16 unidades, incremental) para el día a día; `release` con `lto` y una unidad solo para entregar.
- `CARGO_TARGET_DIR` en una ruta corta (`D:/t`): las rutas largas rompen CMake y Vulkan.
- El compilador bloquea la carpeta: dos compilaciones a la vez se esperan. Mientras sale la final, haz otra cosa, o compila `rapido` una copia de las fuentes con otro `CARGO_TARGET_DIR`.
- Prueba el empaquetado completo con `rapido` antes del `release`: un fallo del guion al final cuesta otra espera larga.
- Incluye las DLL de Visual C++ junto al ejecutable: en un equipo limpio no están.

## Trampas

| Se ve | Pasa por | Arreglo |
|---|---|---|
| La ventana flotante queda cortada abajo | Usa la pantalla entera | Limitarla a `rcWork` de `GetMonitorInfo` |
| El micrófono graba silencio | El predeterminado es una cámara virtual | Nombrar el micrófono y enseñar el nivel en el primer uso |
| El texto llega a la app equivocada | La ventana tomó el foco | `WS_EX_NOACTIVATE` |
| El registro enseña datos del usuario | Se escriben los ajustes completos | No imprimirlos, y no pegarlos en la conversación |
| `read the payload: NotFound` al crear el instalador | `VAR= cargo …` deja la variable vacía, no la quita | `env -u VAR cargo …` |
| El `.exe` lleva `C:\Users\<nombre>` dentro | Rutas de los mensajes de `panic` | Reemplazarlas por otras del mismo largo antes de empaquetar, o `--remap-path-prefix` desde el principio |
| SmartScreen avisa al instalar | Sin firma digital | Decirlo en el README; la firma se compra |

## Probar sin tocar el ratón del usuario

```powershell
powershell -NoProfile -File scripts/ui.ps1 <pid> '?'                        # lista botones y textos
powershell -NoProfile -File scripts/ui.ps1 <pid> '=Continuar' '+400' 'foto:C:\ruta\1.png'
python -X utf8 scripts/ventana.py <pid> rueda -3 foto C:/ruta/2.png
```

`ui.ps1` pulsa por el nombre accesible (si un botón no aparece, tampoco lo ve un lector de pantalla: es un defecto). `ventana.py` captura aunque la ventana esté detrás.
La app de prueba usa su propia carpeta de datos, nunca los del usuario. Cierra solo lo que abriste, por su número de proceso.
Audio: una entrada virtual (Mezcla estéreo) y un WAV reproducido por el altavoz permiten dictar de punta a punta sin nadie hablando.
