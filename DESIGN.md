# DESIGN.md — CV Web Interactivo de Oscar Pierre Reyes Briones (2026)

## 1. Dirección visual y pivote solicitado por el usuario
- **Desviación intencional del selector:** El usuario rechazó la paleta verde/lima y el formato largo con scroll; solicitó explícitamente un **canvas único sin scroll en desktop (`100dvh`)**, **mini-tabs internos** para explorar evolución y trayectoria, un **componente lúdico animado de avance** y una **paleta pastel alegre con protagonismo de naranja y amarillo**.
- **Arquetipo de layout:** **Canvas único sin scroll (`100dvh`) con escenario central por mini-tabs** (desktop: barra superior + columna perfil/confidencialidad + escenario central con juego/flujo animado y 4 mini-tabs + rail derecho de métricas y stack con logos reales; móvil/tablet: apilado responsive limpio).
- **Tipografía:** `Space Grotesk` (display y titulares), `Noto Sans` (cuerpo legible), `Space Mono` (etiquetas técnicas, niveles y estados). Cero Inter/Geist/Roboto.

## 2. Paleta lúdica pastel (naranja + amarillo cálido + crema solar)
- **Superficies claras (por defecto):**
  - `--bg: #FFF7EB` (crema solar suave)
  - `--panel: #FFFFFF` (marfil limpio)
  - `--panel-warm: #FFF1DC` (durazno crema)
  - `--line: #E8D7C1`
- **Tinta:** `--ink: #1D2333` · `--ink-soft: #525B70` (contraste AA ≥ 4.5:1)
- **Acentos pastel y vivos:**
  - Naranja protagonista: `--orange: #F97316` / pastel `--orange-soft: #FFEAD5`
  - Amarillo lúdico: `--yellow: #F5B700` / pastel `--yellow-soft: #FFF6CC`
  - Menta: `--mint: #2F9E68` / pastel `--mint-soft: #E3F7EC`
  - Cielo: `--sky: #3B7DDD` / pastel `--sky-soft: #E5F0FF`
  - Lavanda: `--lavender: #7C5CD6` / pastel `--lavender-soft: #EFEAFE`
  - Coral: `--coral: #E55959` / pastel `--coral-soft: #FFE6E6`
- **Geometría:** Esquinas suaves contenidas (`10px–14px`, nunca 24–32px), bordes nítidos de `1.5px`, sin glassmorphism ni blobs ni degradados morado→azul.
- **Motion:** Micro-interacciones lúdicas en el recorrido animado ("Ruta de evolución: Idea → Proceso → IA → Impacto"), transiciones claras en hover/focus/active y soporte completo de `prefers-reduced-motion: reduce`.

## 3. Estructura unificada del proyecto
- `index.html` — Único punto de entrada del canvas.
- `assets/styles.css` — Sistema de tokens y layout responsive (`360px`, `768px`, `1280px`, `1600px`).
- `assets/data.js` — Perfil, 8 soluciones web verificadas + 1 sistema interno reservado (`ATLAS · Edición TID`, sin enlace), trayectoria y formación actualizada.
- `assets/app.js` — Mini-tabs internos, recorrido lúdico interactivo y renderizado modular.
- `assets/logos/` — 23 logos SVG reales de herramientas de IA, analítica, nube y sistemas del Estado.
- `assets/pierre.png` — Retrato profesional.

## 4. Actualización nov 2026 — densidad sin huecos
- **Flujos IA + Datos (9):** diagrama vertical *Entra → 5 estados → Sale*; cada estado describe cómo funciona según el README del repositorio (stack, versión, evidencia) y un paquete animado recorre la línea.
- **Evolución:** Gantt 2009 → 2026 con cargos y competencias, cursor del año activo y ficha del hito (reemplaza las 12 filas grandes).
- **Rails:** sin barras de progreso decorativas; panel de reserva compacto y mapa de actividad real de GitHub (contributionCalendar) que ocupa el espacio libre.
