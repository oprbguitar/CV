// Datos actualizados del perfil, soluciones web verificadas, trayectoria y formación.
// Fuente: curriculum/CV actualizado.pdf + auditoría de portafolio web 2026.

export const PROFILE = {
  fullName: "Oscar Pierre Reyes Briones",
  monogram: "OP·RB",
  location: "Lima, Perú",
  role: "Bachiller en Ingeniería Industrial · Procesos, Datos e IA Aplicada",
  headline: "Transformo ideas y procesos complejos en soluciones rápidas, medibles y con IA.",
  subheadline:
    "Más de 15 años ordenando flujos en el sector público y privado. Aplico inteligencia artificial, analítica y diseño de procesos para resolver cuellos de botella reales sin depender de licencias costosas.",
  photo: "assets/pierre.png",
  email: "peru.labs.pe@gmail.com",
  linkedinUrl: "https://linkedin.com/in/sr-reyes-briones",
  linkedinLabel: "linkedin.com/in/sr-reyes-briones",
  keyFacts: [
    { value: "15+", label: "años optimizando procesos y gestión" },
    { value: "36", label: "despachos fiscales articulados a nivel nacional" },
    { value: "10", label: "soluciones web verificadas en línea" },
    { value: "ISO 42001", label: "formación en gobernanza de IA y datos" },
  ],
  trustStatement: {
    eyebrow: "Confidencialidad y compromiso institucional",
    title: "Rigor continuo en entornos de información reservada",
    body:
      "Desempeñarme en la Oficina de Coordinación y Enlace de las Fiscalías Especializadas en Delitos de Tráfico Ilícito de Drogas (OCE-FEDTID) —órgano que articula 36 despachos fiscales a nivel nacional— implica trabajar cada día con información reservada bajo estándares y estatutos internos estrictos. Ese marco aporta disciplina operativa, discreción, trazabilidad documental y compromiso sostenido en cada solución que diseño.",
    pillars: [
      "Manejo responsable de información reservada y estatutos internos",
      "Supervisión humana y criterios ISO/IEC 42001:2023 e ISO 27001:2022",
      "Flujos auditables, medibles y sin dependencia de licencias innecesarias",
    ],
  },
};

export const METHODOLOGY_PHASES = [
  {
    step: "01",
    title: "Diagnóstico real del proceso",
    detail:
      "Mapeo en BPMN 2.0, lectura normativa y detección de cuellos de botella antes de tocar cualquier herramienta.",
  },
  {
    step: "02",
    title: "Arquitectura abierta y sin sobrecostos",
    detail:
      "Soluciones web ligeras, modelos locales o en nube y automatizaciones limpias sin atar al equipo a licencias costosas.",
  },
  {
    step: "03",
    title: "Despliegue rápido con IA aplicada",
    detail:
      "Transformación de datos dispersos en tableros, observatorios, calculadoras y asistentes con validación humana.",
  },
  {
    step: "04",
    title: "Control, trazabilidad y adopción",
    detail:
      "Indicadores medibles, documentación clara y capacitación práctica para que el flujo funcione desde el primer día.",
  },
];

// Solo enlaces web verificados y activos (sin repositorios GitHub).
export const LIVE_PROJECTS = [
  {
    id: "capta",
    name: "CAPTA",
    subtitle: "Inteligencia empresarial y territorial del Perú",
    url: "https://capta.click/",
    displayHost: "capta.click",
    category: "datos",
    categoryLabel: "Despliegue de datos",
    badge: "Plataforma en vivo",
    featured: true,
    what:
      "Plataforma de consulta empresarial que integra datos públicos de empresas, proveedores, importaciones, actividades económicas y territorios del Perú.",
    solves:
      "Facilita la búsqueda comercial, la validación de proveedores y la detección rápida de oportunidades territoriales sin depender de licencias privadas de inteligencia comercial.",
    tags: ["Empresas", "Proveedores", "Territorios", "Datos públicos"],
  },
  {
    id: "atlas",
    name: "ATLAS · Edición TID",
    subtitle: "Monitoreo, gestión y analítica institucional",
    url: "https://atlas.andesnova.solutions",
    displayHost: "atlas.andesnova.solutions",
    category: "operativo",
    categoryLabel: "Resolución operativa",
    badge: "Sistema institucional",
    featured: true,
    what:
      "Plataforma integral de seguimiento administrativo y operativo orientada a centralizar información de despachos especializados con tableros, mapas territoriales y alertas.",
    solves:
      "Resuelve la dispersión de reportes al convertir registros operativos en indicadores verificables, evaluación de carga laboral y apoyo directo a decisiones de gestión.",
    tags: ["Tableros", "Alertas tempranas", "Mapas", "Gestión"],
  },
  {
    id: "nino",
    name: "Observatorio El Niño · Perú",
    subtitle: "Riesgo climático e impactos territoriales",
    url: "https://nino.andesnova.solutions",
    displayHost: "nino.andesnova.solutions",
    category: "proyeccion",
    categoryLabel: "Proyección y simulación",
    badge: "Observatorio en vivo",
    featured: true,
    what:
      "Observatorio territorial de El Niño y La Niña en el Perú con índices climáticos, puntos críticos (ANA, INGEMMET, CENEPRED), cauces y comparación entre episodios.",
    solves:
      "Permite explorar impactos por departamento, provincia y distrito, visualizar rutas de agua y proyectar escenarios de riesgo para prevención territorial.",
    tags: ["Clima", "Puntos críticos", "Escenarios", "Mapas"],
  },
  {
    id: "andesnova",
    name: "AndesNova Solutions",
    subtitle: "Activación de IA real para pequeñas empresas",
    url: "https://www.andesnova.solutions/",
    displayHost: "andesnova.solutions",
    category: "operativo",
    categoryLabel: "Resolución operativa",
    badge: "Portal de soluciones",
    featured: false,
    what:
      "Portal de propuesta y metodología IA-First con agentes y automatizaciones ligeras desplegables en días, en entorno local o nube.",
    solves:
      "Reduce costos operativos y dependencia de software complejo al convertir procesos repetitivos en flujos medibles y sostenibles.",
    tags: ["IA aplicada", "Procesos", "Menos licencias"],
  },
  {
    id: "justipenal",
    name: "JustiPenal Perú",
    subtitle: "Guía interactiva y consulta del sistema penal",
    url: "https://justipenal.andesnova.solutions",
    displayHost: "justipenal.andesnova.solutions",
    category: "operativo",
    categoryLabel: "Resolución operativa",
    badge: "Guía interactiva",
    featured: false,
    what:
      "Herramienta de consulta estructurada sobre derecho penal peruano: delitos y penas, cálculo de penas, teoría del caso, plazos procesales, medidas coercitivas y normativa.",
    solves:
      "Acelera la verificación de plazos, tipificaciones y fuentes oficiales del Código Penal y Procesal Penal en una interfaz clara y navegable.",
    tags: ["Normativa", "Plazos", "Cálculo de penas"],
  },
  {
    id: "prevenir",
    name: "Observatorio Prevenir Perú",
    subtitle: "Seguridad, salud en el trabajo (IPERC) e ISO",
    url: "https://oprbguitar.github.io/IPERC-Matriz/",
    displayHost: "IPERC-Matriz",
    category: "operativo",
    categoryLabel: "Resolución operativa",
    badge: "Gestión SST",
    featured: false,
    what:
      "Observatorio de SST, SSOMA y normas ISO con matriz IPERC, analítica SUNAFIL, línea de tiempo normativa, guías descargables y enlaces oficiales verificados.",
    solves:
      "Ordena el cumplimiento preventivo y la evaluación de riesgos laborales en un solo espacio práctico de consulta y trazabilidad.",
    tags: ["IPERC", "SSOMA", "SUNAFIL", "ISO"],
  },
  {
    id: "govisor",
    name: "GoVisor",
    subtitle: "Observatorio ciudadano del Gobierno del Perú",
    url: "https://gobierno.quest/",
    displayHost: "gobierno.quest",
    category: "datos",
    categoryLabel: "Despliegue de datos",
    badge: "Observatorio ciudadano",
    featured: false,
    what:
      "Plataforma independiente de seguimiento del Gobierno del Perú 2026–2031: primeros 100 días, promesas frente a evidencia, gabinete, presupuesto y normas oficiales.",
    solves:
      "Transforma información pública dispersa en seguimiento trazable a la fuente oficial para lectura ciudadana rápida y verificable.",
    tags: ["Transparencia", "Presupuesto", "Normas"],
  },
  {
    id: "sociotecnico",
    name: "Explorador Socio-Técnico",
    subtitle: "Mapa sistémico de cinco ejes para el Perú",
    url: "https://oprbguitar.github.io/explorador-sociotecnico/",
    displayHost: "explorador-sociotecnico",
    category: "proyeccion",
    categoryLabel: "Proyección y simulación",
    badge: "Modelo sistémico",
    featured: false,
    what:
      "Explorador interactivo de grafos causales que modela relaciones reforzadoras y balanceadoras, indicadores y escenarios a nivel nacional, regional y local.",
    solves:
      "Facilita comprender interdependencias complejas y comparar escenarios sistémicos antes de diseñar intervenciones o políticas.",
    tags: ["Grafo causal", "Indicadores", "Escenarios"],
  },
  {
    id: "horizonte",
    name: "Horizonte · La Ruta",
    subtitle: "Simulador de 30 años de vida y vivienda en Perú",
    url: "https://simulacion.amauta.online",
    displayHost: "simulacion.amauta.online",
    category: "proyeccion",
    categoryLabel: "Proyección y simulación",
    badge: "Simulador en vivo",
    featured: false,
    what:
      "Simulación interactiva de decisiones de vivienda, construcción por etapas, familia, educación y trabajo en el Perú, con cada cifra enlazada a su entidad oficial.",
    solves:
      "Convierte estadísticas socioeconómicas en una proyección tangible y comprensible para evaluar trayectorias y costos de largo plazo.",
    tags: ["Simulación", "Vivienda", "Datos oficiales"],
  },
  {
    id: "primer-timbre",
    name: "El primer timbre",
    subtitle: "Libro digital interactivo educativo",
    url: "https://oprbguitar.github.io/bookdemo/",
    displayHost: "El primer timbre",
    category: "datos",
    categoryLabel: "Despliegue de datos",
    badge: "Publicación interactiva",
    featured: false,
    what:
      "Experiencia narrativa digital de 10 capítulos con audio, actividades y guía para familias sobre la transición de primaria a secundaria en el Perú.",
    solves:
      "Demuestra cómo transformar contenido educativo y humano en una web accesible, clara y disfrutable desde cualquier dispositivo.",
    tags: ["Educación", "Narrativa web", "Accesible"],
  },
];

export const TOOL_GROUPS = [
  {
    title: "IA generativa y asistentes",
    note: "Razonamiento, síntesis documental, prototipado y ejecución local privada.",
    items: [
      { name: "Claude", logo: "assets/logos/claude.svg" },
      { name: "Google Gemini", logo: "assets/logos/gemini.svg" },
      { name: "ChatGPT / OpenAI", logo: "assets/logos/openai.svg" },
      { name: "NotebookLM", logo: "assets/logos/notebooklm.svg" },
      { name: "Perplexity", logo: "assets/logos/perplexity.svg" },
      { name: "Ollama (local)", logo: "assets/logos/ollama.svg" },
      { name: "Grok", logo: "assets/logos/grok.svg" },
      { name: "Copilot", logo: "assets/logos/copilot.svg" },
    ],
  },
  {
    title: "Datos, analítica y procesos",
    note: "Modelado, depuración, indicadores de gestión y rediseño BPMN.",
    items: [
      { name: "Power BI", logo: "assets/logos/powerbi.svg" },
      { name: "Excel avanzado", logo: "assets/logos/excel.svg" },
      { name: "SQL / PostgreSQL", logo: "assets/logos/postgresql.svg" },
      { name: "Python", logo: "assets/logos/python.svg" },
      { name: "SQLite", logo: "assets/logos/sqlite.svg" },
      { name: "BPMN 2.0", logo: "assets/logos/bpmn.svg" },
    ],
  },
  {
    title: "Automatización y despliegue ligero",
    note: "Publicación web rápida, flujos sin licencias pesadas y entornos reproducibles.",
    items: [
      { name: "Google Workspace", logo: "assets/logos/google.svg" },
      { name: "Apps Script", logo: "assets/logos/googleappsscript.svg" },
      { name: "Cloudflare", logo: "assets/logos/cloudflare.svg" },
      { name: "GitHub", logo: "assets/logos/github.svg" },
      { name: "Docker", logo: "assets/logos/docker.svg" },
      { name: "Node.js", logo: "assets/logos/nodedotjs.svg" },
      { name: "Hugging Face", logo: "assets/logos/huggingface.svg" },
      { name: "Linux", logo: "assets/logos/linux.svg" },
    ],
  },
  {
    title: "Sistemas del Estado peruano",
    note: "Gestión presupuestal, contrataciones y trámite documentario institucional.",
    items: [
      { name: "SIGA-MEF", logo: "assets/logos/estado.svg" },
      { name: "SIAF-MEF", logo: "assets/logos/estado.svg" },
      { name: "SEACE 3.0", logo: "assets/logos/estado.svg" },
      { name: "CEA · SGF · MEF", logo: "assets/logos/estado.svg" },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: "2021 – actualidad",
    org: "Ministerio Público – Fiscalía de la Nación (OCE-FEDTID)",
    role: "Coordinador Administrativo y Especialista en Gestión por Procesos",
    summary:
      "Articulación administrativa, presupuestal y tecnológica para 36 despachos fiscales especializados a nivel nacional. Gestión del convenio con DEVIDA (POA, saldos y avance físico-financiero), flujo completo de contrataciones (TDR, SIGA-MEF, conformidad y pago), coordinación interinstitucional (DIRANDRO, MININTER, SUNAT, RENIEC, OSIPTEL) y creación de ATLAS-FEDTID.",
    highlight: true,
  },
  {
    period: "Jul 2025 – Oct 2026",
    org: "IFM Multiservicios S.A.C. (consultoría en paralelo)",
    role: "Consultor en Mejora de Procesos, Gestión Documentaria y Analítica",
    summary:
      "Ejecución en 5 etapas con cierre satisfactorio: mapeo BPMN 2.0 (PHVA), archivo físico/digital trazable, tableros KPI en Power BI y Excel avanzado, automatización con Google Apps Script y configuración de asistentes documentarios con IA bajo criterios de confidencialidad. Desarrollo paralelo de personalERP con OCR y consultas asistidas.",
    highlight: false,
  },
  {
    period: "2015 – 2021",
    org: "Inmerzum",
    role: "Encargado de Producciones Digitales 3D",
    summary:
      "Gestión integral de activos digitales, control de versiones, documentación de procedimientos técnicos y mejora continua del pipeline de producción.",
    highlight: false,
  },
  {
    period: "2014 – 2015",
    org: "Indra – Telefónica del Perú",
    role: "Analista de Procesos y Mejora Continua TI",
    summary:
      "Diagnóstico y automatización de procesos operativos en entornos de TI; bases de datos y tableros de control para gestión de riesgos y cumplimiento.",
    highlight: false,
  },
  {
    period: "2012 – 2013",
    org: "Municipalidad Metropolitana de Lima",
    role: "Jefe de División de Estudios y Contratos (F-1) · Enc. Subgerencia de Trámite Documentario (F-3)",
    summary:
      "Dirección de procedimientos administrativos, validación de contratos y resoluciones, adecuaciones al TUPA y seguimiento del Plan Operativo Institucional.",
    highlight: false,
  },
  {
    period: "2009 – 2012",
    org: "Ministerio Público – Fiscalía de la Nación",
    role: "Analista de Procesos y Asistente Administrativo (Oficina de Sistemas / Secretaría General)",
    summary:
      "Levantamiento y documentación del Sistema de Trámite Documentario y soporte funcional a sistemas institucionales. Reconocimiento y felicitación oficial por resolución (2011).",
    highlight: false,
  },
];

export const EDUCATION_GROUPS = [
  {
    group: "Formación base",
    items: [
      { title: "Bachiller en Ingeniería Industrial", org: "Universidad Continental", year: "2025" },
      { title: "Estudios de Ingeniería de Sistemas", org: "Universidad Peruana de Ciencias Aplicadas (UPC)", year: "2012–2014" },
      { title: "Computación e Informática", org: "Instituto CIBERTEC", year: "2008–2010" },
    ],
  },
  {
    group: "IA, datos y gobernanza (certificados)",
    items: [
      { title: "Microsoft Power BI Data Analyst (8 cursos: ETL, modelado y visualización)", org: "Microsoft / Coursera", year: "2026" },
      { title: "ISO/IEC 42001:2023 Gestión de IA (AIMS) · AI Governance · LLMs · Synthetic Data", org: "LinkedIn Learning", year: "2025" },
      { title: "Python for Data Science & AI · Data Engineering · SQL · Linux Shell", org: "IBM / Coursera", year: "2025–2026" },
      { title: "ISO 27001:2022 Ciberseguridad · Gobernanza de Datos · ISO/IEC 20000-1", org: "LinkedIn Learning", year: "2025" },
    ],
  },
  {
    group: "Proyectos, procesos y calidad",
    items: [
      { title: "Google Project Management Professional Certificate (7 cursos)", org: "Google / Coursera", year: "2026" },
      { title: "Project Management Ready™ · Diplomado Gestión de Proyectos (160 h)", org: "PMI (2024) · ISIL", year: "2024" },
      { title: "Lean Management Nivel 1 · Certificación progresiva en Gestión de la Calidad", org: "Univ. Continental / LSSI", year: "2024–2025" },
      { title: "Gestión y Rediseño de Procesos en Administración Pública", org: "PUCP · Contraloría · IPAE", year: "2011–2013" },
    ],
  },
  {
    group: "Contrataciones y gestión pública",
    items: [
      { title: "Ley N.° 32069 (Nuevos procedimientos) · Contratos internacionales · BIM", org: "OECE", year: "2025" },
      { title: "SEACE 3.0 y proceso de contratación pública", org: "Netzun", year: "2025" },
      { title: "Prevención de Lavado de Activos · Gestión de Conflictos · Ética Pública", org: "SBS / UIF-Perú · CEJDH", year: "2025" },
    ],
  },
];
