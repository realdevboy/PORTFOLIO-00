const STORAGE_KEY = "portfolioContentOverrides";
const artworks = {
  pulso: `<svg viewBox="0 0 800 650" role="img" aria-label="Composição gráfica abstrata em preto, vermelho e creme"><rect width="800" height="650" fill="#e84a32"/><circle cx="610" cy="150" r="215" fill="#d4ff3f"/><rect x="95" y="90" width="350" height="470" fill="#171814" transform="rotate(-8 95 90)"/><path d="M100 440 320 100l180 345-160-74-132 118Z" fill="#e9e8df"/><path d="M165 355h280M150 388h280M135 421h280" stroke="#171814" stroke-width="13"/><text x="66" y="606" fill="#171814" font-family="Arial,sans-serif" font-size="51" font-weight="900" letter-spacing="-4">RITMO / FORMA</text><text x="584" y="592" fill="#171814" font-family="monospace" font-size="17">ESTUDO 01</text><path d="m569 82 12 25 28 2-21 18 7 27-26-14-24 16 5-28-22-17 28-3z" fill="#171814"/></svg>`,
  cidade: `<svg viewBox="0 0 800 650" role="img" aria-label="Ilustração editorial de formas urbanas sob um sol amarelo"><rect width="800" height="650" fill="#f2bca5"/><circle cx="535" cy="193" r="115" fill="#d4ff3f"/><path d="M0 506 115 445l93 55 78-155 105 163 110-118 100 116 95-65 104 81v128H0Z" fill="#171814"/><path d="M75 511V285h145v226M270 505V200h155v305M464 511V325h126v186M630 506V250h125v256" fill="#34362b"/><path d="M96 319h25v37H96zm49 0h25v37h-25zm-49 69h25v37H96zm49 0h25v37h-25zm159-147h31v44h-31zm61 0h31v44h-31zm-61 78h31v44h-31zm61 0h31v44h-31zm-61 78h31v44h-31zm61 0h31v44h-31z" fill="#d4ff3f"/><path d="M0 560q106-50 204 0t201 0 200 0 195 0" fill="none" stroke="#e84a32" stroke-width="18"/><text x="36" y="86" fill="#171814" font-family="Arial,sans-serif" font-size="53" font-weight="900" letter-spacing="-4">CIDADE<br/>EM CAMADAS</text><text x="628" y="612" fill="#e9e8df" font-family="monospace" font-size="17">IMAGEM 02</text></svg>`,
  materia: `<svg viewBox="0 0 800 650" role="img" aria-label="Composição editorial tipográfica preta sobre fundo azul com forma escultural"><rect width="800" height="650" fill="#91b7c5"/><path d="M435 77c82-41 160 14 149 89-9 58-69 62-43 118 22 46 113 38 116 114 4 93-111 143-208 81-67-42-23-102-72-137-50-36-117-8-144-73-30-72 37-149 111-151 42-1 55-20 91-41Z" fill="#e84a32"/><path d="M530 255c42-10 73 17 62 52-12 36-62 40-82 5-19-34-11-49 20-57Z" fill="#d4ff3f"/><text x="58" y="160" fill="#171814" font-family="Arial,sans-serif" font-size="24" font-weight="700">CADERNO DE</text><text x="44" y="260" fill="#171814" font-family="Arial,sans-serif" font-size="105" font-weight="900" letter-spacing="-10">MATÉRIA</text><text x="58" y="314" fill="#171814" font-family="monospace" font-size="16">FORMA · PESO · TEXTURA</text><path d="M58 370h255" stroke="#171814" stroke-width="2"/><text x="58" y="410" fill="#171814" font-family="monospace" font-size="13">PUBLICAÇÃO INDEPENDENTE</text><text x="58" y="438" fill="#171814" font-family="monospace" font-size="13">VOLUME 001 — ESTUDO EDITORIAL</text><circle cx="365" cy="534" r="7" fill="#171814"/><text x="58" y="606" fill="#171814" font-family="Arial,sans-serif" font-size="22" font-weight="700">OBJETOS COM OUTRO PONTO DE VISTA.</text></svg>`,
  gesto: `<svg viewBox="0 0 800 650" role="img" aria-label="Ilustração experimental de mãos e gestos em amarelo e preto"><rect width="800" height="650" fill="#d4ff3f"/><path d="M287 597c-54-45-61-123-17-177l92-115 41-178c7-29 47-26 49 5l-1 111 43-160c8-29 47-22 47 7l-1 150 38-117c10-28 48-16 44 13l-23 151 25-62c13-30 53-14 43 17l-51 171c-17 59-57 105-112 132l-59 29Z" fill="#e84a32" stroke="#171814" stroke-width="12" stroke-linejoin="round"/><path d="m100 206 59 36m-80 48 68 8m-36 58 63-17M550 94l-23 48m98-35-46 38" stroke="#171814" stroke-width="9" stroke-linecap="round"/><text x="48" y="80" fill="#171814" font-family="monospace" font-size="16">GESTO LIVRE / 04</text><text x="54" y="572" fill="#171814" font-family="Arial,sans-serif" font-size="48" font-weight="900" letter-spacing="-4">MÃOS À OBRA.</text><path d="M593 527h144m-144 14h98" stroke="#171814" stroke-width="3"/></svg>`
};

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
const safeUrl = (value = "") => /^(https?:\/\/|mailto:)/i.test(String(value).trim()) ? String(value).trim() : "";
const savedContent = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch { return null; } };

let content = {};
const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");

function setCopy() {
  document.querySelectorAll('[data-bind="brand"]').forEach((element) => { element.firstChild.textContent = content.brand || "[ SEU NOME ]"; });
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const key = element.dataset.bind;
    if (key !== "brand" && content[key] !== undefined) element.textContent = content[key];
  });
  document.querySelector("#contact-email").href = `mailto:${content.email || ""}`;
  document.querySelector("#instagram-link").href = safeUrl(content.instagram) || "#";
  document.querySelector("#behance-link").href = safeUrl(content.behance) || "#";
  document.querySelector("#services-list").innerHTML = (content.services || []).map((service, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span> ${escapeHTML(service)}</li>`).join("");
  document.querySelector("#year").textContent = new Date().getFullYear();
}

function artworkMarkup(project) {
  if (project.image && /^(https?:\/\/|data:image\/(?:webp|png|jpeg);base64,|\.?\/?assets\/)/i.test(project.image)) return `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || project.title)}" />`;
  return artworks[project.art] || "";
}

function showProjects(category = "Todos") {
  const items = category === "Todos" ? content.projects || [] : (content.projects || []).filter((project) => project.category === category);
  grid.innerHTML = items.map((project) => `<article class="project-card"><button class="project-open" type="button" data-project="${escapeHTML(project.id)}" aria-label="Ver detalhes de ${escapeHTML(project.title)}"><span class="project-art" style="--project-bg:${escapeHTML(project.background || "#d4ff3f")}"><span class="art-tag">${escapeHTML(project.type)}</span>${artworkMarkup(project)}</span><span class="project-info"><span><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(String(project.category || "").toUpperCase())} · ESTUDO ${escapeHTML(project.number || "")}</p></span><span class="project-arrow" aria-hidden="true">↗</span></span></button></article>`).join("");
}

function render() { setCopy(); showProjects(); }

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest(".filter-button");
  if (!button) return;
  document.querySelectorAll(".filter-button").forEach((item) => { item.classList.toggle("is-active", item === button); item.setAttribute("aria-pressed", String(item === button)); });
  showProjects(button.dataset.filter);
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  const project = content.projects.find((item) => item.id === button.dataset.project);
  if (!project) return;
  document.querySelector("#dialog-art").innerHTML = artworkMarkup(project);
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-category").textContent = `${project.category.toUpperCase()} · ${project.type}`;
  document.querySelector("#dialog-description").textContent = project.description;
  document.querySelector("#dialog-discipline").textContent = project.discipline;
  const projectLink = document.querySelector("#dialog-project-link");
  projectLink.href = safeUrl(project.link) || "#";
  projectLink.hidden = !safeUrl(project.link);
  dialog.showModal();
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav-principal");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.querySelector("span").textContent = open ? "×" : "＋";
  nav.classList.toggle("is-open", open);
});
nav.addEventListener("click", (event) => { if (event.target.closest("a")) { nav.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.querySelector("span").textContent = "＋"; } });

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY && event.newValue) { try { content = JSON.parse(event.newValue); render(); } catch {} }
});

fetch("content.json").then((response) => { if (!response.ok) throw new Error("content.json não encontrado"); return response.json(); }).then((saved) => {
  content = { ...saved, ...(savedContent() || {}) };
  render();
}).catch(() => {
  document.querySelector("#project-grid").innerHTML = "<p>Não foi possível carregar o conteúdo. Abra o site pelo servidor de preview ou no GitHub Pages.</p>";
});
