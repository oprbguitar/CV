import {
  PROFILE,
  LIVE_PROJECTS,
  EXTRA_LIVE_LINKS,
  CASE_FLOWS,
  METHOD_STEPS,
  TIMELINE,
  MILESTONES,
  GITHUB_ACTIVITY,
  LIVE_UPDATES,
  TOOL_GROUPS,
  STATE_SYSTEMS,
  EXPERIENCE,
  EDUCATION_GROUPS,
} from "./data.js";

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function chips(list, className = "tag-row") {
  const row = el("div", className);
  list.forEach((t) => row.append(el("span", "chip", t)));
  return row;
}

// Ciclo automático reutilizable (se detiene con prefers-reduced-motion)
function cycle(count, ms, onStep) {
  let idx = 0;
  let timer = null;
  const go = (i) => {
    idx = (i + count) % count;
    onStep(idx);
  };
  const start = () => {
    clearInterval(timer);
    if (!REDUCED) timer = setInterval(() => go(idx + 1), ms);
  };
  go(0);
  start();
  return {
    set(i) {
      go(i);
      start();
    },
  };
}

/* ---------- RAIL IZQUIERDO ---------- */
function renderLeft() {
  const facts = document.getElementById("facts-grid");
  facts.replaceChildren(
    ...PROFILE.keyFacts.map((f) => {
      const box = el("div", "fact-box");
      const dt = el("dt", "", f.value === null ? f.text : `0${f.suffix}`);
      if (f.value !== null) dt.dataset.target = String(f.value);
      dt.dataset.suffix = f.suffix || "";
      box.append(dt, el("dd", "", f.label));
      return box;
    })
  );

  facts.querySelectorAll("dt[data-target]").forEach((dt) => {
    const target = Number(dt.dataset.target);
    const suffix = dt.dataset.suffix;
    if (REDUCED) {
      dt.textContent = `${target}${suffix}`;
      return;
    }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1200);
      dt.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  document.getElementById("trust-pillars").replaceChildren(...PROFILE.trustPillars.map((t) => el("li", "", t)));
  document.getElementById("partner-chips").replaceChildren(...PROFILE.partners.map((t) => el("span", "chip", t)));
}

/* ---------- SOLUCIONES ---------- */
function atlasViz() {
  const wrap = el("div", "atlas-viz");
  wrap.innerHTML = `
    <svg viewBox="0 0 88 44" aria-hidden="true">
      <rect x="1" y="1" width="86" height="42" rx="4" fill="#FFF7EB" stroke="#E6D2B8" stroke-width="1.5"/>
      <rect class="bar" x="8" y="20" width="5" height="17" fill="#F97316"/>
      <rect class="bar" x="15" y="13" width="5" height="24" fill="#F5B700"/>
      <rect class="bar" x="22" y="9" width="5" height="28" fill="#2F9E68"/>
      <rect x="33" y="7" width="48" height="16" rx="2" fill="#E5F0FF"/>
      <polyline points="37,19 46,14 54,17 65,10 76,13" fill="none" stroke="#3B7DDD" stroke-width="2" stroke-linecap="round"/>
      <rect x="33" y="26" width="30" height="11" rx="2" fill="#FFF5C8"/>
      <circle cx="75" cy="31" r="5" fill="#F97316"/>
    </svg>
    <span>Tableros · mapas · alertas<br/>Acceso restringido 🔒</span>`;
  return wrap;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.replaceChildren(
    ...LIVE_PROJECTS.map((p, i) => {
      const reserved = Boolean(p.reserved || !p.url);
      const tile = el(reserved ? "article" : "a", `proj-tile tone-${p.tone}${reserved ? " proj-reserved" : ""}`);
      if (!reserved) {
        tile.href = p.url;
        tile.target = "_blank";
        tile.rel = "noopener noreferrer";
        tile.setAttribute("aria-label", `Abrir ${p.name} (${p.displayHost})`);
      }
      const top = el("div", "card-top");
      top.append(el("span", "card-cat", p.category), el("span", "card-num", String(i + 1).padStart(2, "0")));
      tile.append(top, el("h3", "", p.name), el("p", "proj-what", p.what));
      if (reserved) tile.append(atlasViz());
      else tile.append(el("p", "proj-solves", p.solves), chips(p.tags));
      const foot = el("div", "proj-foot");
      foot.append(el("span", "proj-host", p.displayHost), el("span", "proj-arrow", reserved ? "🔒" : "↗"));
      tile.append(foot);
      return tile;
    })
  );

  const bar = document.getElementById("extra-links-bar");
  const label = el("span", "mini-label", "También en vivo");
  bar.replaceChildren(
    label,
    ...EXTRA_LIVE_LINKS.map((item) => {
      const a = el("a", "extra-link");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.append(document.createTextNode(item.name), el("small", "", `· ${item.tag} ↗`));
      return a;
    })
  );
}

/* ---------- FLUJOS: fuentes → 5 estados → decisión ---------- */
let flowCycle = null;

function renderFlows() {
  const chipsRoot = document.getElementById("flow-chips");
  const head = document.getElementById("flow-head");
  const srcCol = document.getElementById("flow-sources");
  const steps = document.getElementById("flow-steps");
  const out = document.getElementById("flow-out");

  const buttons = CASE_FLOWS.map((f, i) => {
    const b = el("button", "flow-chip");
    b.type = "button";
    b.dataset.tone = f.tone;
    b.append(el("i"), document.createTextNode(f.label));
    if (f.reserved) b.append(el("small", "", "🔒"));
    b.addEventListener("click", () => select(i));
    return b;
  });
  chipsRoot.replaceChildren(...buttons);

  function select(i) {
    const f = CASE_FLOWS[i];
    buttons.forEach((b, j) => {
      b.classList.toggle("is-active", i === j);
      b.setAttribute("aria-pressed", String(i === j));
    });

    // Cabecera: título + propósito | stack y estado del repositorio | enlace
    head.className = `flow-head tone-${f.tone}`;
    const copy = el("div", "flow-copy");
    copy.append(el("h3", "", f.title), el("p", "", f.purpose));
    const meta = el("div", "flow-meta");
    const repo = el("span", "flow-repo");
    repo.append(el("b", "", "GitHub"), document.createTextNode(` ${f.repo}`));
    meta.append(repo, chips(f.stack, "tag-row flow-stack"));
    let cta;
    if (f.reserved || !f.url) {
      cta = el("span", "flow-cta is-reserved", `🔒 ${f.host}`);
    } else {
      cta = el("a", "flow-cta", `Abrir ${f.host} ↗`);
      cta.href = f.url;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
    }
    const side = el("div", "flow-side");
    side.append(meta, cta);
    head.replaceChildren(copy, side);

    // Fuentes (entrada)
    srcCol.replaceChildren(el("span", "flow-lane-label", "Entra"), chips(f.sources, "tag-row flow-src"));

    // Estados del flujo: cada fila muestra qué hace, cómo (según el repo) y la evidencia
    const packet = el("span", "flow-packet");
    const nodes = f.nodes.map((n, k) => {
      const li = el("li", "flow-step");
      li.tabIndex = 0;
      const name = el("div", "flow-step-name");
      name.append(el("strong", "", n.name), el("span", "", n.text));
      li.append(el("span", "flow-dot", String(k + 1)), name, el("p", "flow-step-detail", n.detail), chips(n.facts || [], "tag-row flow-facts"));
      const go = () => flowCycle && flowCycle.set(k);
      li.addEventListener("click", go);
      li.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
      return li;
    });
    steps.replaceChildren(packet, ...nodes);

    // Salida: decisión + métricas
    const metrics = el("div", "flow-metrics");
    f.metrics.forEach((m) => {
      const box = el("div", "flow-metric");
      box.append(el("b", "", m.v), el("span", "", m.l));
      metrics.append(box);
    });
    const dec = el("div", "flow-dec");
    dec.append(el("span", "mini-label", "Decisión que habilita"), el("p", "flow-decision", f.decision));
    out.replaceChildren(el("span", "flow-lane-label", "Sale"), dec, metrics);
    out.className = `flow-out tone-${f.tone}`;

    flowCycle = cycle(nodes.length, 2800, (k) => {
      nodes.forEach((n, j) => {
        n.classList.toggle("is-active", j === k);
        n.classList.toggle("is-done", j < k);
      });
      steps.dataset.k = String(k);
      placePacket();
    });
  }

  function placePacket() {
    const node = steps.querySelectorAll(".flow-step")[Number(steps.dataset.k || 0)];
    const packet = steps.querySelector(".flow-packet");
    if (node && packet) packet.style.transform = `translateY(${node.offsetTop + node.offsetHeight / 2}px)`;
  }
  window.addEventListener("resize", placePacket);
  document.querySelector('[data-tab="flujos"]').addEventListener("click", () => requestAnimationFrame(placePacket));

  select(0);
}

/* ---------- EVOLUCIÓN: Gantt 2009 → 2026 ---------- */
function renderEvolution() {
  document.getElementById("method-strip").replaceChildren(
    ...METHOD_STEPS.map((m) => {
      const s = el("div", `method-step tone-${m.tone}`);
      const copy = el("div");
      copy.append(el("strong", "", m.title), el("span", "", m.text));
      s.append(el("b", "", m.step), copy);
      return s;
    })
  );

  const { from, to, roles, skills } = TIMELINE;
  const years = to - from + 1;
  const gantt = document.getElementById("gantt");
  gantt.style.setProperty("--years", years);
  const col = (y) => y - from + 2;
  const nodes = [];
  let row = 1;

  // Cursor del año activo (detrás de las barras)
  const cursor = el("div", "gantt-cursor");
  cursor.style.gridRow = `1 / span ${roles.length + skills.length + 4}`;
  nodes.push(cursor);
  for (let y = from; y <= to; y++) {
    const g = el("i", "gantt-guide");
    g.style.gridRow = cursor.style.gridRow;
    g.style.gridColumn = col(y);
    nodes.push(g);
  }

  // Eje de años
  nodes.push(Object.assign(el("span", "gantt-axis-label", "Año"), { style: `grid-row:${row};grid-column:1` }));
  const yearCells = [];
  for (let y = from; y <= to; y++) {
    const c = el("span", (y - from) % 2 ? "gantt-year is-alt" : "gantt-year", `'${String(y).slice(2)}`);
    c.style.gridRow = row;
    c.style.gridColumn = col(y);
    yearCells.push(c);
    nodes.push(c);
  }
  row++;

  // Hitos (puntos clicables)
  nodes.push(Object.assign(el("span", "gantt-group", "Hitos"), { style: `grid-row:${row};grid-column:1` }));
  const dots = MILESTONES.map((m, i) => {
    const d = el("button", "gantt-dot");
    d.type = "button";
    d.title = `${m.year} · ${m.title}`;
    d.setAttribute("aria-label", `${m.year}: ${m.title}`);
    d.style.gridRow = row;
    d.style.gridColumn = col(m.year);
    d.addEventListener("click", () => msCycle.set(i));
    nodes.push(d);
    return d;
  });
  row++;

  const lane = (item, cls, label, inner) => {
    nodes.push(Object.assign(el("span", "gantt-label", label), { style: `grid-row:${row};grid-column:1` }));
    const bar = el("div", `gantt-bar ${cls} tone-${item.tone}`);
    bar.style.gridRow = row;
    bar.style.gridColumn = `${col(item.start)} / ${col(item.end) + 1}`;
    bar.title = `${item.label} · ${item.start}–${item.end}`;
    if (inner) {
      const txt = el("span");
      txt.append(el("b", "", inner), document.createTextNode(` ${item.start}–${item.end === to ? "hoy" : item.end}`));
      bar.append(txt);
    }
    bar.dataset.start = item.start;
    bar.dataset.end = item.end;
    nodes.push(bar);
    row++;
    return bar;
  };

  nodes.push(Object.assign(el("span", "gantt-group", "Cargos"), { style: `grid-row:${row};grid-column:1 / -1` }));
  row++;
  const bars = roles.map((r) => lane(r, "is-role", r.label, r.short));
  nodes.push(Object.assign(el("span", "gantt-group", "Competencias"), { style: `grid-row:${row};grid-column:1 / -1` }));
  row++;
  bars.push(...skills.map((s) => lane(s, "is-skill", s.label, s.label)));

  gantt.replaceChildren(...nodes);

  // Ficha del hito + cifras
  const card = document.getElementById("ms-card");
  const stats = document.getElementById("evo-stats");
  [
    ["17", "años de trayectoria"],
    ["6", "organizaciones"],
    ["12", "soluciones activas"],
  ].forEach(([v, l]) => {
    const b = el("div", "evo-stat");
    b.append(el("b", "", v), el("span", "", l));
    stats.append(b);
  });

  const msCycle = cycle(MILESTONES.length, 3000, (k) => {
    const m = MILESTONES[k];
    dots.forEach((d, j) => {
      d.classList.toggle("is-active", j === k);
      d.classList.toggle("is-done", j < k);
    });
    yearCells.forEach((c, j) => c.classList.toggle("is-active", from + j === m.year));
    cursor.style.gridColumn = col(m.year);
    bars.forEach((b) => b.classList.toggle("is-live", m.year >= Number(b.dataset.start) && m.year <= Number(b.dataset.end)));

    const nav = el("div", "ms-nav");
    const prev = el("button", "ms-btn", "‹");
    prev.type = "button";
    prev.setAttribute("aria-label", "Hito anterior");
    prev.addEventListener("click", () => msCycle.set(k - 1));
    const next = el("button", "ms-btn", "›");
    next.type = "button";
    next.setAttribute("aria-label", "Hito siguiente");
    next.addEventListener("click", () => msCycle.set(k + 1));
    nav.append(prev, el("span", "", `${k + 1}/${MILESTONES.length}`), next);
    const copy = el("div", "ms-copy");
    copy.append(el("h4", "", m.title), el("p", "", m.text));
    card.replaceChildren(el("span", "ms-year", String(m.year)), copy, nav);
  });
}

/* ---------- ACTIVIDAD GITHUB (rail izquierdo) ---------- */
function renderActivity() {
  const { from, days, total, commits, repos } = GITHUB_ACTIVITY;
  const start = new Date(`${from}T12:00:00`);
  const offset = (start.getDay() + 6) % 7; // semana inicia lunes
  const cells = Array(offset).fill(null).concat(days);
  const weeks = Math.ceil(cells.length / 7);
  const map = document.getElementById("heatmap");
  map.style.setProperty("--weeks", weeks);
  map.setAttribute("aria-label", `${total} contribuciones en GitHub desde junio de 2026`);
  const level = (n) => (n === 0 ? 0 : n < 5 ? 1 : n < 12 ? 2 : n < 25 ? 3 : 4);
  map.replaceChildren(
    ...cells.map((n, i) => {
      const c = el("i");
      if (n === null) c.className = "is-empty";
      else {
        c.dataset.l = String(level(n));
        const d = new Date(start);
        d.setDate(d.getDate() + i - offset);
        c.title = `${n} contribuciones · ${d.toLocaleDateString("es-PE", { day: "2-digit", month: "short" })}`;
        if (!REDUCED) c.style.animationDelay = `${Math.floor(i / 7) * 22}ms`;
      }
      return c;
    })
  );
  document.getElementById("activity-range").textContent = "jun – nov 2026";
  document.getElementById("activity-stats").replaceChildren(
    ...[
      [total.toLocaleString("es-PE"), "contribuciones"],
      [String(commits), "commits"],
      [String(repos), "repositorios"],
    ].map(([v, l]) => {
      const s = el("div", "activity-stat");
      s.append(el("b", "", v), el("span", "", l));
      return s;
    })
  );
}

/* ---------- TRAYECTORIA Y FORMACIÓN ---------- */
function renderCareer() {
  document.getElementById("career-grid").replaceChildren(
    ...EXPERIENCE.map((x) => {
      const box = el("article", x.current ? "career-item is-current" : "career-item");
      box.append(
        el("span", "career-period", x.period),
        el("h3", "", x.role),
        el("p", "career-org", x.org),
        el("p", "career-summary", x.summary),
        chips(x.tags)
      );
      return box;
    })
  );
}

function renderEducation() {
  document.getElementById("edu-grid").replaceChildren(
    ...EDUCATION_GROUPS.map((g) => {
      const box = el("article", `edu-box tone-${g.tone}`);
      const ul = el("ul", "edu-list");
      g.items.forEach((it) => {
        const li = el("li");
        li.append(el("strong", "", it.title), el("span", "", it.org));
        ul.append(li);
      });
      box.append(el("h3", "", g.group), ul);
      return box;
    })
  );
}

/* ---------- RAIL DERECHO ---------- */
function renderRight() {
  document.getElementById("tools-groups").replaceChildren(
    ...TOOL_GROUPS.map((g) => {
      const wrap = el("div", "tool-group");
      const grid = el("div", "tool-chips");
      g.items.forEach((t) => {
        const c = el("div", "tool-chip");
        const img = el("img");
        img.src = t.logo;
        img.alt = "";
        img.width = 16;
        img.height = 16;
        c.title = t.name;
        c.append(img, el("span", "", t.name));
        grid.append(c);
      });
      wrap.append(el("h3", "", g.title), grid);
      return wrap;
    })
  );

  document.getElementById("state-chips").replaceChildren(...STATE_SYSTEMS.map((s) => el("span", "chip", s)));

  const list = document.getElementById("updates-list");
  const items = LIVE_UPDATES.map((u) => {
    const li = el("li", "update-item");
    const h = el("div", "update-head");
    h.append(el("strong", "", u.project), el("em", "", `${u.tag} · ${u.date}`));
    li.append(h, el("p", "", u.text));
    return li;
  });
  list.replaceChildren(...items);
  cycle(items.length, 3200, (k) => items.forEach((it, j) => it.classList.toggle("is-active", j === k)));
}

/* ---------- TABS, TEMA Y CORREO ---------- */
function initTabs() {
  const hints = {
    soluciones: "8 enlaces web · 1 sistema interno reservado · 3 visores más",
    flujos: "Fuente oficial → 5 estados → decisión · según cada repositorio",
    evolucion: "Cargos y competencias 2009 → 2026 · clic en un hito",
    trayectoria: "15+ años en gestión pública, procesos y mejora continua",
    formacion: "Formación y certificaciones actualizadas 2024–2026",
  };
  const hint = document.getElementById("stage-hint");
  const tabs = Array.from(document.querySelectorAll(".mini-tab"));
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
        const panel = document.getElementById(`panel-${t.dataset.tab}`);
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      });
      hint.textContent = hints[tab.dataset.tab] || "";
    })
  );
}

function initThemeAndCopy() {
  const toggle = document.getElementById("theme-toggle");
  let mode = localStorage.getItem("cv-theme") === "dark" ? "dark" : "light";
  const apply = () => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem("cv-theme", mode);
    toggle.textContent = mode === "dark" ? "☀ Claro" : "☾ Oscuro";
  };
  apply();
  toggle.addEventListener("click", () => {
    mode = mode === "dark" ? "light" : "dark";
    apply();
  });

  const btn = document.getElementById("copy-email-btn");
  const lbl = document.getElementById("copy-email-label");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      lbl.textContent = "Correo copiado ✓";
      setTimeout(() => (lbl.textContent = PROFILE.email), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
}

renderLeft();
renderProjects();
renderFlows();
renderEvolution();
renderActivity();
renderCareer();
renderEducation();
renderRight();
initTabs();
initThemeAndCopy();
