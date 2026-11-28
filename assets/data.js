// Datos unificados del CV web — Oscar Pierre Reyes Briones (2026)
// Fuente: curriculum/CV actualizado.pdf + verificación de sitios activos.

export const PROFILE = {
  fullName: "Oscar Pierre Reyes Briones",
  shortName: "Oscar Pierre",
  monogram: "OP·RB",
  location: "Lima, Perú",
  role: "Ingeniero Industrial · Procesos e IA Aplicada",
  summary:
    "Más de 15 años transformando ideas y procesos complejos en soluciones rápidas, medibles y con IA, sin depender de licencias costosas.",
  photo: "assets/pierre.png",
  email: "peru.labs.pe@gmail.com",
  linkedinUrl: "https://linkedin.com/in/sr-reyes-briones",
  linkedinLabel: "LinkedIn",
  keyFacts: [
    { value: "15+", label: "años de experiencia" },
    { value: "36", label: "despachos articulados" },
    { value: "9", label: "soluciones activas" },
    { value: "ISO 42001", label: "gobernanza de IA" },
  ],
  trustBadge: {
    title: "Entorno reservado y compromiso continuo",
    body:
      "Labor continua en la OCE-FEDTID (coordinación nacional de 36 despachos fiscales especializados): manejo responsable de información reservada, estatutos internos, trazabilidad y estándares ISO/IEC 42001 e ISO 27001.",
  },
};

// Recorrido lúdico de evolución (interactivo y auto-avanzable)
export const EVOLUTION_STEPS = [
  {
    id: "idea",
    step: "01",
    label: "Idea / Reto",
    title: "Entender el proceso real",
    desc: "Mapeo BPMN 2.0 y lectura normativa para ubicar el cuello de botella real antes de construir nada.",
    outcome: "Diagnóstico claro en horas",
    tone: "orange",
  },
  {
    id: "diseno",
    step: "02",
    label: "Sin licencias",
    title: "Arquitectura ligera y abierta",
    desc: "Flujos limpios con herramientas abiertas y modelos locales o en nube, sin atarse a licencias costosas.",
    outcome: "Menor costo y cero fricción",
    tone: "yellow",
  },
  {
    id: "ia",
    step: "03",
    label: "IA Aplicada",
    title: "Prototipo funcional vivo",
    desc: "Asistentes documentales, observatorios, tableros y calculadoras con validación humana y confidencialidad.",
    outcome: "Soluciones listas en días",
    tone: "mint",
  },
  {
    id: "impacto",
    step: "04",
    label: "Medible",
    title: "Control y evolución continua",
    desc: "Indicadores verificables, trazabilidad documental y adopción real por el equipo desde el primer día.",
    outcome: "Flujos rápidos y auditables",
    tone: "sky",
  },
];

// 8 soluciones web en vivo verificadas + 1 sistema interno reservado (ATLAS · Edición TID sin enlace).
export const LIVE_PROJECTS = [
  {
    id: "capta",
    name: "CAPTA",
    category: "Despliegue de datos",
    url: "https://capta.click/",
    displayHost: "capta.click",
    what: "Consulta de empresas, proveedores, importaciones y territorios con datos públicos del Perú.",
    solves: "Acelera búsqueda comercial y análisis de proveedores sin licencias privadas.",
    tags: ["Empresas", "Territorios", "Datos"],
    tone: "orange",
    reserved: false,
  },
  {
    id: "atlas",
    name: "ATLAS · Edición TID",
    category: "Sistema interno reservado",
    url: null,
    displayHost: "Uso institucional reservado",
    what: "Plataforma interna de monitoreo, mapas territoriales y analítica para 36 despachos fiscales especializados.",
    solves: "Centraliza carga laboral, indicadores y alertas tempranas bajo reserva y trazabilidad.",
    tags: ["Interno", "Tableros", "Reserva"],
    tone: "yellow",
    reserved: true,
  },
  {
    id: "nino",
    name: "Observatorio El Niño",
    category: "Proyección climática",
    url: "https://nino.andesnova.solutions",
    displayHost: "nino.andesnova.solutions",
    what: "Índices de El Niño/La Niña, puntos críticos (ANA, INGEMMET, CENEPRED) e impactos por distrito.",
    solves: "Visualiza rutas de agua y proyecta escenarios de riesgo para prevención territorial.",
    tags: ["Clima", "Mapas", "Riesgo"],
    tone: "sky",
    reserved: false,
  },
  {
    id: "andesnova",
    name: "AndesNova Solutions",
    category: "Transformación con IA",
    url: "https://www.andesnova.solutions/",
    displayHost: "andesnova.solutions",
    what: "Metodología IA-First con agentes y automatizaciones ligeras desplegables en días.",
    solves: "Reduce costos y licencias transformando tareas repetitivas en flujos medibles.",
    tags: ["IA-First", "Procesos", "PYME"],
    tone: "mint",
    reserved: false,
  },
  {
    id: "justipenal",
    name: "JustiPenal Perú",
    category: "Consulta normativa",
    url: "https://justipenal.andesnova.solutions",
    displayHost: "justipenal.andesnova.solutions",
    what: "Guía del sistema penal peruano: delitos, calculadora de penas, plazos procesales y normativa.",
    solves: "Facilita verificar plazos, tipificaciones y fuentes del Código Penal al instante.",
    tags: ["Penal", "Plazos", "Normativa"],
    tone: "lavender",
    reserved: false,
  },
  {
    id: "prevenir",
    name: "Prevenir Perú · IPERC",
    category: "Gestión SST / ISO",
    url: "https://oprbguitar.github.io/IPERC-Matriz/",
    displayHost: "IPERC-Matriz",
    what: "Observatorio SST/SSOMA con matriz IPERC, analítica SUNAFIL, guías y normativa verificada.",
    solves: "Ordena cumplimiento preventivo y evaluación de riesgos laborales en un solo lugar.",
    tags: ["IPERC", "SSOMA", "SUNAFIL"],
    tone: "mint",
    reserved: false,
  },
  {
    id: "govisor",
    name: "GoVisor",
    category: "Observatorio ciudadano",
    url: "https://gobierno.quest/",
    displayHost: "gobierno.quest",
    what: "Seguimiento ciudadano del Gobierno del Perú 2026–2031: promesas, gabinete, presupuesto y normas.",
    solves: "Convierte datos públicos dispersos en evidencia trazable a su fuente oficial.",
    tags: ["Transparencia", "Normas", "Datos"],
    tone: "coral",
    reserved: false,
  },
  {
    id: "sociotecnico",
    name: "Explorador Socio-Técnico",
    category: "Simulación sistémica",
    url: "https://oprbguitar.github.io/explorador-sociotecnico/",
    displayHost: "explorador-sociotecnico",
    what: "Grafo causal de cinco ejes para el Perú con relaciones reforzadoras, balanceadoras e indicadores.",
    solves: "Permite simular escenarios nacionales, regionales y locales antes de intervenir.",
    tags: ["Grafo", "Escenarios", "Sistemas"],
    tone: "sky",
    reserved: false,
  },
  {
    id: "horizonte",
    name: "Horizonte · La Ruta",
    category: "Proyección ciudadana",
    url: "https://simulacion.amauta.online",
    displayHost: "simulacion.amauta.online",
    what: "Simulador interactivo de 30 años de vida, vivienda por etapas, educación y trabajo en el Perú.",
    solves: "Traduce cifras oficiales en una proyección clara de decisiones de largo plazo.",
    tags: ["Simulador", "Vivienda", "Perú"],
    tone: "orange",
    reserved: false,
  },
];

export const TOOL_GROUPS = [
  {
    title: "IA & Asistentes",
    items: [
      { name: "Claude", logo: "assets/logos/claude.svg" },
      { name: "Gemini", logo: "assets/logos/gemini.svg" },
      { name: "ChatGPT", logo: "assets/logos/openai.svg" },
      { name: "NotebookLM", logo: "assets/logos/notebooklm.svg" },
      { name: "Perplexity", logo: "assets/logos/perplexity.svg" },
      { name: "Ollama", logo: "assets/logos/ollama.svg" },
      { name: "Grok", logo: "assets/logos/grok.svg" },
      { name: "Copilot", logo: "assets/logos/copilot.svg" },
    ],
  },
  {
    title: "Datos & Procesos",
    items: [
      { name: "Power BI", logo: "assets/logos/powerbi.svg" },
      { name: "Excel", logo: "assets/logos/excel.svg" },
      { name: "SQL", logo: "assets/logos/postgresql.svg" },
      { name: "Python", logo: "assets/logos/python.svg" },
      { name: "SQLite", logo: "assets/logos/sqlite.svg" },
      { name: "BPMN 2.0", logo: "assets/logos/bpmn.svg" },
    ],
  },
  {
    title: "Nube & Estado",
    items: [
      { name: "Workspace", logo: "assets/logos/google.svg" },
      { name: "Apps Script", logo: "assets/logos/googleappsscript.svg" },
      { name: "Cloudflare", logo: "assets/logos/cloudflare.svg" },
      { name: "GitHub", logo: "assets/logos/github.svg" },
      { name: "Docker", logo: "assets/logos/docker.svg" },
      { name: "SIGA / SIAF", logo: "assets/logos/estado.svg" },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: "2021 – actual",
    org: "Ministerio Público – OCE-FEDTID",
    role: "Coordinador Administrativo y Especialista en Procesos",
    summary:
      "Articulación de 36 despachos fiscales a nivel nacional, convenio DEVIDA (POA y saldos), contrataciones (TDR, SIGA-MEF, conformidad y pago) y desarrollo de ATLAS-FEDTID.",
    current: true,
  },
  {
    period: "2025 – 2026",
    org: "IFM Multiservicios S.A.C. (consultoría)",
    role: "Consultor en Procesos, Datos e IA Aplicada",
    summary:
      "Mapeo BPMN 2.0, archivo trazable, tableros KPI en Power BI, automatización en Apps Script, asistentes documentales con IA y desarrollo paralelo de personalERP.",
    current: false,
  },
  {
    period: "2015 – 2021",
    org: "Inmerzum",
    role: "Encargado de Producciones Digitales 3D",
    summary: "Control de versiones, documentación técnica y mejora continua del pipeline de producción digital.",
    current: false,
  },
  {
    period: "2014 – 2015",
    org: "Indra – Telefónica del Perú",
    role: "Analista de Procesos y Mejora Continua TI",
    summary: "Automatización de procesos operativos, bases de datos y tableros de gestión de riesgos.",
    current: false,
  },
  {
    period: "2012 – 2013",
    org: "Municipalidad Metropolitana de Lima",
    role: "Jefe de Estudios y Contratos (F-1) · Enc. Trámite Documentario (F-3)",
    summary: "Validación de contratos, resoluciones, mejoras al TUPA y seguimiento del POI.",
    current: false,
  },
  {
    period: "2009 – 2012",
    org: "Ministerio Público – Fiscalía de la Nación",
    role: "Analista de Procesos y Asistente Administrativo TI",
    summary: "Documentación del Sistema de Trámite Documentario y soporte funcional (reconocimiento oficial 2011).",
    current: false,
  },
];

export const EDUCATION_GROUPS = [
  {
    group: "Pregrado y base técnica",
    tone: "orange",
    items: [
      { title: "Bachiller en Ingeniería Industrial", org: "Universidad Continental · 2025" },
      { title: "Estudios de Ingeniería de Sistemas", org: "UPC · 2012–2014" },
      { title: "Computación e Informática", org: "Instituto CIBERTEC · 2008–2010" },
    ],
  },
  {
    group: "IA, datos y gobernanza (2025–2026)",
    tone: "yellow",
    items: [
      { title: "Microsoft Power BI Data Analyst (8 cursos)", org: "Microsoft / Coursera · 2026" },
      { title: "ISO/IEC 42001:2023 Gestión de IA · AI Governance · LLMs", org: "LinkedIn Learning · 2025" },
      { title: "Python for Data Science, Data Engineering, SQL & Linux", org: "IBM / Coursera · 2025–2026" },
      { title: "ISO 27001:2022 Ciberseguridad · Gobernanza de Datos", org: "LinkedIn Learning · 2025" },
    ],
  },
  {
    group: "Proyectos, procesos y calidad",
    tone: "mint",
    items: [
      { title: "Google Project Management (7 cursos)", org: "Google / Coursera · 2026" },
      { title: "PMI Project Management Ready™ · Diplomado PMI (160 h)", org: "PMI 2024 · ISIL" },
      { title: "Lean Management N1 · Gestión de la Calidad", org: "Univ. Continental / LSSI · 2024–2025" },
      { title: "Gestión y Rediseño de Procesos Públicos", org: "PUCP · Contraloría · IPAE" },
    ],
  },
  {
    group: "Contrataciones y gestión pública",
    tone: "sky",
    items: [
      { title: "Ley N.° 32069 · Contratos Internacionales · BIM", org: "OECE · 2025" },
      { title: "SEACE 3.0 y Contratación con el Estado", org: "Netzun · 2025" },
      { title: "Prevención de Lavado de Activos · Gestión de Conflictos", org: "SBS/UIF · CEJDH · 2025" },
    ],
  },
];
