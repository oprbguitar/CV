# CV Web · Oscar Pierre Reyes Briones

Portafolio y CV interactivo en formato **canvas único sin scroll** (desktop) y totalmente responsive en móvil, diseñado para mostrar cómo transformar ideas y procesos en soluciones rápidas, medibles y con inteligencia artificial aplicada.

## Estructura unificada

- `index.html` — Punto de entrada del canvas web.
- `assets/styles.css` — Paleta pastel lúdica (crema, naranja, amarillo y acentos suaves) y diseño responsive.
- `assets/data.js` — Información actualizada del CV, 8 soluciones web activas + ATLAS (sistema interno reservado sin enlace) y certificaciones 2024–2026.
- `assets/app.js` — Navegación por mini-tabs internos y barra interactiva de evolución.
- `assets/logos/` — Logos SVG reales de herramientas de IA, datos, nube y sistemas del Estado.
- `assets/pierre.png` — Retrato profesional.
- `DESIGN.md` — Especificación de dirección visual y tokens.

## Visualización local

```bash
python -m http.server 8765
```

Abrir `http://127.0.0.1:8765/` en el navegador. El despliegue a GitHub Pages se ejecuta automáticamente al hacer `push` a `main`.
