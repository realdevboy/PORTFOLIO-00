const STORAGE_KEY = "portfolioContentOverrides";
let content = null;
const status = document.querySelector("#editor-status");
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
const readOverride = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch { return null; } };

function showStatus(message, error = false) {
  status.textContent = message;
  status.style.color = error ? "#8a3028" : "#4f7023";
}

function renderFields() {
  document.querySelectorAll("[data-key]").forEach((field) => { field.value = content[field.dataset.key] ?? ""; });
  document.querySelector("#services-fields").innerHTML = (content.services || []).map((service, index) => `<label>Serviço ${String(index + 1).padStart(2, "0")}<input data-service-index="${index}" value="${escapeHTML(service)}" type="text" /></label>`).join("");
  renderProjects();
}

function renderProjects() {
  document.querySelector("#project-editors").innerHTML = (content.projects || []).map((project, index) => `<details class="project-editor" ${index === 0 ? "open" : ""}><summary><span>${String(index + 1).padStart(2, "0")} — ${escapeHTML(project.title || "Projeto sem título")}</span><span aria-hidden="true">＋</span></summary><div class="project-editor-body"><div class="editor-fields two-col">
    <label>Título<input data-project-index="${index}" data-field="title" value="${escapeHTML(project.title)}" /></label>
    <label>Categoria<select data-project-index="${index}" data-field="category"><option ${project.category === "Identidade" ? "selected" : ""}>Identidade</option><option ${project.category === "Ilustração" ? "selected" : ""}>Ilustração</option><option ${project.category === "Editorial" ? "selected" : ""}>Editorial</option></select></label>
    <label>Tipo / etiqueta<input data-project-index="${index}" data-field="type" value="${escapeHTML(project.type)}" /></label>
    <label>Disciplinas<input data-project-index="${index}" data-field="discipline" value="${escapeHTML(project.discipline)}" /></label>
    <label class="span-two">Descrição<textarea data-project-index="${index}" data-field="description" rows="3">${escapeHTML(project.description)}</textarea></label>
    <label class="span-two">Link do projeto (opcional)<input data-project-index="${index}" data-field="link" type="url" placeholder="https://…" value="${escapeHTML(project.link || "")}" /></label>
    <div class="image-control"><div class="image-preview">${project.image ? `<img src="${escapeHTML(project.image)}" alt="Prévia de ${escapeHTML(project.imageAlt || project.title)}" />` : `<div class="image-placeholder">${project.art ? "ARTE VETORIAL ATUAL" : "SEM IMAGEM"}</div>`}</div><div class="image-fields"><label>Enviar imagem<input data-upload-index="${index}" type="file" accept="image/png,image/jpeg,image/webp,image/gif" /></label><label>Ou usar URL de imagem<input data-image-url-index="${index}" type="url" placeholder="https://… ou assets/imagem.jpg" value="${escapeHTML(project.image && !project.image.startsWith("data:") ? project.image : "")}" /></label><label>Texto alternativo<input data-project-index="${index}" data-field="imageAlt" placeholder="Descreva a imagem" value="${escapeHTML(project.imageAlt || "")}" /></label><span class="image-help">Imagens enviadas são reduzidas e salvas no arquivo de conteúdo. Prefira arquivos de até 8 MB.</span></div></div>
    <button class="small-button remove-project" data-remove-index="${index}" type="button">REMOVER PROJETO</button>
  </div></div></details>`).join("");
}

function collectForm() {
  document.querySelectorAll("[data-key]").forEach((field) => { content[field.dataset.key] = field.value.trim(); });
  content.services = [...document.querySelectorAll("[data-service-index]")].map((field) => field.value.trim()).filter(Boolean);
  document.querySelectorAll("[data-project-index][data-field]").forEach((field) => {
    const project = content.projects[Number(field.dataset.projectIndex)];
    if (project) project[field.dataset.field] = field.value.trim();
  });
}

function saveDraft() {
  collectForm();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  showStatus("Alterações salvas neste navegador. Abra o preview em outra aba para conferir.");
}

function downloadContent() {
  collectForm();
  const file = new Blob([`${JSON.stringify(content, null, 2)}\n`], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "content.json";
  link.click();
  URL.revokeObjectURL(url);
  showStatus("Arquivo content.json baixado. Substitua o arquivo no GitHub para publicar as alterações.");
}

function imageToWebp(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const source = URL.createObjectURL(file);
    image.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        URL.revokeObjectURL(source);
        if (!blob) { reject(new Error("Não consegui converter essa imagem.")); return; }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Não consegui ler a imagem."));
        reader.readAsDataURL(blob);
      }, "image/webp", 0.84);
    };
    image.onerror = () => { URL.revokeObjectURL(source); reject(new Error("Esse arquivo não parece ser uma imagem válida.")); };
    image.src = source;
  });
}

document.querySelectorAll("[data-key]").forEach((field) => field.addEventListener("input", collectForm));
document.querySelector("#services-fields").addEventListener("input", collectForm);
document.querySelector("#add-service").addEventListener("click", () => {
  collectForm();
  content.services.push("");
  renderFields();
  document.querySelector("[data-service-index]:last-of-type")?.focus();
});
document.querySelector("#add-project").addEventListener("click", () => {
  collectForm();
  content.projects.push({ id: `projeto-${Date.now()}`, title: "Novo projeto", category: "Identidade", discipline: "", type: "PROJETO", description: "", number: String(content.projects.length + 1).padStart(2, "0"), art: "", image: "", imageAlt: "", link: "" });
  renderProjects();
  document.querySelector(".project-editor:last-child")?.scrollIntoView({ behavior: "smooth", block: "center" });
});
document.querySelector("#project-editors").addEventListener("input", collectForm);
document.querySelector("#project-editors").addEventListener("change", async (event) => {
  const upload = event.target.closest("[data-upload-index]");
  if (upload?.files?.[0]) {
    const index = Number(upload.dataset.uploadIndex);
    if (upload.files[0].size > 8 * 1024 * 1024) { showStatus("A imagem tem mais de 8 MB. Reduza o arquivo e tente novamente.", true); upload.value = ""; return; }
    try {
      content.projects[index].image = await imageToWebp(upload.files[0]);
      content.projects[index].imageAlt ||= content.projects[index].title;
      renderProjects();
      showStatus("Imagem otimizada. Salve as alterações para guardar sua edição.");
    } catch (error) { showStatus(error.message, true); }
  }
  const urlField = event.target.closest("[data-image-url-index]");
  if (urlField) {
    const index = Number(urlField.dataset.imageUrlIndex);
    content.projects[index].image = urlField.value.trim();
    content.projects[index].art = "";
    renderProjects();
  }
  collectForm();
});
document.querySelector("#project-editors").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-index]");
  if (!button) return;
  collectForm();
  content.projects.splice(Number(button.dataset.removeIndex), 1);
  content.projects.forEach((project, index) => { project.number = String(index + 1).padStart(2, "0"); });
  renderProjects();
  showStatus("Projeto removido do rascunho. Salve para guardar a alteração.");
});

document.querySelector("#save-button").addEventListener("click", saveDraft);
document.querySelector("#save-bottom").addEventListener("click", saveDraft);
document.querySelector("#download-button").addEventListener("click", downloadContent);
document.querySelector("#download-bottom").addEventListener("click", downloadContent);
document.querySelector("#reset-button").addEventListener("click", async () => {
  localStorage.removeItem(STORAGE_KEY);
  const response = await fetch("content.json");
  content = await response.json();
  renderFields();
  showStatus("Rascunho local restaurado para o conteúdo salvo no repositório.");
});
document.querySelector("#import-file").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported.projects) || typeof imported.brand !== "string") throw new Error("O arquivo não parece ser um content.json deste portfólio.");
    content = imported;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    renderFields();
    showStatus("Conteúdo importado e salvo neste navegador.");
  } catch (error) { showStatus(error.message, true); }
  event.target.value = "";
});

fetch("content.json").then((response) => { if (!response.ok) throw new Error("content.json não encontrado"); return response.json(); }).then((defaults) => {
  content = { ...defaults, ...(readOverride() || {}) };
  renderFields();
  showStatus("Conteúdo carregado. Faça suas edições abaixo.");
}).catch(() => showStatus("Não consegui carregar o conteúdo. Abra o editor pelo servidor de preview ou GitHub Pages.", true));
