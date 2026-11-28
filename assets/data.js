// Datos unificados del CV web — Oscar Pierre Reyes Briones (2026)
// Fuente: curriculum/CV actualizado.pdf + auditoría de sitios web verificados.

export const PROFILE = {
  fullName: "Oscar Pierre Reyes Briones",
  shortName: "Oscar Pierre",
  monogram: "OP·RB",
  location: "Lima, Perú",
  role: "Ingeniero Industrial · Procesos e IA Aplicada",
  summary:
    "Más de 15 años convirtiendo ideas y procesos complejos en soluciones rápidas, medibles y con IA, sin depender de licencias costosas.",
  focusPills: ["BPMN 2.0 y flujos", "IA sin licencias", "Datos medibles"],
  photo: "assets/pierre.png",
  email: "peru.labs.pe@gmail.com",
  linkedinUrl: "https://linkedin.com/in/sr-reyes-briones",
  linkedinLabel: "LinkedIn",
  keyFacts: [
    { value: "15+", label: "años de experiencia" },
    { value: "36", label: "despachos articulados" },
    { value: "12", label: "soluciones activas" },
    { value: "ISO 42001", label: "gobernanza de IA" },
  ],
};

// Recorrido lúdico de evolución (interactivo y auto-avanzable)
export const EVOLUTION_STEPS = [
  {
    id: "idea",
    step: "01",
    label: "Idea / Reto",
    title: "Diagnóstico del proceso real",
    desc: "Levantamiento en BPMN 2.0, lectura de normativa vigente y detección de cuellos de botella antes de construir tecnología.",
    tools: "BPMN 2.0 · Entrevistas · Normativa",
    beforeAfter: "De tareas dispersas → mapa claro de responsabilidades y tiempos.",
    outcome: "Diagnóstico claro en horas",
    tone: "orange",
  },
  {
    id: "diseno",
    step: "02",
    label: "Sin licencias",
    title: "Arquitectura abierta y ágil",
    desc: "Condensación de fuentes públicas e internas en estructuras ligeras (web estática, SQLite, Cloudflare o IA local), sin licencias costosas.",
    tools: "SQL · Python · Ollama · Cloudflare",
    beforeAfter: "De software costoso y rígido → solución propia, liviana y escalable.",
    outcome: "Menor costo y cero fricción",
    tone: "yellow",
  },
  {
    id: "ia",
    step: "03",
    label: "IA Aplicada",
    title: "Visor, simulador o asistente vivo",
    desc: "Construcción de observatorios, calculadoras, tableros y asistentes documentales con reglas verificables y supervisión humana.",
    tools: "Claude · Gemini · Power BI · Apps Script",
    beforeAfter: "De PDFs y Excel manuales → consulta inmediata y trazable a la fuente.",
    outcome: "Soluciones listas en días",
    tone: "mint",
  },
  {
    id: "impacto",
    step: "04",
    label: "Medible",
    title: "Decisión rápida y trazabilidad",
    desc: "Indicadores de gestión, alertas tempranas, control de versiones y transferencia práctica al equipo bajo criterios ISO 42001 e ISO 27001.",
    tools: "KPIs · ISO 42001 · ISO 27001 · Capacitación",
    beforeAfter: "De intuición lenta → decisiones oportunas respaldadas en evidencia.",
    outcome: "Flujos rápidos y auditables",
    tone: "sky",
  },
];

// 9 soluciones principales en cuadrícula 3x3 (8 enlaces web activos + 1 sistema interno reservado sin enlace)
export const LIVE_PROJECTS = [
  {
    id: "capta",
    name: "CAPTA",
    category: "Inteligencia empresarial",
    url: "https://capta.click/",
    displayHost: "capta.click",
    what: "Condensa datos públicos de SUNAT, proveedores, importaciones y territorios del Perú con filtros rápidos.",
    solves: "Contrasta información pública y alterna para evaluar proveedores y oportunidades comerciales al instante.",
    tags: ["SUNAT", "Proveedores", "Filtros"],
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
    solves: "Condensa carga laboral, indicadores y alertas tempranas bajo reserva y trazabilidad.",
    tags: ["Interno", "36 despachos", "Reserva"],
    tone: "yellow",
    reserved: true,
  },
  {
    id: "nino",
    name: "Observatorio El Niño",
    category: "Proyección climática",
    url: "https://nino.andesnova.solutions",
    displayHost: "nino.andesnova.solutions",
    what: "Cruza índices climáticos con puntos críticos de ANA, INGEMMET y CENEPRED por departamento y distrito.",
    solves: "Simula rutas de agua e impactos por episodio para anticipar riesgos y decisiones territoriales.",
    tags: ["CENEPRED", "ANA", "Simulación"],
    tone: "sky",
    reserved: false,
  },
  {
    id: "amauta",
    name: "Amauta · Derechos",
    category: "Orientación ciudadana IA",
    url: "https://amauta.online",
    displayHost: "amauta.online",
    what: "Asistente ciudadano gratuito sobre trabajo, familia, alquileres, deudas, denuncias y reclamos en el Perú.",
    solves: "Traduce normas legales dispersas en orientación práctica y comprensible en segundos.",
    tags: ["Derechos", "IA", "Ciudadano"],
    tone: "mint",
    reserved: false,
  },
  {
    id: "ruta-amauta",
    name: "Ruta Amauta · Becas",
    category: "Buscador educativo",
    url: "https://ruta.amauta.online/",
    displayHost: "ruta.amauta.online",
    what: "Buscador de becas, maestrías, doctorados y diplomados vigentes con contraste oficial de SUNEDU.",
    solves: "Filtra convocatorias reales para peruanos en Perú y extranjero sin perder tiempo en páginas sueltas.",
    tags: ["SUNEDU", "Becas", "Posgrado"],
    tone: "lavender",
    reserved: false,
  },
  {
    id: "contrataciones",
    name: "ContrataRadar Perú",
    category: "Contrataciones públicas",
    url: "https://oprbguitar.github.io/contrataciones/",
    displayHost: "ContrataRadar",
    what: "Consolida consulta, seguimiento y análisis de procesos de contratación pública en un visor ágil.",
    solves: "Reduce tiempos de revisión normativa y facilita decisiones trazables en compras del Estado.",
    tags: ["SEACE", "Ley 32069", "Gestión"],
    tone: "orange",
    reserved: false,
  },
  {
    id: "justipenal",
    name: "JustiPenal Perú",
    category: "Consulta penal",
    url: "https://justipenal.andesnova.solutions",
    displayHost: "justipenal.andesnova.solutions",
    what: "Guía del sistema penal peruano: delitos, calculadora de penas, teoría del caso, plazos y medidas coercitivas.",
    solves: "Acelera la verificación exacta de plazos procesales y tipificaciones con enlace a fuentes oficiales.",
    tags: ["Código Penal", "Plazos", "Cálculo"],
    tone: "lavender",
    reserved: false,
  },
  {
    id: "prevenir",
    name: "Prevenir Perú · IPERC",
    category: "Gestión SST / SSOMA",
    url: "https://oprbguitar.github.io/IPERC-Matriz/",
    displayHost: "IPERC-Matriz",
    what: "Reúne normativa SST/SSOMA e ISO verificada, matriz IPERC interactiva, guías y analítica SUNAFIL.",
    solves: "Canaliza obligaciones preventivas en una matriz operativa lista para auditorías y control de riesgos.",
    tags: ["IPERC", "SUNAFIL", "ISO"],
    tone: "mint",
    reserved: false,
  },
  {
    id: "govisor",
    name: "GoVisor",
    category: "Observatorio ciudadano",
    url: "https://gobierno.quest/",
    displayHost: "gobierno.quest",
    what: "Seguimiento independiente del Gobierno 2026–2031: 100 días, promesas, gabinete, presupuesto y normas.",
    solves: "Condensa evidencia oficial trazable a la fuente para evaluar cumplimiento público con rapidez.",
    tags: ["Transparencia", "Normas", "MEF"],
    tone: "coral",
    reserved: false,
  },
];

// Ecosistema adicional verificado en vivo (barra compacta dentro de Soluciones)
export const EXTRA_LIVE_LINKS = [
  { name: "AndesNova Solutions", url: "https://www.andesnova.solutions/", tag: "IA-First PYME" },
  { name: "Horizonte · La Ruta", url: "https://simulacion.amauta.online", tag: "Simulador 30 años" },
  { name: "Presupuesto Perú · MEF", url: "https://oprbguitar.github.io/presupuesto/", tag: "Ejecución 2026" },
];

// NUEVO TAB INTERACTIVO: Cómo se extrae, condensa y convierte información pública/interna en decisiones
export const CASE_FLOWS = [
  {
    id: "capta",
    label: "CAPTA · SUNAT",
    title: "CAPTA: inteligencia empresarial con datos públicos SUNAT",
    url: "https://capta.click/",
    host: "capta.click",
    reserved: false,
    tone: "orange",
    stages: [
      {
        num: "01",
        name: "Fuentes oficiales",
        detail: "Se extrae información pública de SUNAT, actividades económicas, importaciones y referencias territoriales.",
      },
      {
        num: "02",
        name: "Condensación y contraste",
        detail: "Se normalizan registros y se cruzan datos públicos con variables alternas para limpiar ruido y duplicados.",
      },
      {
        num: "03",
        name: "Visor y filtrado ágil",
        detail: "Buscador web instantáneo por RUC, rubro, proveedor y ubicación, sin depender de licencias privadas.",
      },
      {
        num: "04",
        name: "¿Para qué sirve?",
        detail: "Acelera la validación de proveedores, análisis de mercado y decisiones comerciales con evidencia real.",
      },
    ],
  },
  {
    id: "nino",
    label: "El Niño · CENEPRED",
    title: "Observatorio El Niño: fuentes oficiales y simulación territorial",
    url: "https://nino.andesnova.solutions",
    host: "nino.andesnova.solutions",
    reserved: false,
    tone: "sky",
    stages: [
      {
        num: "01",
        name: "Fuentes oficiales",
        detail: "Integración de puntos críticos de CENEPRED, ANA, INGEMMET, índices climáticos y cauces HydroRIVERS.",
      },
      {
        num: "02",
        name: "Condensación territorial",
        detail: "Se estructuran impactos históricos por departamento, provincia y distrito junto a rutas de agua y quebradas.",
      },
      {
        num: "03",
        name: "Visor y simulación",
        detail: "Mapa interactivo con comparación entre episodios de El Niño/La Niña y capas animadas de riesgo hídrico.",
      },
      {
        num: "04",
        name: "¿Para qué sirve?",
        detail: "Permite anticipar zonas críticas, priorizar prevención y respaldar decisiones de gestión del riesgo.",
      },
    ],
  },
  {
    id: "atlas",
    label: "ATLAS · Interno",
    title: "ATLAS · Edición TID: flujo reservado de 36 despachos fiscales",
    url: null,
    host: "Sistema interno reservado",
    reserved: true,
    tone: "yellow",
    stages: [
      {
        num: "01",
        name: "Registros dispersos",
        detail: "Información operativa, administrativa y de producción generada en 36 despachos fiscales a nivel nacional.",
      },
      {
        num: "02",
        name: "Estandarización segura",
        detail: "Centralización bajo estatutos internos, reglas de validación, trazabilidad y control de reserva.",
      },
      {
        num: "03",
        name: "Tableros y alertas",
        detail: "Indicadores de gestión, mapas territoriales, brechas de atención, proyecciones y alertas tempranas.",
      },
      {
        num: "04",
        name: "¿Para qué sirve?",
        detail: "Equilibra carga laboral, prioriza recursos y sustenta decisiones oportunas de alta dirección.",
      },
    ],
  },
  {
    id: "iperc",
    label: "Prevenir · IPERC",
    title: "Prevenir Perú: normativa oficial SST y matriz IPERC operativa",
    url: "https://oprbguitar.github.io/IPERC-Matriz/",
    host: "IPERC-Matriz",
    reserved: false,
    tone: "mint",
    stages: [
      {
        num: "01",
        name: "Fuentes oficiales",
        detail: "Recopilación de normativa SST, SSOMA, estándares ISO y criterios de fiscalización de SUNAFIL.",
      },
      {
        num: "02",
        name: "Orden y trazabilidad",
        detail: "Cada requisito legal queda enlazado a su fuente oficial y clasificado en línea de tiempo y guías.",
      },
      {
        num: "03",
        name: "Matriz y analítica",
        detail: "Herramienta web interactiva de evaluación IPERC, analítica preventiva y recursos descargables.",
      },
      {
        num: "04",
        name: "¿Para qué sirve?",
        detail: "Reduce riesgos de sanción y acelera el diseño de controles preventivos en seguridad laboral.",
      },
    ],
  },
  {
    id: "govisor",
    label: "GoVisor · Gobierno",
    title: "GoVisor: canalización de evidencia pública para seguimiento",
    url: "https://gobierno.quest/",
    host: "gobierno.quest",
    reserved: false,
    tone: "coral",
    stages: [
      {
        num: "01",
        name: "Fuentes oficiales",
        detail: "Normas oficiales, nombramientos de gabinete, ejecución presupuestal y compromisos públicos 2026–2031.",
      },
      {
        num: "02",
        name: "Contraste trazable",
        detail: "Se vincula cada promesa o hito con su documento oficial para evitar información sin sustento.",
      },
      {
        num: "03",
        name: "Observatorio abierto",
        detail: "Tablero rápido por primeros 100 días, timeline, radar de nombramientos y avance presupuestal.",
      },
      {
        num: "04",
        name: "¿Para qué sirve?",
        detail: "Convierte datos estatales dispersos en lectura ejecutiva y transparente en minutos.",
      },
    ],
  },
  {
    id: "contrataciones",
    label: "ContrataRadar",
    title: "ContrataRadar: consulta rápida para contrataciones del Estado",
    url: "https://oprbguitar.github.io/contrataciones/",
    host: "ContrataRadar",
    reserved: false,
    tone: "lavender",
    stages: [
      {
        num: "01",
        name: "Marco normativo",
        detail: "Procesos de contratación pública, Ley N.° 32069, SEACE y flujos administrativos de requerimiento.",
      },
      {
        num: "02",
        name: "Condensación operativa",
        detail: "Se estructuran etapas, criterios y consultas clave para eliminar búsquedas manuales repetitivas.",
      },
      {
        num: "03",
        name: "Visor de consulta",
        detail: "Interfaz web directa para explorar procedimientos, plazos y puntos críticos de seguimiento.",
      },
      {
        num: "04",
        name: "¿Para qué sirve?",
        detail: "Disminuye reprocesos en TDR, selección y seguimiento, dando velocidad y seguridad a la gestión.",
      },
    ],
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
      "Articulación de 36 despachos fiscales a nivel nacional, convenio DEVIDA (POA, transferencias y saldos), contrataciones (TDR, SIGA-MEF, conformidad y pago) y creador de ATLAS-FEDTID.",
    tags: ["36 despachos", "DEVIDA", "SIGA-MEF", "ATLAS"],
    current: true,
  },
  {
    period: "2025 – 2026",
    org: "IFM Multiservicios S.A.C. (consultoría en paralelo)",
    role: "Consultor en Procesos, Gestión Documentaria e IA",
    summary:
      "5 etapas con cierre satisfactorio: mapeo BPMN 2.0 (PHVA), archivo físico/digital trazable, tableros Power BI, automatización Apps Script, asistentes IA y personalERP con OCR.",
    tags: ["BPMN 2.0", "Power BI", "Apps Script", "OCR / IA"],
    current: false,
  },
  {
    period: "2015 – 2021",
    org: "Inmerzum",
    role: "Encargado de Producciones Digitales 3D",
    summary:
      "Gestión del ciclo de activos digitales, control de versiones, documentación de procedimientos técnicos y mejora continua del pipeline de producción.",
    tags: ["Pipelines", "Versionado", "Mejora continua"],
    current: false,
  },
  {
    period: "2014 – 2015",
    org: "Indra – Telefónica del Perú",
    role: "Analista de Procesos y Mejora Continua TI",
    summary:
      "Diagnóstico y automatización de procesos operativos en entornos TI; bases de datos y tableros de control para gestión de riesgos y cumplimiento.",
    tags: ["Automatización TI", "Riesgos", "Tableros"],
    current: false,
  },
  {
    period: "2012 – 2013",
    org: "Municipalidad Metropolitana de Lima",
    role: "Jefe Estudios y Contratos (F-1) · Enc. Trámite Doc. (F-3)",
    summary:
      "Dirección de procedimientos administrativos, validación de contratos y resoluciones, adecuaciones al TUPA y seguimiento del Plan Operativo Institucional.",
    tags: ["Cargo F-1 / F-3", "TUPA", "Contratos"],
    current: false,
  },
  {
    period: "2009 – 2012",
    org: "Ministerio Público – Fiscalía de la Nación",
    role: "Analista de Procesos y Asistente Administrativo TI",
    summary:
      "Levantamiento y documentación del Sistema de Trámite Documentario y soporte funcional a sistemas institucionales. Reconocimiento por resolución (2011).",
    tags: ["Trámite Doc.", "Of. Sistemas", "Resolución 2011"],
    current: false,
  },
];

export const EDUCATION_GROUPS = [
  {
    group: "Pregrado y base técnica",
    tone: "orange",
    items: [
      { title: "Bachiller en Ingeniería Industrial", org: "Universidad Continental · 2025" },
      { title: "Estudios de Ingeniería de Sistemas", org: "Universidad Peruana de Ciencias Aplicadas (UPC) · 2012–2014" },
      { title: "Computación e Informática", org: "Instituto Superior CIBERTEC · 2008–2010" },
    ],
  },
  {
    group: "IA, datos y gobernanza (certificados 2025–2026)",
    tone: "yellow",
    items: [
      { title: "Microsoft Power BI Data Analyst (8 cursos: ETL, modelado y visualización)", org: "Microsoft / Coursera · 2026" },
      { title: "ISO/IEC 42001:2023 Gestión de IA (AIMS) · AI Governance · LLMs · Synthetic Data", org: "LinkedIn Learning · 2025" },
      { title: "Python for Data Science, Data Engineering, SQL & Linux Shell", org: "IBM / Coursera · 2025–2026" },
      { title: "ISO 27001:2022 Ciberseguridad · Gobernanza de Datos · ISO/IEC 20000-1", org: "LinkedIn Learning · 2025" },
    ],
  },
  {
    group: "Proyectos, procesos y calidad",
    tone: "mint",
    items: [
      { title: "Google Project Management Professional Certificate (7 cursos)", org: "Google / Coursera · 2026" },
      { title: "PMI Project Management Ready™ · Diplomado Gestión de Proyectos (160 h)", org: "PMI 2024 · ISIL" },
      { title: "Lean Management Nivel 1 · Certificación progresiva en Gestión de la Calidad", org: "Univ. Continental / LSSI · 2024–2025" },
      { title: "Enfoque, Gestión y Rediseño de Procesos en Administración Pública", org: "PUCP · Contraloría · IPAE" },
    ],
  },
  {
    group: "Contrataciones y gestión pública",
    tone: "sky",
    items: [
      { title: "Ley N.° 32069 (Nuevos procedimientos) · Contratos Internacionales · BIM", org: "OECE · 2025" },
      { title: "SEACE 3.0 y Proceso de Contratación con el Estado", org: "Netzun · 2025" },
      { title: "Prevención de Lavado de Activos · Gestión de Conflictos · Ética Pública", org: "SBS / UIF-Perú · CEJDH · 2025" },
      { title: "Inglés profesional (nivel intermedio / exdocente ICPNA)", org: "ICPNA" },
    ],
  },
];
