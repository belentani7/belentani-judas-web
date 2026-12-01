# belentani-judas-web

> Archivo Vivo de JUDAS ERA OMEGA CORE: una sola página estática que reúne el universo narrativo, el archivo de lore y el portal visual de Belentani.

## Qué entrega

- `index.html` (≈136 KB): página completa, sin build ni dependencias locales. Contiene diez secciones navegables:
  `home`, `artist`, `music`, `judas`, `portal`, `gallery`, `ailab`, `challenges`, `contact` y `studio`.
- `lore/arquivo-vivo.html`: capítulo de lore enlazado desde la página principal.
- Navegación por puntos (`#dot-*`), pantalla de arranque (`#boot-screen`), gemas interactivas (`#gem-*`) y un canvas de Three.js (`#diamonds-canvas`).

## Cómo verlo

No hay `package.json`, ni instalación, ni compilación. Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático:

```bash
npx --yes http-server . -p 8080
```

## Dependencias externas

La página carga desde CDN, así que necesita conexión a internet:

- GSAP 3.12.5 + ScrollTrigger + ScrollToPlugin (cdnjs)
- three r158 y sus pasadas de postprocesado (jsDelivr)
- Tone.js 15.0.4 (cdnjs)
- Google Fonts (Chakra Petch, Cinzel Decorative, JetBrains Mono, Orbitron, Inter)

Sin red, la estructura y el texto siguen visibles, pero se pierden animaciones, audio y el canvas 3D.

## Verificación

```bash
grep -c '<section' index.html      # 10 secciones
ls lore/arquivo-vivo.html          # lore presente
```

## Estado y límites

- Sitio puramente estático y de una sola página: no hay backend, rutas ni estado persistente.
- El contenido editorial vive dentro del propio HTML; cualquier cambio de texto es una edición directa del archivo.
- Publicable en cualquier hosting estático (GitHub Pages, Netlify, Vercel) sin configuración de build.
