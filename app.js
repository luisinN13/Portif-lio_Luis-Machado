/* ============================================================
   Renderizador do portfólio — lê todos os dados de window.PROFILE
   (arquivo profile.js). Seções sem dados são ocultadas automaticamente.
   ============================================================ */

const P = window.PROFILE || {};

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[c]));
const nonEmpty = (v) => Array.isArray(v) ? v.filter((x) => x && (typeof x !== "object" || Object.values(x).some((y) => y))) : [];
const has = (v) => typeof v === "string" ? v.trim().length > 0 : v != null;

// *trecho* vira <em>trecho</em> nos títulos
const accentText = (v) => esc(v).replace(/\*([^*]+)\*/g, "<em>$1</em>");

const ICONS = {
  github: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  email: '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
  instagram: '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  youtube: '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>',
  globe: '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></svg>',
};

const GH_ICON = ICONS.github.replace('width="20" height="20"', 'width="13" height="13"');
const DOWNLOAD_ICON = '<svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>';

function applyTheme() {
  const accent = P.accent || "#512BD4";
  const dim = P.accentDim || "#9B4F96";
  const hex = accent.replace("#", "");
  const r = parseInt(hex.slice(0, 2), 16) || 81;
  const g = parseInt(hex.slice(2, 4), 16) || 43;
  const b = parseInt(hex.slice(4, 6), 16) || 212;
  const root = document.documentElement.style;
  root.setProperty("--accent", accent);
  root.setProperty("--accent-dim", dim);
  root.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.12)`);
  root.setProperty("--border", `rgba(${r}, ${g}, ${b}, 0.15)`);
}

function showToast(msg) {
  let toast = $("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.cssText = "position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);z-index:300;background:var(--surface2);border:1px solid var(--accent);color:#e2e8f0;padding:0.85rem 1.4rem;border-radius:8px;font-size:0.88rem;box-shadow:0 12px 32px rgba(0,0,0,.4);opacity:0;transition:opacity .2s;pointer-events:none";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = "0"; }, 3500);
}

/* ── Hero ── */
function renderHero() {
  const name = P.name || "Seu Nome";
  const parts = name.trim().split(/\s+/);
  const highlight = P.highlight || (parts.length > 1 ? parts.slice(1).join(" ") : "");
  $("hero-name").innerHTML = highlight && name.includes(highlight)
    ? `${esc(name.slice(0, name.indexOf(highlight)))}<span>${esc(highlight)}</span>`
    : esc(name);

  const avatar = $("hero-avatar");
  if (has(P.avatar)) {
    avatar.src = P.avatar;
    avatar.alt = name;
    avatar.hidden = false;
  }

  if (has(P.role)) { $("hero-role").textContent = P.role; $("hero-role").hidden = false; }
  if (has(P.bio)) { $("hero-bio").textContent = P.bio; $("hero-bio").hidden = false; }
  $("hero-divider").hidden = !has(P.role) && !has(P.bio);

  const actions = [];
  const portfolio = nonEmpty(P.projects);
  if (portfolio.length) actions.push(`<a href="#portfolio" class="btn-primary">Ver Projetos</a>`);
  if (has(P.resumeUrl)) {
    actions.push(`<a href="${esc(P.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ghost">${DOWNLOAD_ICON} Currículo</a>`);
  }
  $("hero-actions").innerHTML = actions.join("");
  $("hero-actions").hidden = actions.length === 0;

  const socials = nonEmpty(P.socials);
  $("hero-socials").innerHTML = socials.map((s) => {
    const url = s.icon === "email" && !has(s.url) && has(s.email)
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(s.email)}`
      : s.url;
    if (!has(url)) return "";
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label || s.icon)}" aria-label="${esc(s.label || s.icon)}">${ICONS[s.icon] || ICONS.globe}</a>`;
  }).join("");
  $("hero-socials").hidden = !$("hero-socials").innerHTML.trim();

  $("nav-logo").textContent = P.initials || name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  document.title = has(P.title) ? P.title : `${name}${has(P.role) ? " | " + P.role.split("|")[0].trim() : " | Portfólio"}`;
  $("meta-description").content = P.bio || `${name} — portfólio pessoal`;

  if (has(P.favicon)) {
    $("favicon").href = P.favicon;
  } else {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='${accentHex()}'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='Inter,sans-serif' font-weight='800' font-size='28'>${esc($("nav-logo").textContent)}</text></svg>`;
    $("favicon").href = "data:image/svg+xml," + encodeURIComponent(svg);
  }
}

function accentHex() { return P.accent || "#512BD4"; }

/* ── About ── */
function renderAbout() {
  const about = P.about || {};
  const paragraphs = nonEmpty(about.paragraphs);
  const stats = nonEmpty(about.stats);
  const visible = paragraphs.length > 0 || stats.length > 0 || has(about.title);
  $("about").hidden = !visible;
  if (!visible) return;

  $("about-label").textContent = about.label || "Sobre mim";
  $("about-title").innerHTML = accentText(about.title || `Sobre ${P.name || "mim"}`);
  $("about-paragraphs").innerHTML = paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("about-stats").innerHTML = stats.map((s) => `
    <div class="stat-card">
      <div class="stat-number">${esc(s.number)}</div>
      <div class="stat-desc">${esc(s.desc)}</div>
    </div>`).join("");
  $("about-stats").hidden = stats.length === 0;
}

/* ── Skills ── */
let SKILLS = [];
function renderSkills() {
  SKILLS = nonEmpty(P.skills);
  $("skills").hidden = SKILLS.length === 0;
  if (!SKILLS.length) return;

  $("skills-label").textContent = (P.skillsSection && P.skillsSection.label) || "Tecnologias";
  $("skills-title").innerHTML = accentText((P.skillsSection && P.skillsSection.title) || "Stack &amp; Ferramentas");
  $("skills-grid").innerHTML = SKILLS.map((s, i) => `
    <div class="skill-card" role="button" tabindex="0" aria-label="${esc(s.name)}" data-skill="${i}">
      ${has(s.icon) ? `<img src="${esc(s.icon)}" alt="${esc(s.name)}" loading="lazy" />` : ""}
      <span class="skill-name">${esc(s.name)}</span>
    </div>`).join("");

  $("skills-grid").querySelectorAll("[data-skill]").forEach((card) => {
    const open = () => exibirHabilidade(Number(card.dataset.skill));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}

function exibirHabilidade(index) {
  const skill = SKILLS[index];
  if (!skill) return;
  $("skill-modal-title").textContent = skill.name;
  $("skill-modal-description").textContent = skill.desc || "";
  const icon = $("skill-modal-icon");
  if (has(skill.icon)) { icon.src = skill.icon; icon.alt = skill.name; icon.hidden = false; }
  else icon.hidden = true;
  $("skill-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function fecharModal() {
  $("skill-modal").classList.remove("open");
  document.body.style.overflow = "";
}

/* ── Experience / Education ── */
function timelineHTML(items) {
  return items.map((item) => {
    const bullets = nonEmpty(item.bullets);
    return `<div class="timeline-item">
      ${has(item.date) ? `<p class="timeline-date">${esc(item.date)}</p>` : ""}
      ${has(item.role) ? `<h3 class="timeline-role">${esc(item.role)}</h3>` : ""}
      ${has(item.company) ? `<p class="timeline-company">${esc(item.company)}</p>` : ""}
      ${has(item.location) ? `<p class="timeline-location">${esc(item.location)}</p>` : ""}
      ${bullets.length ? `<ul class="timeline-list">${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
    </div>`;
  }).join("");
}

function renderExperience() {
  const items = nonEmpty(P.experience);
  $("experience").hidden = items.length === 0;
  if (!items.length) return;

  $("experience-label").textContent = (P.experienceSection && P.experienceSection.label) || "Carreira";
  $("experience-title").innerHTML = accentText((P.experienceSection && P.experienceSection.title) || "Experiência Profissional");
  $("timeline").innerHTML = timelineHTML(items);
}

function renderEducation() {
  const items = nonEmpty(P.education);
  $("education").hidden = items.length === 0;
  if (!items.length) return;

  $("education-label").textContent = (P.educationSection && P.educationSection.label) || "Formação";
  $("education-title").innerHTML = accentText((P.educationSection && P.educationSection.title) || "Formação Acadêmica");
  $("education-timeline").innerHTML = timelineHTML(items);
}

/* ── Portfolio ── */
function renderProjects() {
  const projects = nonEmpty(P.projects);
  $("portfolio").hidden = projects.length === 0;
  if (!projects.length) return;

  $("portfolio-label").textContent = (P.projectsSection && P.projectsSection.label) || "Trabalhos";
  $("portfolio-title").innerHTML = accentText((P.projectsSection && P.projectsSection.title) || "Projetos em Destaque");
  $("portfolio-grid").innerHTML = projects.map((p) => {
    const actions = [];
    if (has(p.github)) actions.push(`<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-gh">${GH_ICON} GitHub</a>`);
    if (has(p.live)) actions.push(`<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-live">${esc(p.liveLabel || "Live")}</a>`);
    if (has(p.note) && !has(p.live)) actions.push(`<button type="button" class="project-btn project-btn-live" data-note="${esc(p.note)}">${esc(p.liveLabel || "Em breve")}</button>`);
    return `<div class="project-card">
      ${has(p.thumb) ? `<img src="${esc(p.thumb)}" alt="${esc(p.title)}" class="project-thumb" loading="lazy" />` : ""}
      <div class="project-body">
        <h3 class="project-title">${esc(p.title)}</h3>
        ${has(p.desc) ? `<p class="project-desc">${esc(p.desc)}</p>` : ""}
        ${actions.length ? `<div class="project-actions">${actions.join("")}</div>` : ""}
      </div>
    </div>`;
  }).join("");

  $("portfolio-grid").querySelectorAll("[data-note]").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.dataset.note));
  });
}

/* ── Contact ── */
function renderContact() {
  const contact = P.contact || {};
  const visible = has(contact.formspree) || has(contact.email);
  $("contact").hidden = !visible;
  if (!visible) return;

  $("contact-label").textContent = contact.label || "Fale comigo";
  $("contact-title").innerHTML = accentText(contact.title || "Vamos trabalhar juntos?");

  if (has(contact.formspree)) {
    $("contact-inner").innerHTML = `<form id="contact-form" action="${esc(contact.formspree)}" method="POST">
      <div class="form-field"><label for="name">Nome</label><input type="text" id="name" name="name" placeholder="Seu nome completo" required /></div>
      <div class="form-field"><label for="email">E-mail</label><input type="email" id="email" name="email" placeholder="seu@email.com" required /></div>
      <div class="form-field"><label for="message">Mensagem</label><textarea id="message" name="message" placeholder="Conte-me sobre seu projeto..." required></textarea></div>
      <button type="submit" class="form-submit">Enviar Mensagem →</button>
    </form>`;
    const form = $("contact-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      const original = btn.textContent;
      btn.textContent = "Enviando...";
      btn.disabled = true;
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        const data = await res.json();
        if (!data.ok) throw new Error();
        btn.textContent = "Mensagem enviada! ✓";
        btn.style.background = "var(--accent-dim)";
        form.reset();
      } catch {
        btn.textContent = "Erro ao enviar. Tente novamente.";
        btn.style.background = "#f87171";
      }
      setTimeout(() => { btn.textContent = original; btn.style.background = ""; btn.disabled = false; }, 3500);
    });
  } else {
    $("contact-inner").innerHTML = `<p class="contact-email">Entre em contato pelo e-mail <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></p>`;
  }
}

/* ── Nav + Footer ── */
const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

function renderNavFooter() {
  $("nav-links").innerHTML = NAV
    .filter((item) => !$(item.id).hidden)
    .map((item) => `<a href="#${item.id}">${item.label}</a>`).join("");
  $("footer").innerHTML = `&copy; ${P.footerYear || new Date().getFullYear()} <span>${esc(P.name || "")}</span>. All rights reserved.`;
}

/* ── Comportamento geral ── */
function initEffects() {
  const navbar = $("navbar");
  const top = $("back-to-top");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.pageYOffset > 40);
    top.classList.toggle("visible", window.pageYOffset > 300);
  });
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
    });
  });
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  $("skill-modal-close").addEventListener("click", fecharModal);
  $("skill-modal").addEventListener("click", (e) => { if (e.target === e.currentTarget) fecharModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharModal(); });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".skill-card, .timeline-item, .project-card, .stat-card").forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = `opacity 0.5s ${i * 0.05}s ease, transform 0.5s ${i * 0.05}s ease`;
    observer.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderHero();
  renderAbout();
  renderSkills();
  renderExperience();
  renderEducation();
  renderProjects();
  renderContact();
  renderNavFooter();
  initEffects();
});
