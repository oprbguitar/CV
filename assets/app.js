import {
  PROFILE,
  METHODOLOGY_PHASES,
  LIVE_PROJECTS,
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

function renderFacts() {
  const container = document.getElementById("facts-strip");
  if (!container) return;
  const frag = document.createDocumentFragment();
  PROFILE.keyFacts.forEach((item) => {
    const wrap = el("div", "fact-item");
    wrap.append(el("dt", "", item.value), el("dd", "", item.label));
    frag.append(wrap);
  });
  container.replaceChildren(frag);
}

function renderProjects(filter = "all") {
  const featuredRoot = document.getElementById("projects-featured");
  const dirRoot = document.getElementById("projects-directory");
  if (!featuredRoot || !dirRoot) return;

  const visible =
    filter === "all"
      ? LIVE_PROJECTS
      : LIVE_PROJECTS.filter((p) => p.category === filter);

  const featured = filter === "all" ? visible.filter((p) => p.featured) : [];
  const rest = filter === "all" ? visible.filter((p) => !p.featured) : visible;

  const featFrag = document.createDocumentFragment();
  featured.forEach((p, idx) => {
    const article = el("article", "featured-row");
    const num = el("span", "proj-index", String(idx + 1).padStart(2, "0"));

    const body = el("div");
    const meta = el("div", "proj-meta");
    meta.append(
      el("span", "proj-cat", p.categoryLabel),
      el("span", "", `· ${p.badge}`)
    );

    const title = el("h3", "proj-title", p.name);
    const sub = el("p", "proj-subtitle", p.subtitle);

    const details = el("div", "proj-details");
    const whatP = el("p");
    whatP.append(el("strong", "", "Qué hace"), document.createTextNode(p.what));
    const solvesP = el("p");
    solvesP.append(
      el("strong", "", "Qué resuelve / facilita"),
      document.createTextNode(p.solves)
    );
    details.append(whatP, solvesP);

    const tags = el("div", "proj-tags");
    p.tags.forEach((t) => tags.append(el("span", "", t)));

    body.append(meta, title, sub, details, tags);

    const link = el("a", "proj-link", `Abrir ${p.displayHost} ↗`);
    link.href = p.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Abrir ${p.name} en una nueva pestaña`);

    article.append(num, body, link);
    featFrag.append(article);
  });

  featuredRoot.replaceChildren(featFrag);
  featuredRoot.hidden = featured.length === 0;

  const dirFrag = document.createDocumentFragment();
  const offset = featured.length;
  rest.forEach((p, idx) => {
    const article = el("article", "dir-item");

    const top = el("div");
    const head = el("div", "dir-head");
    const meta = el("div", "proj-meta");
    meta.append(
      el("span", "proj-cat", p.categoryLabel),
      el("span", "", `· ${p.badge}`)
    );
    const num = el("span", "proj-index", String(offset + idx + 1).padStart(2, "0"));
    head.append(meta, num);

    const title = el("h3", "", p.name);
    const what = el("p", "dir-what", p.what);
    const solves = el("p", "dir-solves");
    solves.append(el("strong", "", "Aporte:"), document.createTextNode(p.solves));
    top.append(head, title, what, solves);

    const foot = el("div", "dir-foot");
    const tags = el("div", "proj-tags");
    p.tags.forEach((t) => tags.append(el("span", "", t)));

    const link = el("a", "proj-link", `Visitar ${p.displayHost} ↗`);
    link.href = p.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Visitar ${p.name} en una nueva pestaña`);

    foot.append(tags, link);
    article.append(top, foot);
    dirFrag.append(article);
  });

  dirRoot.replaceChildren(dirFrag);
}

function initFilters() {
  const bar = document.getElementById("project-filters");
  if (!bar) return;
  const buttons = Array.from(bar.querySelectorAll(".filter-btn"));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.filter || "all";
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjects(value);
    });
  });
}

function renderApproachAndTrust() {
  const phaseRoot = document.getElementById("phase-list");
  if (phaseRoot) {
    const frag = document.createDocumentFragment();
    METHODOLOGY_PHASES.forEach((ph) => {
      const li = el("li", "phase-item");
      const num = el("span", "phase-num", ph.step);
      const copy = el("div");
      copy.append(el("h3", "", ph.title), el("p", "", ph.detail));
      li.append(num, copy);
      frag.append(li);
    });
    phaseRoot.replaceChildren(frag);
  }

  const ts = PROFILE.trustStatement;
  const eyebrow = document.getElementById("trust-eyebrow");
  const title = document.getElementById("trust-title");
  const body = document.getElementById("trust-body");
  const pillars = document.getElementById("trust-pillars");

  if (eyebrow) eyebrow.textContent = ts.eyebrow;
  if (title) title.textContent = ts.title;
  if (body) body.textContent = ts.body;
  if (pillars) {
    const frag = document.createDocumentFragment();
    ts.pillars.forEach((txt) => frag.append(el("li", "", txt)));
    pillars.replaceChildren(frag);
  }
}

function renderTools() {
  const root = document.getElementById("tools-matrix");
  if (!root) return;
  const frag = document.createDocumentFragment();

  TOOL_GROUPS.forEach((group) => {
    const section = el("div", "tool-group");
    const head = el("div", "tool-group-head");
    head.append(el("h3", "", group.title), el("p", "", group.note));

    const grid = el("div", "tool-items");
    group.items.forEach((tool) => {
      const cell = el("div", "tool-cell");
      const img = el("img", "tool-logo");
      img.src = tool.logo;
      img.alt = `Logo de ${tool.name}`;
      img.width = 26;
      img.height = 26;
      img.loading = "lazy";
      cell.append(img, el("span", "tool-name", tool.name));
      grid.append(cell);
    });

    section.append(head, grid);
    frag.append(section);
  });

  root.replaceChildren(frag);
}

function renderCareerAndEducation() {
  const expRoot = document.getElementById("experience-list");
  if (expRoot) {
    const frag = document.createDocumentFragment();
    EXPERIENCE.forEach((item) => {
      const li = el(
        "li",
        item.highlight ? "timeline-item is-current" : "timeline-item"
      );
      li.append(
        el("span", "timeline-period", item.period),
        el("h4", "", item.role),
        el("p", "timeline-org", item.org),
        el("p", "timeline-summary", item.summary)
      );
      frag.append(li);
    });
    expRoot.replaceChildren(frag);
  }

  const eduRoot = document.getElementById("education-groups");
  if (eduRoot) {
    const frag = document.createDocumentFragment();
    EDUCATION_GROUPS.forEach((g) => {
      const block = el("div", "edu-block");
      block.append(el("h4", "", g.group));
      const ul = el("ul", "edu-list");
      g.items.forEach((it) => {
        const li = el("li");
        li.append(
          el("span", "edu-title", it.title),
          el("span", "edu-meta", `${it.org} · ${it.year}`)
        );
        ul.append(li);
      });
      block.append(ul);
      frag.append(block);
    });
    eduRoot.replaceChildren(frag);
  }
}

function initHeaderMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Cerrar" : "Menú";
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    setOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (!btn || !feedback) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      feedback.textContent = `Correo copiado: ${PROFILE.email}`;
    } catch {
      feedback.textContent = `Correo: ${PROFILE.email}`;
    }
  });
}

renderFacts();
renderProjects("all");
initFilters();
renderApproachAndTrust();
renderTools();
renderCareerAndEducation();
initHeaderMenu();
initCopyEmail();
