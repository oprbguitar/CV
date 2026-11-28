import {
  PROFILE,
  EVOLUTION_STEPS,
  LIVE_PROJECTS,
  EXTRA_LIVE_LINKS,
  CASE_FLOWS,
  TOOL_GROUPS,
  EXPERIENCE,
  EDUCATION_GROUPS,
} from "./data.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createAtlasMiniPreview() {
  const wrap = el("div", "atlas-mini-viz");
  wrap.innerHTML = `
    <svg viewBox="0 0 88 44" aria-hidden="true">
      <rect x="1" y="1" width="86" height="42" rx="4" fill="#FFF7EB" stroke="#E8D5BC" stroke-width="1.5" />
      <rect x="6" y="7" width="22" height="30" rx="2" fill="#FFEAD5" />
      <rect x="10" y="23" width="4" height="10" fill="#F97316" />
      <rect x="16" y="17" width="4" height="16" fill="#F5B700" />
      <rect x="22" y="12" width="4" height="21" fill="#2F9E68" />
      <rect x="33" y="7" width="48" height="16" rx="2" fill="#E5F0FF" />
      <polyline points="37,19 46,14 54,17 65,10 76,13" fill="none" stroke="#3B7DDD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="33" y="26" width="30" height="11" rx="2" fill="#FFF5C8" />
      <circle cx="75" cy="31" r="5" fill="#F97316" />
      <path d="M73.5 31.2l1.2 1.2 2.2-2.4" fill="none" stroke="#FFF" stroke-width="1.5" stroke-linecap="round" />
    </svg>
    <span>Panel interno reservado · 36 despachos · sin acceso público</span>
  `;
  return wrap;
}

function renderFocusPills() {
  const root = document.getElementById("focus-pills");
  if (!root) return;
  const frag = document.createDocumentFragment();
  PROFILE.focusPills.forEach((p) => frag.append(el("li", "", p)));
  root.replaceChildren(frag);
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  const frag = document.createDocumentFragment();

  LIVE_PROJECTS.forEach((p, idx) => {
    const isReserved = Boolean(p.reserved || !p.url);
    const tile = el(
      isReserved ? "article" : "a",
      `proj-tile tone-${p.tone}${isReserved ? " proj-reserved" : ""}`
    );

    if (!isReserved) {
      tile.href = p.url;
      tile.target = "_blank";
      tile.rel = "noopener noreferrer";
      tile.setAttribute("aria-label", `Abrir ${p.name} (${p.displayHost})`);
    }

    const body = el("div");
    const top = el("div", "proj-top");
    top.append(
      el("span", "proj-cat", p.category),
      el("span", "proj-num", String(idx + 1).padStart(2, "0"))
    );

    body.append(top, el("h3", "", p.name), el("p", "proj-what", p.what));

    if (isReserved) {
      body.append(createAtlasMiniPreview());
    } else {
      body.append(el("p", "proj-solves", p.solves));
      const tags = el("div", "proj-tags");
      p.tags.forEach((t) => tags.append(el("span", "", t)));
      body.append(tags);
    }

    const foot = el("div", "proj-foot");
    foot.append(
      el("span", "proj-host", p.displayHost),
      el("span", "proj-arrow", isReserved ? "🔒" : "↗")
    );

    tile.append(body, foot);
    frag.append(tile);
  });

  grid.replaceChildren(frag);

  const extraBar = document.getElementById("extra-links-bar");
  if (extraBar) {
    const eFrag = document.createDocumentFragment();
    eFrag.append(el("span", "extra-label", "También en vivo:"));
    EXTRA_LIVE_LINKS.forEach((item) => {
      const a = el("a", "extra-link");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.append(
        document.createTextNode(`${item.name} `),
        el("small", "", `· ${item.tag} ↗`)
      );
      eFrag.append(a);
    });
    extraBar.replaceChildren(eFrag);
  }
}

function renderCaseFlows() {
  const selector = document.getElementById("flow-selector");
  const stage = document.getElementById("flow-stage");
  if (!selector || !stage) return;

  const buttons = CASE_FLOWS.map((flow, idx) => {
    const btn = el("button", idx === 0 ? "flow-chip is-active" : "flow-chip", flow.label);
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(idx === 0));
    btn.addEventListener("click", () => selectFlow(idx));
    return btn;
  });
  selector.replaceChildren(...buttons);

  function selectFlow(idx) {
    const flow = CASE_FLOWS[idx];
    buttons.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    stage.className = `flow-stage tone-${flow.tone}`;

    const head = el("div", "flow-header");
    head.append(el("h3", "", flow.title));

    if (flow.reserved || !flow.url) {
      head.append(el("span", "flow-cta flow-cta-reserved", `🔒 ${flow.host}`));
    } else {
      const link = el("a", "flow-cta", `Abrir ${flow.host} ↗`);
      link.href = flow.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      head.append(link);
    }

    const pipe = el("div", "flow-pipeline");
    flow.stages.forEach((st, sIdx) => {
      const node = el("article", "flow-node");
      const top = el("div", "flow-node-top");
      top.append(el("span", "flow-node-num", st.num));
      if (sIdx < flow.stages.length - 1) {
        top.append(el("span", "flow-arrow-anim", "→"));
      } else {
        top.append(el("span", "flow-node-num", "Decisión ✓"));
      }
      node.append(top, el("h4", "", st.name), el("p", "", st.detail));
      pipe.append(node);
    });

    stage.replaceChildren(head, pipe);
  }

  selectFlow(0);
}

function renderEvolutionTrack() {
  const nodesRoot = document.getElementById("evo-nodes");
  const progress = document.getElementById("evo-progress");
  const runner = document.getElementById("evo-runner");
  const liveTitle = document.getElementById("evo-live-title");
  const liveOutcome = document.getElementById("evo-live-outcome");
  const playBtn = document.getElementById("evo-play-toggle");
  if (!nodesRoot) return;

  let activeIdx = 0;
  let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;

  const buttons = EVOLUTION_STEPS.map((st, idx) => {
    const btn = el("button", "evo-node");
    btn.type = "button";
    btn.append(
      el("span", "evo-node-num", st.step),
      el("span", "evo-node-lbl", st.label)
    );
    btn.addEventListener("click", () => {
      setStep(idx);
      if (playing) restartTimer();
    });
    return btn;
  });

  nodesRoot.replaceChildren(...buttons);

  function setStep(idx) {
    activeIdx = idx;
    const st = EVOLUTION_STEPS[idx];
    const pct = ((idx + 0.5) / EVOLUTION_STEPS.length) * 100;
    if (progress) progress.style.width = `${pct}%`;
    if (runner) runner.style.left = `${pct}%`;
    if (liveTitle) liveTitle.textContent = st.title;
    if (liveOutcome) liveOutcome.textContent = st.outcome;

    buttons.forEach((b, i) => {
      b.classList.toggle("is-active", i === idx);
      b.setAttribute("aria-pressed", String(i === idx));
    });
  }

  function restartTimer() {
    clearInterval(timer);
    if (!playing) return;
    timer = setInterval(() => {
      setStep((activeIdx + 1) % EVOLUTION_STEPS.length);
    }, 3200);
  }

  if (playBtn) {
    const syncPlayBtn = () => {
      playBtn.setAttribute("aria-pressed", String(playing));
      playBtn.textContent = playing ? "❚❚ Auto" : "▶ Seguir";
    };
    syncPlayBtn();
    playBtn.addEventListener("click", () => {
      playing = !playing;
      syncPlayBtn();
      if (playing) restartTimer();
      else clearInterval(timer);
    });
  }

  setStep(0);
  restartTimer();
}

function renderEvolutionBoard() {
  const board = document.getElementById("evo-board");
  if (!board) return;
  const frag = document.createDocumentFragment();
  EVOLUTION_STEPS.forEach((st) => {
    const box = el("article", `evo-step-box tone-${st.tone}`);
    const head = el("div", "proj-top");
    head.append(
      el("span", "proj-cat", st.label),
      el("span", "proj-num", st.step)
    );
    const meta = el("div", "evo-meta-row");
    meta.append(
      el("span", "evo-tools", st.tools),
      el("span", "evo-step-outcome", st.outcome)
    );
    box.append(
      head,
      el("h3", "", st.title),
      el("p", "", st.desc),
      el("div", "evo-ba", st.beforeAfter),
      meta
    );
    frag.append(box);
  });
  board.replaceChildren(frag);
}

function renderCareer() {
  const grid = document.getElementById("career-grid");
  if (!grid) return;
  const frag = document.createDocumentFragment();
  EXPERIENCE.forEach((item) => {
    const box = el("article", item.current ? "career-item is-current" : "career-item");
    const body = el("div");
    body.append(
      el("span", "career-period", item.period),
      el("h3", "", item.role),
      el("p", "career-org", item.org),
      el("p", "career-summary", item.summary)
    );
    const tags = el("div", "proj-tags");
    item.tags.forEach((t) => tags.append(el("span", "", t)));
    box.append(body, tags);
    frag.append(box);
  });
  grid.replaceChildren(frag);
}

function renderEducation() {
  const grid = document.getElementById("edu-grid");
  if (!grid) return;
  const frag = document.createDocumentFragment();
  EDUCATION_GROUPS.forEach((g) => {
    const box = el("article", `edu-box tone-${g.tone}`);
    box.append(el("h3", "", g.group));
    const ul = el("ul", "edu-list");
    g.items.forEach((it) => {
      const li = el("li");
      li.append(el("strong", "", it.title), el("span", "", it.org));
      ul.append(li);
    });
    box.append(ul);
    frag.append(box);
  });
  grid.replaceChildren(frag);
}

function renderFactsAndTools() {
  const factsGrid = document.getElementById("facts-grid");
  if (factsGrid) {
    const frag = document.createDocumentFragment();
    PROFILE.keyFacts.forEach((f) => {
      const box = el("div", "fact-box");
      box.append(el("dt", "", f.value), el("dd", "", f.label));
      frag.append(box);
    });
    factsGrid.replaceChildren(frag);
  }

  const toolsRoot = document.getElementById("tools-groups");
  if (toolsRoot) {
    const frag = document.createDocumentFragment();
    TOOL_GROUPS.forEach((group) => {
      const wrap = el("div", "tool-group");
      wrap.append(el("h3", "", group.title));
      const chips = el("div", "tool-chips");
      group.items.forEach((tool) => {
        const chip = el("div", "tool-chip");
        const img = el("img");
        img.src = tool.logo;
        img.alt = tool.name;
        img.width = 18;
        img.height = 18;
        img.loading = "lazy";
        chip.append(img, el("span", "", tool.name));
        chips.append(chip);
      });
      wrap.append(chips);
      frag.append(wrap);
    });
    toolsRoot.replaceChildren(frag);
  }
}

function initMiniTabs() {
  const tabBar = document.getElementById("mini-tabs");
  const hint = document.getElementById("stage-hint");
  if (!tabBar) return;

  const hints = {
    soluciones: "8 enlaces web + 1 sistema interno reservado (+3 visores abajo)",
    flujos: "Selecciona un proyecto para ver cómo sus fuentes alimentan decisiones",
    evolucion: "Fases conceptuales con IA aplicada y sin licencias innecesarias",
    trayectoria: "Más de 15 años en gestión pública, procesos y mejora continua",
    formacion: "Cursos y certificaciones actualizadas 2024–2026",
  };

  const tabs = Array.from(tabBar.querySelectorAll(".mini-tab"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        const panel = document.getElementById(`panel-${t.dataset.tab}`);
        if (panel) {
          panel.hidden = !active;
          panel.classList.toggle("is-active", active);
        }
      });
      if (hint && hints[target]) hint.textContent = hints[target];
    });
  });
}

function initThemeAndCopy() {
  const toggle = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("cv-theme");
  let mode = saved === "dark" ? "dark" : "light";

  const apply = () => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem("cv-theme", mode);
    if (toggle) {
      toggle.textContent = mode === "dark" ? "☀ Claro" : "☾ Oscuro";
    }
  };
  apply();

  if (toggle) {
    toggle.addEventListener("click", () => {
      mode = mode === "dark" ? "light" : "dark";
      apply();
    });
  }

  const copyBtn = document.getElementById("copy-email-btn");
  const copyLbl = document.getElementById("copy-email-label");
  if (copyBtn && copyLbl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copyLbl.textContent = "Correo copiado ✓";
        setTimeout(() => {
          copyLbl.textContent = PROFILE.email;
        }, 2000);
      } catch {
        window.location.href = `mailto:${PROFILE.email}`;
      }
    });
  }
}

renderFocusPills();
renderProjects();
renderCaseFlows();
renderEvolutionTrack();
renderEvolutionBoard();
renderCareer();
renderEducation();
renderFactsAndTools();
initMiniTabs();
initThemeAndCopy();
