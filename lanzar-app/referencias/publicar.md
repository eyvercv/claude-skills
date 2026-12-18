# Publicar

## Capturas

A 2x y con datos de ejemplo escritos a propósito, en cada idioma que tenga la web. En egui: `set_zoom_factor(2.0)` con la ventana al doble, en un cambio temporal que no se sube. Nada del usuario: ni nombres, ni correos, ni micrófonos con su nombre. Aparta el ratón de la ventana y espera 2 s tras cambiar de página, o sale una transición a medias.

## Video y banner

Skill `videos`. Una película de 20-25 s por idioma y tres bucles de 4-6 s (uso, pantallas, logo). Los textos van en un objeto por idioma: se anima una vez. Primero la hoja de contactos, luego el render. La duración que se escribe en los textos es la del archivo, no la del guion.

## Repositorio

1. `.gitignore` con `/target`, `/dist` y los registros **antes** del primer commit.
2. `LICENSE` a nombre de la cuenta, `licencias/` y `LICENCIAS-TERCEROS.txt` de lo ajeno.
3. README en tres idiomas con banner, descarga arriba, video, cómo se usa, cifras medidas, límites conocidos y licencia.
4. Busca antes de subir: rutas de usuario (`C:\Users\`), correos, nombre real, claves, y lo mismo **dentro** del ejecutable (`strings`) y de los metadatos de las imágenes.
5. Autor del commit: la cuenta pública con su correo `noreply`.
6. `gh repo create <cuenta>/<app> --public --source . --push`, descripción, temas y web.
7. Etiqueta `v1.0.0` y Release con el instalador, su SHA-256 y las novedades. El actualizador de la app lee esa Release: comprueba que el nombre del archivo coincide.

## Web

Una página en `docs/`, GitHub Pages desde `main`. Barra de navegación con `liquid-glass` (en la skill `diseno`), claro y oscuro, móvil, dirección limpia, `og.png` de 1200×630 y botón que baja siempre la última versión (`releases/latest/download/<archivo>`).
Si el portfolio está en un dominio propio, la web del proyecto tapa esa ruta: el estudio del portfolio va en `/proyectos/<app>/`.

## Portfolio y perfil

Copia el bloque del proyecto anterior entero (textos, medios, navegación y todas las páginas copiadas) y cambia el contenido. Súbelo **después** de que la web y la Release existan, para que ningún enlace falle.

## Entregar

Carpeta en el escritorio con el instalador, un LÉEME corto y los documentos. En la respuesta: los enlaces, lo medido, lo que no se comprobó y lo que cambió en el equipo.
