<p align="center">
  <img src="./.github/banner-en.png" alt="claude-skills" width="100%">
</p>

<p align="center">
  <b>The Claude Code skills I use to design, animate and document my projects.</b><br>
  <i>So a new app never comes out plain.</i>
</p>

<p align="center">
  <a href="#whats-inside">What's inside</a> ·
  <a href="#install">Install</a> ·
  <a href="#how-to-use-them">How to use them</a> ·
  <a href="#credits-and-licenses">Credits</a>
</p>

<p align="center"><sub>English · <a href="README-ES.md">Español</a></sub></p>

<p align="center">
  <img src="./imagenes/estilos.webp" alt="The same booking app in all six styles: Tira, Monolito, Obsidiana, Editorial, Abisal and Suizo" width="900"><br>
  <sub>The same brief in all six styles: Tira, Monolito, Obsidiana; Editorial, Abisal and Suizo</sub>
</p>

## What's inside

A skill is a folder with a `SKILL.md`: instructions Claude reads only when the task needs them. Most of these are written in Spanish; Claude follows them in any language.

### Design

| Skill | What it does |
|---|---|
| [`diseno`](diseno/SKILL.md) | **All design work in one skill.** Claude loads one short page with the rules that always apply and a table that says which guide to open: own styles, Apple, glass, components, worst-case data, mobile, scroll. The ones below are its guides |
| [`animaciones`](animaciones/SKILL.md) | **All motion in one skill**: curves, durations, gestures, interruption, dropped frames and review. It sums up Emil Kowalski's guides and links each one |
| [`disenar-apps`](diseno/disenar-apps/GUIA.md) | Creates and redesigns apps and sites: clean URLs, spacing, motion, landing page, sign-in, a delivery checklist, [pages told by scrolling](diseno/disenar-apps/scroll.md) and twenty-two styles |
| [`lanzar-app`](lanzar-app/SKILL.md) | Takes an app from idea to published product: brand, interface, animation, installer, testing, video, repository, release and portfolio. Says which skill each step needs and includes the Rust desktop recipe that came out of Alvuelo |
| [`diseno-apple`](diseno/diseno-apple/GUIA.md) | Reviews and builds interfaces with Apple's Human Interface Guidelines. I added [`web-motion.md`](diseno/diseno-apple/references/web-motion.md): spacing, curves and scenes for the web |
| [`marca`](marca/SKILL.md) | Logo, type and palette built together and measured, with a brand manual. I added [campaigns](marca/references/creative-direction.md) and [perception and art direction](marca/references/perception.md), [sources](marca/references/fuentes.md) and the [order of a full project](marca/references/proyecto-completo.md). It also handles single parts: [name](marca/references/naming.md), [voice](marca/references/voice.md), [moodboard](marca/references/moodboard.md), [icons](marca/references/icons.md) with an audit, [visual hierarchy](marca/references/hierarchy.md) and the brief for an outside designer. For an app with no brand, it studies competitors online, asks how many versions to show, presents them in an artifact and saves each one as a style. Cards, boards and kits come out in English, Spanish or Turkish. |
| [`principios`](diseno/principios/GUIA.md) | The 52 design principles by RPDC (Fitts, Hick, Miller, Doherty, Tesler, Gestalt…) in my own summary: each one as a rule for interfaces with its limit, and a quick checklist before shipping |
| [`sistemas-saas`](diseno/sistemas-saas/GUIA.md) | Measurements of two SaaS references written in my own words, so they never need to be reopened: AgenticUI (pill controls, 56 px search, segmented progress, dark toasts) and fish.audio (warm paper, thin headings, black pills, painted hero). Colours and type always come from the project's brand |
| [`estados`](diseno/estados/GUIA.md) | Every state a button or control can need (loading, error, confirm, hold…) and the rules for each. Summed up in my own words from [Upscale Creative Club](https://upscalecreativeclub.com/guides), like `gusto`, the landing motion, reel, effects and AI-video guides and the deck and LinkedIn card in `marca` |
| [`gusto`](diseno/gusto/GUIA.md) | Writes the taste down before designing (never list, exact numbers, references) and six 3-colour, 1-font palettes |
| [`liquid-glass`](diseno/liquid-glass/GUIA.md) | Glass that bends what is behind it, for navigation bars, buttons and cards on the web |
| [`uso`](mods/uso/hooks/register.tsx) | A Claude Code mod, always visible beside the prompt. Bars with the 5-hour, weekly and monthly extra usage, and a row with the model, effort, context against the `/autocompact` limit, session tokens (subagents included) and one tip to spend less. Install: add the folder to `CLAUDE_CODE_PLUGIN_DIRS` in `~/.claude/settings.json` |
| [`uso` for Codex](codex/uso/uso.js) | The same 5-hour and weekly bars, with a countdown, in the Codex status line. Copy `uso.js`, register it with `codex mcp add uso -- node /path/to/uso.js`, turn it on with `codex features enable tui_extensions_statusline` and put `status_line_provider = { server = "uso", tool = "uso" }` under `[tui]` in `~/.codex/config.toml` |

### Styles

The thirty styles live in [`disenar-apps`](diseno/disenar-apps/GUIA.md). Each has a guide (colors, type, layout, motion, what to avoid), an example that opens in the browser and a screenshot of the real project.

| Style | You know it by | For | Reference | Example |
|---|---|---|---|---|
| [tira](diseno/disenar-apps/referencias/tira/guia.md) | Light, quiet, one object from the trade | Retail, everyday apps | A till app for shops | [HTML](diseno/disenar-apps/referencias/tira/ejemplo.html) |
| [monolito](diseno/disenar-apps/referencias/monolito/guia.md) | Cold black, one cobalt accent, Geist | Dashboards, SaaS, sport | Monad | [HTML](diseno/disenar-apps/referencias/monolito/ejemplo.html) |
| [obsidiana](diseno/disenar-apps/referencias/obsidiana/guia.md) | Graphite, matte gold, a line-drawn symbol | Access, security, luxury | Jano Gate | [HTML](diseno/disenar-apps/referencias/obsidiana/ejemplo.html) |
| [editorial](diseno/disenar-apps/referencias/editorial/guia.md) | Wide capitals, flat blocks | Utilities, extensions | Media Downloader | [HTML](diseno/disenar-apps/referencias/editorial/ejemplo.html) |
| [abisal](diseno/disenar-apps/referencias/abisal/guia.md) | Deep blue, serif with italics, glass | Reading, notes, AI | YouTube2MD (before its 2026 rebrand) | [HTML](diseno/disenar-apps/referencias/abisal/ejemplo.html) |
| [suizo](diseno/disenar-apps/referencias/suizo/guia.md) | White, small mono type, a single red | Portfolios, studios | eyvercv | [HTML](diseno/disenar-apps/referencias/suizo/ejemplo.html) |
| [grabo](diseno/disenar-apps/referencias/grabo/guia.md) | White, one orange slotted dot, lowercase Bricolage | Consumer tools, downloads | Grabo (formerly Media Downloader) | [HTML](diseno/disenar-apps/referencias/grabo/ejemplo.html) |
| [toma](diseno/disenar-apps/referencias/toma/guia.md) | Dark cinema, lime, wide Unbounded, square corners | Video, film, media | Media Downloader (brand proposal B) | [HTML](diseno/disenar-apps/referencias/toma/ejemplo.html) |
| [luces](diseno/disenar-apps/referencias/luces/guia.md) | Dark platform, three judging lights, huge condensed type | Sport, events, live status | Monad (brand proposal A) | [HTML](diseno/disenar-apps/referencias/luces/ejemplo.html) |
| [discos](diseno/disenar-apps/referencias/discos/guia.md) | Red, blue and yellow with a fixed value, wide Archivo, one bar | Quantities, gyms, stock | Monad (brand proposal B) | [HTML](diseno/disenar-apps/referencias/discos/ejemplo.html) |
| [arcos](diseno/disenar-apps/referencias/arcos/guia.md) | Forest green, pink, Bitter, arches that grow from the ground | Progress, health, habits | Monad (brand proposal C) | [HTML](diseno/disenar-apps/referencias/arcos/ejemplo.html) |
| [barra](diseno/disenar-apps/referencias/barra/guia.md) | Burgundy and coral, wide letters cut by a bending bar | Wordmark brands, sport, posters | Monad (brand proposal D) | [HTML](diseno/disenar-apps/referencias/barra/ejemplo.html) |
| [cerradura](diseno/disenar-apps/referencias/cerradura/guia.md) | Graphite and one amber light, a plate with a person cut out | Access, front desks, security without blue | Rostra Pro (before its Llave brand) | [HTML](diseno/disenar-apps/referencias/cerradura/ejemplo.html) |
| [paso](diseno/disenar-apps/referencias/paso/guia.md) | Volt yellow surfaces, ink, condensed capitals, square corners | Gyms, turnstiles, posters | Rostra Pro (brand proposal B) | [HTML](diseno/disenar-apps/referencias/paso/ejemplo.html) |
| [renglon](diseno/disenar-apps/referencias/renglon/guia.md) | Light paper, Azeret Mono, a highlighter behind the text | Documents, transcripts, notes | YouTube2MD (brand proposal A) | [HTML](diseno/disenar-apps/referencias/renglon/ejemplo.html) |
| [almohadilla](diseno/disenar-apps/referencias/almohadilla/guia.md) | Night and fuchsia, the # as heading and hashtag | Social to text, extensions, creators | YouTube2MD | [HTML](diseno/disenar-apps/referencias/almohadilla/ejemplo.html) |
| [llave](diseno/disenar-apps/referencias/llave/guia.md) | Black, steel and white light with no colour of its own; the photo brings it | Access, identity, serious products with faces | Rostra Pro | [HTML](diseno/disenar-apps/referencias/llave/ejemplo.html) |
| [brazo](diseno/disenar-apps/referencias/brazo/guia.md) | Night green, one part lit in green, very wide Anybody | Entrances, live status, logistics | Rostra Pro (2026 brand proposal B) | [HTML](diseno/disenar-apps/referencias/brazo/ejemplo.html) |
| [caucho](diseno/disenar-apps/referencias/caucho/guia.md) | Flat pink, plum, lowercase Gabarito, everything round | Local gyms, friendly apps, community | Rostra Pro (2026 brand proposal C) | [HTML](diseno/disenar-apps/referencias/caucho/ejemplo.html) |
| [cursor](diseno/disenar-apps/referencias/cursor/guia.md) | Aubergine and one concave mint shape on a vertical axis | Voice, writing, night-time tools | Alvuelo (brand proposal A) | [HTML](diseno/disenar-apps/referencias/cursor/ejemplo.html) |
| [comillas](diseno/disenar-apps/referencias/comillas/guia.md) | Red cover, two quote marks that are wings, Gabarito and a white card that rises | Voice, messaging, desktop apps | Alvuelo | [HTML](diseno/disenar-apps/referencias/comillas/ejemplo.html) |
| [tecla](diseno/disenar-apps/referencias/tecla/guia.md) | Paper, charcoal and yellow; everything is a key that sinks | Shortcuts, utilities, panels with few actions | Alvuelo (brand proposal C) | [HTML](diseno/disenar-apps/referencias/tecla/ejemplo.html) |
| [vocales](diseno/disenar-apps/referencias/vocales/guia.md) | Cobalt and pink, a mouth that shapes each vowel, Bowlby One | Voice, creators, posters | Talvoz 1.4.0 | [Capture](diseno/disenar-apps/referencias/vocales/ejemplo.webp) |
| [timbre](diseno/disenar-apps/referencias/timbre/guia.md) | Salmon and petrol, stamps with rosettes drawn from the sound, Gloock | Narration, archives, certificates | Talvoz (redesign proposal) | [Capture](diseno/disenar-apps/referencias/timbre/ejemplo.webp) |
| [silabas](diseno/disenar-apps/referencias/silabas/guia.md) | White and five meaningful colors, one block per syllable | Text and audio, languages, education | Talvoz | [Capture](diseno/disenar-apps/referencias/silabas/ejemplo.webp) |
| [cabina](diseno/disenar-apps/referencias/cabina/guia.md) | Red acoustic foam that lights up, an “Al aire” sign | Audio, podcasts, night work | Talvoz (redesign proposal) | [Capture](diseno/disenar-apps/referencias/cabina/ejemplo.webp) |
| [tamiz](diseno/disenar-apps/referencias/tamiz/guia.md) | Paper and sage, dotted patterns and switches in Hanken Grotesk | Extensions and everyday tools | Tamiz | [HTML](diseno/disenar-apps/referencias/tamiz/ejemplo.html) |

### Video

| Skill | What it does |
|---|---|
| [`videos`](videos/SKILL.md) | Product videos in MP4 from an HTML page that draws every second, in thirty-one [styles](videos/estilos). Each one documents its timings, values, how to build it and mistakes to avoid. It also [edits](videos/edicion/montaje.md) recorded or AI shots, picks the [music](videos/edicion/musica.md) and [mixes](videos/edicion/entrega.md) It also makes the [animated README banner](videos/banner-readme/LEEME.md), one PNG per language that reads in light and dark mode. With [Cinetic](videos/cinetic/LEEME.md) it directs launches, joins scenes with eight effects, finds the slow seconds, compares with a reference and checks the color of the MP4; it also keeps an index of [42 example films](videos/cinetic/peliculas.md). It joins scenes [without visible cuts](videos/continuidad.md) and [removes silences and mistakes](videos/edicion/limpieza.md) from a person talking. Includes the Motion Design workflow and renders its HTML projects. Caches reference analysis by content, measures scene length and transition timing, and exports keyframes for reusable clips. Before editing, it opens a private catalogue of 35 styles with previews and waits for a pick; with no pick it applies a random style that fits, or a blend of three that share an emotion. It picks a song by mood from the user's own library without repeating one ([canciones](videos/edicion/canciones.mjs): marks songs with no mood, adds new ones) and mixes several with a change of emotion plus timed sound effects at -14 LUFS ([banda](videos/edicion/banda.mjs)); before mixing, [sincronizar](videos/edicion/sincronizar.py) finds the visual hits in the video, moves each effect's attack onto them, aligns the songs to the cuts and checks the final mix, filling any hit left silent; a [used-styles table](videos/estilos/USADOS.md) keeps every project in a different style. |
| [`voces`](voces/SKILL.md) | Voiceover or dialogue with ElevenLabs from a single script file: checks timings, generates takes, confirms they say what was written and delivers the track with subtitles. Spends no credits without `--gasta` |
| [`reanimate`](reanimate/SKILL.md) | Measures and rebuilds animations from a website or a video of any length, then compares the clone frame by frame. Reads the code with REA and writes down what it [learns](reanimate/aprendido.md). Verifies native-window recordings with measured frame timing. |
| [`real-sfx`](real-sfx/SKILL.md) | Places real recorded sound effects on the exact frame of a video (HyperFrames, screen recordings, any MP4), mixes them and scores the result |
| [`earshot`](earshot/SKILL.md) | Listens to a render and says whether the sounds land in sync and what to fix; it can also make missing sounds in code |
| [`sonidos`](sonidos/README.md) | Sound effects for those two, with the license and credit line of every file |

<p align="center">
  <img src="./imagenes/videos.webp" alt="Six video styles: capsula, bloque, relato and pasos; estela and foco" width="900"><br>
  <sub>Capsula, Bloque, Relato and Pasos; Estela and Foco</sub>
</p>

| Style | You know it by | For | Video |
|---|---|---|---|
| [capsula](videos/estilos/capsula.md) | Pill that changes its text while a dot hits it | A problem and its fix, with humor | [MP4](videos/ejemplos/capsula.mp4) · [HTML](videos/ejemplos/capsula.html) |
| [bloque](videos/estilos/bloque.md) | Giant word, one blue, waves that cover the screen | Straight ad | [MP4](videos/ejemplos/bloque.mp4) · [HTML](videos/ejemplos/bloque.html) |
| [estela](videos/estilos/estela.md) | Speed with trails and camera jumps | New feature | [MP4](videos/ejemplos/estela.mp4) · [HTML](videos/ejemplos/estela.html) |
| [relato](videos/estilos/relato.md) | Word-by-word narration and a pixel mascot | Explain an idea | [MP4](videos/ejemplos/relato.mp4) · [HTML](videos/ejemplos/relato.html) |
| [foco](videos/estilos/foco.md) | Black with one colored light; each object becomes the next | Launch | [MP4](videos/ejemplos/foco.mp4) · [HTML](videos/ejemplos/foco.html) |
| [pasos](videos/estilos/pasos.md) | Huge headline and numbered slides | Tutorial | [MP4](videos/ejemplos/pasos.mp4) · [HTML](videos/ejemplos/pasos.html) |
| [collage](videos/estilos/collage.md) | Torn paper and cutouts; a prompt bar changes the scene | History, culture, travel | [MP4](videos/ejemplos/collage.mp4) · [HTML](videos/ejemplos/collage.html) |
| [monitor](videos/estilos/monitor.md) | Corner of a monitor; the theme spills from the click | One interaction | [MP4](videos/ejemplos/monitor.mp4) · [HTML](videos/ejemplos/monitor.html) |
| [galeria](videos/estilos/galeria.md) | Phones moving one per second | App screens | [MP4](videos/ejemplos/galeria.mp4) · [HTML](videos/ejemplos/galeria.html) |
| [orbita](videos/estilos/orbita.md) | One silhouette that keeps morphing until it is the logo again | Brand intro, icon loop | [MP4](videos/ejemplos/orbita.mp4) · [HTML](videos/ejemplos/orbita.html) |
| [vitrina](videos/estilos/vitrina.md) | Window light, shadow flowers and a product that spins in | Physical product | [MP4](videos/ejemplos/vitrina.mp4) · [HTML](videos/ejemplos/vitrina.html) |
| [eclipse](videos/estilos/eclipse.md) | Two arcs of light that move from the phone to the backdrop | App launch, a single promise | [MP4](videos/ejemplos/eclipse.mp4) · [HTML](videos/ejemplos/eclipse.html) |
| [animo](videos/estilos/animo.md) | Each line changes the color of the world and the mood of its hero | Before and after, habits, wellness | [MP4](videos/ejemplos/animo.mp4) · [HTML](videos/ejemplos/animo.html) |
| [muestra](videos/estilos/muestra.md) | Hard cuts, one micro-interaction per shot and a glass ending | Portfolio, design system | [MP4](videos/ejemplos/muestra.mp4) · [HTML](videos/ejemplos/muestra.html) |
| [macro](videos/estilos/macro.md) | Camera glued to the interface, piece by piece, until it dives into a button | Introducing a real app | [MP4](videos/ejemplos/macro.mp4) · [HTML](videos/ejemplos/macro.html) |
| [brisa](videos/estilos/brisa.md) | Alerts pile up until a drop of light wipes them away | A problem and its fix, calmly | [MP4](videos/ejemplos/brisa.mp4) · [HTML](videos/ejemplos/brisa.html) |
| [verso](videos/estilos/verso.md) | Every word moves like its meaning | Manifesto, voice, event | [MP4](videos/ejemplos/verso.mp4) · [HTML](videos/ejemplos/verso.html) |
| [pulso](videos/estilos/pulso.md) | Dark and light take turns while one circle becomes everything | Explaining a service step by step | [MP4](videos/ejemplos/pulso.mp4) · [HTML](videos/ejemplos/pulso.html) |
| [cronica](videos/estilos/cronica.md) | One world per line (wood, paper, neon) and a «NO» that drains the color | Telling a true story | [MP4](videos/ejemplos/cronica.mp4) · [HTML](videos/ejemplos/cronica.html) |
| [aura](videos/estilos/aura.md) | Near-white backdrop, words that come into focus one by one, the interface with a slowly turning color halo | AI or SaaS feature, keynote-style launch, README film | — |
| [encargo](videos/estilos/encargo.md) | A mascot that runs errand after errand, each one a world with its own color, joined by whip pans | AI agent or assistant that acts for the user | — |
| [pedestal](videos/estilos/pedestal.md) | Each shape becomes the next; the product ends on a black pedestal, one quality per angle | High-end hardware or product with short figures | — |

<p align="center">
  <a href="videos/ejemplos/monitor.mp4"><img src="./videos/ejemplos/monitor.webp" alt="Monitor: a menu switches the screen from light to dark" height="380"></a>
  <a href="videos/ejemplos/galeria.mp4"><img src="./videos/ejemplos/galeria.webp" alt="Gallery: app screens over a sports court" height="380"></a>
</p>

### Work

| Skill | What it does |
|---|---|
| [`memoria`](memoria/SKILL.md) | Keeps errors, decisions and patterns in an Obsidian vault, as linked 3-line notes. Each note records which AI last edited it, and [AGENTS.md](memoria/AGENTS.md) tells Codex, Antigravity, Gemini and others how to read and change the vault and use these skills |
| [`ingenieria`](ingenieria/SKILL.md) | Debugging, tests first, plans, review, handoff and Rust. It sums up the best of superpowers and Matt Pocock's skills |
| [`seguridad`](seguridad/SKILL.md) | A security pass over your own code and which tool to open for each case, evaluating an AI included |
| [`biblioteca`](biblioteca/SKILL.md) | An index of about 640 third-party skills that take no context: Claude searches the topic and opens just one. `bajar.py` downloads them, each repository pinned to a commit |
| [`Explore`](agents/Explore.md) | A subagent that searches many files with Haiku and returns only the conclusion. It goes in `~/.claude/agents/`; with `"CLAUDE_CODE_SUBAGENT_MODEL": "sonnet"` in `env` of `settings.json`, the others use Sonnet |
| [`tareas`](tareas/SKILL.md) | Prepares coursework in Word, Excel or PDF from the instructions in a folder |
| [`descargar`](descargar/SKILL.md) | Downloads videos, audio, photos or files from one or several links |
| [`organizar-favoritos`](organizar-favoritos/SKILL.md) | Sorts your GitHub stars into five lists by what they are for; when a new category shows up, it merges two similar lists and creates it |
| [`adaptar-cv`](adaptar-cv/SKILL.md) | Searches job openings on Computrabajo, LinkedIn, Jooble, Workable or the sites you name, tailors a CV to each one, in Spanish or English, and builds the PDF. Skills still being learned are labelled as such, and a misspelt key stops the build |

## My setup on another computer

One line installs Claude Code (or skips it if it is there), whatever is missing and my setup from my **private** repository `eyvercv/.claude`. It asks you to sign in to GitHub with the owner's account; without it nothing downloads. To use it with your own repository, set `CLAUDE_REPO=your-user/your-repo` first (in PowerShell, `$env:CLAUDE_REPO='…'`).

| Mode | What it installs |
|---|---|
| `basico` | Claude Code, Git, GitHub CLI, skills, hooks, agents and settings. It starts an empty memory in `~/.claude/obsidian-local`, for that computer only |
| `completo` | The above, plus Node, Python, ffmpeg, Chrome, yt-dlp, earshot and what the skills need, and the instructions for Codex and Antigravity |
| `todo` | The above, plus Obsidian and the saved memory |

Windows (PowerShell):

```powershell
$env:MODO='todo'; irm https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar/instalar.ps1 | iex
```

macOS or Linux:

```bash
curl -fsSL https://raw.githubusercontent.com/eyvercv/claude-skills/main/instalar/instalar.sh | bash -s -- todo
```

Then [`sincronizar.sh`](instalar/sincronizar.sh) keeps every computer the same: it pulls when Claude Code opens and pushes after each reply. Each commit starts with the computer's model, like `[HP Laptop 14-cf3xxx]`. If two computers change the same file, the local one wins and the other version goes to `~/.claude/conflictos/`. What the install could not do by itself (signing in, a key) goes to `~/.claude/pendiente.txt`, and Claude mentions it at the start. Tests: `bash instalar/probar-instalar.sh` and `bash instalar/probar-sincronizar.sh instalar/sincronizar.sh memoria/plantilla/_indice.md`.

## Install

All of them, on Windows (PowerShell):

```powershell
git clone https://github.com/eyvercv/claude-skills.git
Copy-Item claude-skills\* "$HOME\.claude\skills\" -Recurse -Force -Exclude README*, CLAUDE.md, LICENSE, imagenes, .git*
```

On macOS or Linux:

```bash
git clone https://github.com/eyvercv/claude-skills.git
mkdir -p ~/.claude/skills && cp -R claude-skills/*/ ~/.claude/skills/ && rm -rf ~/.claude/skills/imagenes
```

This replaces skills with the same name. For just one, copy its folder into `~/.claude/skills/`. Then:

- **If you already had them**: delete `disenar-apps`, `diseno-apple` and `liquid-glass` from `~/.claude/skills/`; they now live inside `diseno`.
- **`biblioteca`**: `python -I ~/.claude/skills/biblioteca/bajar.py` (about 24 MB). `ingenieria` and `seguridad` link to it; without it, their summaries still work.
- **`diseno-apple`**: download Apple's pages with `node ~/.claude/skills/diseno/diseno-apple/scripts/pull-hig.mjs`. They are not here because the text belongs to Apple. The skill works without them, but cites from memory and says so.
- **`memoria`**: replace `<RUTA DE TU BÓVEDA>` in its `SKILL.md` with your vault path. To load the index at the start of every session, add this to `~/.claude/settings.json`: `"hooks": {"SessionStart": [{"hooks": [{"type": "command", "command": "cat \"<VAULT>/_indice.md\""}]}]}`.
- **[`CLAUDE.md`](CLAUDE.md)**: my global rules. Copy the parts you want into `~/.claude/CLAUDE.md`.
- **`descargar`**: needs `python -m pip install --user yt-dlp gallery-dl` and ffmpeg.
- **`adaptar-cv`**: needs Node and Chrome. Copy `ejemplo/` to `~/Documents/CV por vacante/` and fill in your own profile; never commit it.
- **`videos`**: needs Node 22+, Chrome and ffmpeg. For `cinetic/`, Python 3.10+ and `python -m pip install --user numpy scipy skia-python uharfbuzz opencv-python-headless`.
- **`organizar-favoritos`**: needs `gh` signed in, and Claude in Chrome with your GitHub account open.
- **`voces`**: needs Node 22+, ffmpeg and your key in the `ELEVENLABS_API_KEY` variable. Never write it in a file.
- **`reanimate`**: needs Node 24.2+, Chrome and ffmpeg. Once: `cd ~/.claude/skills/reanimate/scripts && npm run preparar`.

`diseno` links three guides by others that are not copied here: [impeccable](https://github.com/pbakaus/impeccable), [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) and [Meng To](https://github.com/MengTo/Skills) (in a `mengto` folder). They are optional: copy each into `~/.claude/skills/diseno/` and rename its `SKILL.md` to `GUIA.md`.

## How to use them

Claude picks them up from what you ask. You can also call one by name with `/`.

| If you write | It uses |
|---|---|
| "Build an app to book courts" | `diseno`, plus the style that fits best |
| "Make this desktop app and publish it" | `lanzar-app`, which calls the others |
| "Redesign it like Jano" | `diseno`, obsidiana |
| "Review this screen against Apple's guidelines" | `diseno/diseno-apple` |
| "This animation jumps when I click fast" | `animaciones` |
| "I don't know why it fails" | `ingenieria` |
| "Is this safe to publish?" | `seguridad` |
| "Make a video of my app" | `videos` |
| "Make a loop of the theme switch" | `videos`, monitor style |
| "Make a video like this one", with the MP4 attached | `videos`: measures it, saves the style and applies it |
| "Crea un video motion de mi app" (make a motion video of my app) | `videos`, with the style that fits |
| "Give it a voice that sounds human" | `voces` |
| "Plan the launch: brand, video and voiceover" | `marca`, then `videos` and `voces` |
| "Clona esta animación" (clone this animation) and a link | `reanimate` |
| "Este video se siente lento" (this video feels slow) | `videos`: measures the pace and fixes the weak passages |
| "Organiza mis repos favoritos" (sort my starred repos) | `organizar-favoritos` |
| "dl" and one or more links | `descargar` |
| "Adapt my CV to this job" and the link | `adaptar-cv` |
| "Find remote AI openings from the last 7 days" | `adaptar-cv` |

To make a video by hand:

```bash
node videos/analizar.mjs reference.mp4 out           # cuts, palette and contact sheets
node videos/render.mjs video.html sheet.jpg --hoja   # look before encoding
node videos/render.mjs video.html final.mp4 --lang en --poster final.webp --at 2
```

## Credits and licenses

| Folder | Author | License |
|---|---|---|
| `diseno/diseno-apple` | [Peilin Wu](https://github.com/dickwu/apple-design-skill), with `web-motion.md` by eyvercv | MIT, see [LICENSE](diseno/diseno-apple/LICENSE) and [NOTICE](diseno/diseno-apple/NOTICE.md) |
| `animaciones` and several `diseno` guides | [Emil Kowalski](https://github.com/emilkowalski/skills); only names and links change. The entry page is by eyvercv | MIT, in each folder |
| `diseno/scroll-craft` | [Nate Herk](https://github.com/nateherkai/scroll-craft) | MIT, see [LICENSE](diseno/scroll-craft/LICENSE) |
| `ingenieria` | Summary by eyvercv of [superpowers](https://github.com/obra/superpowers) and [Matt Pocock](https://github.com/mattpocock/skills); `write-swift` by Emil Kowalski | MIT |
| `biblioteca/INDICE.md` | Each author's descriptions, see [sources](biblioteca/PROCEDENCIA.md) | Each repository's own |
| `marca` | Fatih Aydost, with `creative-direction.md`, `perception.md`, `fuentes.md`, `proyecto-completo.md` and `icon_audit.py` by eyvercv, and cards adapted from [Skill Me](https://github.com/SkillMedev/brand-visual-identity) | MIT, see [LICENSE](marca/LICENSE) and [notices](marca/THIRD_PARTY_NOTICES.md) |
| `reanimate` | [Niaz Morshed](https://github.com/NiazMorshed2007/reanimate), adapted and extended by eyvercv | MIT, see [LICENSE](reanimate/LICENSE) and [NOTICE](reanimate/NOTICE.md) |
| `real-sfx` | [Clipwing](https://github.com/Clipwing/skills) | Scripts MIT, as stated in its [README](real-sfx/README.md); bundled uisfx: code MIT, sounds CC0 |
| `videos/edicion/limpieza` | [Nate Herk](https://github.com/nateherkai/herk-edit-kit) | MIT, see [LICENSE](videos/licencias/herk-edit-kit-MIT.txt) |
| `videos/continuidad.md` | eyvercv, with ideas adapted from [hyperframes](https://github.com/heygen-com/hyperframes), video-shotcraft and herk-edit-kit | Apache 2.0 and MIT, see [licences](videos/licencias) |
| `diseno/disenar-apps/scroll.md` | Adapted by eyvercv from scroll-craft | MIT, see [LICENSE](diseno/disenar-apps/licencias/scroll-craft-MIT.txt) |
| `diseno/liquid-glass` | [tombanaszek1-sketch](https://github.com/tombanaszek1-sketch/liquid-glass-skill) | MIT, see [LICENSE](diseno/liquid-glass/LICENSE) |
| `earshot` | [Leon Lin](https://github.com/Leonxlnx/earshot) | MIT, see [LICENSE](earshot/LICENSE) |
| `sonidos` | Kenney, Openverse authors, earshot | Per file: CC0, CC BY, CC BY-NC or CC BY-SA, see [sonidos](sonidos/README.md). Not covered by the MIT license |
| `videos/avanzado` | Adapted from the `saas-animation` v2 skill by eyvercv | Published with the author's permission. Not covered by the MIT license |
| `videos/cinetic` | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic), with `LEEME.md` and `peliculas.md` by eyvercv | MIT, see [LICENSE](videos/cinetic/LICENSE.txt) |
| Everything else | [eyvercv](https://github.com/eyvercv) | MIT, see [LICENSE](LICENSE) |

`memoria` takes ideas from [obs-memory](https://github.com/adamtylerlynch/obsidian-agent-memory-skills), [Claudeception](https://github.com/blader/Claudeception) and [self-improvement](https://github.com/pskoett/pskoett-ai-skills), without copying their code. The Human Interface Guidelines belong to Apple; this repository is not affiliated with Apple or Anthropic.
