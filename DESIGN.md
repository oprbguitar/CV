# DESIGN.md — Portafolio y CV Web de Oscar Pierre Reyes Briones (2026)

## 1. Modo de superficie e intención
- **Modo:** `experience` (portafolio profesional narrativo e interactivo con consulta rápida de soluciones vivas).
- **Propósito:** Presentar a Oscar Pierre Reyes Briones no como programador tradicional, sino como especialista en transformar ideas y procesos complejos en soluciones rápidas, medibles y de bajo costo con inteligencia artificial, respaldado por más de 15 años de gestión pública/privada y compromiso continuo con información reservada.

## 2. Usuarios y tareas principales
- **Directivos públicos/privados y tomadores de decisión:** Entender en < 15 segundos el valor estratégico, la confiabilidad (manejo de información reservada y estándares internos) y explorar las 10 soluciones web desplegadas.
- **Equipos y aliados de transformación:** Revisar áreas de impacto, formación certificada 2024–2026, trayectoria y ecosistema de herramientas IA/datos.
- **Contacto directo:** Escribir por correo o abrir LinkedIn desde cualquier punto de la página.

## 3. Dirección visual (asignada por `design-pick.mjs`)
- **Arquetipo de layout:** Bandas a sangre contrastadas (`100%` del canvas, sin caja cerrada a 100vh), alternando bandas claras (`#F6F7F3`) y bandas carbón (`#191B18`) con cambios reales de densidad y ritmo.
- **Tipografía:**
  - Display: `Space Grotesk` (titulares arquitectónicos y cifras de impacto)
  - Cuerpo: `Noto Sans` (alta legibilidad en español, ≥ 16px)
  - Mono: `Space Mono` (etiquetas técnicas, índices, categorías y metadatos)
- **Paleta (Carbón + lima):**
  - `--ink: #191B18` · `--ink-soft: #4A5046`
  - `--surface: #F6F7F3` · `--surface-2: #E9ECE3` · `--line: #CDD4C5`
  - `--dark-bg: #191B18` · `--dark-panel: #232721` · `--dark-ink: #F6F7F3` · `--dark-muted: #C2C8BC` · `--dark-line: #343A31`
  - `--accent: #74B816` · `--accent-strong: #4B7A0B` (contraste AA sobre superficie clara) · `--accent-ink: #11140F`
  - `--support: #4263EB`
- **Geometría:** Bloque (`--radius: 0px`) con separadores firmes de `1px` y `2px`, sin sombras difusas ni esquinas redondeadas gigantes.
- **Motion:** Mínimo con propósito — transiciones breves (`160ms`) de borde, color y desplazamiento sutil de enlace, respetando `prefers-reduced-motion: reduce`.

## 4. Arquitectura de bandas (navegación simple, sin pestañas redundantes)
1. **Barra superior fija:** Identidad `OP·RB`, 4 anclas limpias (`Soluciones`, `Enfoque`, `Trayectoria`, `Herramientas`) y CTA de contacto directo.
2. **Banda 1 — Portada editorial a sangre (Clara):** Titular protagonista sobre transformar ideas y procesos con IA sin licencias innecesarias + retrato real (`assets/pierre.png`) encuadrado en bloque arquitectónico + bloque de confianza y compromiso institucional (entidad reservada / OCE-FEDTID).
3. **Banda 2 — Soluciones web en vivo (Carbón oscuro):** Directorio interactivo de las **10 soluciones web verificadas** (solo enlaces directos, sin repositorios GitHub), con filtro rápido por tipo de aporte (*Todas · Despliegue de datos · Resolución operativa · Proyección y simulación*) y ficha clara de qué hace y qué resuelve/facilita cada una.
4. **Banda 3 — Cómo transformo procesos + Estándar de reserva (Clara):** Modelo de trabajo en 4 fases conceptuales (sin licencias innecesarias, flujos rápidos y medibles) + columna dedicada a **Confidencialidad, gobernanza y compromiso continuo** (trabajo en entidad reservada, 36 despachos fiscales, ISO/IEC 42001 e ISO 27001).
5. **Banda 4 — Ecosistema de herramientas con logos reales (Superficie 2):** Logos vectoriales oficiales/reconocibles agrupados por rol (IA generativa y razonamiento, Datos y analítica, Automatización y nube, Sistemas del Estado).
6. **Banda 5 — Trayectoria y formación actualizada 2024–2026 (Clara + Carbón):** Línea temporal sobria de experiencia (OCE-FEDTID, IFM Multiservicios, Inmerzum, Indra–Telefónica, MML, Ministerio Público) y bloque estructurado de formación y certificaciones del CV actualizado.
7. **Banda 6 — Cierre y contacto a sangre (Carbón):** Invitación directa a conversar, correo y LinkedIn.

## 5. Responsive y Accesibilidad
- Verificado en `360px`, `768px`, `1280px` y `1600px`.
- Sin desbordamiento horizontal, objetivos táctiles ≥ 44px, contraste ≥ 4.5:1, foco visible (`2px solid var(--accent)` con `outline-offset: 2px`), un solo `<h1>`, landmarks semánticos y `aria-hidden` en iconos decorativos.

## 6. Anti-patrones prohibidos
- Sin Inter/Geist/Roboto, sin degradados morado→azul, sin blobs, sin glassmorphism, sin `border-radius` excesivo, sin caja rígida `100vh`, sin repositorios de GitHub expuestos, sin métricas inventadas.
