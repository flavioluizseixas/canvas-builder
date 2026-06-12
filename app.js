const iconMap = {
  "ptt-enfermagem": {
    page: "heart-pulse",
    identificacao: "clipboard-list",
    aderencia: "graduation-cap",
    demanda: "users-round",
    desenvolvimento: "stethoscope",
    aplicabilidade: "globe-2",
    impacto: "heart-handshake",
    evidencias: "clipboard-check",
    difusao: "megaphone",
    sus: "cross",
    ods: "target",
    comprovacao: "file-check",
    popularizacao: "megaphone"
  },
  "ptt-geral": {
    page: "boxes",
    identificacao: "clipboard-list",
    aderencia: "landmark",
    demanda: "search",
    desenvolvimento: "settings",
    aplicabilidade: "globe-2",
    impacto: "users",
    evidencias: "clipboard-check"
  },
  "lean-canvas": {
    page: "layout-template",
    problema: "circle-alert",
    segmentos: "users",
    propostaValor: "gem",
    solucao: "lightbulb",
    canais: "route",
    receitas: "badge-dollar-sign",
    custos: "calculator",
    metricas: "chart-column",
    vantagem: "shield-check"
  },
  "business-model-canvas": {
    page: "briefcase-business",
    parceiros: "handshake",
    atividades: "list-checks",
    recursos: "package",
    propostaValor: "gem",
    relacionamento: "messages-square",
    canais: "route",
    segmentos: "users",
    custos: "calculator",
    receitas: "badge-dollar-sign"
  }
};

const sectionMeta = {
  identificacao: {
    number: "1",
    title: "Identificacao do Produto",
    subtitle: "",
    required: "",
    fields: [
      ["Titulo do Produto", "Informe o nome oficial do PTT."],
      ["Tipo de PTT", "Selecione um dos 12 tipos."],
      ["Subtipo", "Registre se aplicavel."],
      ["Autoria", "Docente, discente, egresso e colaboradores."]
    ]
  },
  aderencia: {
    number: "2",
    title: "Eixo de Aderencia Academica",
    subtitle: "O porque",
    required: "Criterio obrigatorio para avaliacao",
    fields: [
      ["Vinculo Academico", "Em qual Area de Concentracao, Linha de Pesquisa ou Projeto de Pesquisa o produto se insere?"],
      ["Natureza do Cuidado", "Como o produto contribui para a ciencia da Enfermagem ou para a melhoria da pratica assistencial/gestao em saude?"]
    ]
  },
  demanda: {
    number: "3",
    title: "Eixo de Demanda e Contexto",
    subtitle: "O que motivou",
    required: "",
    fields: [
      ["Origem da Demanda", "- [ ] Contratada por ator social publico ou privado\n- [ ] Proveniente de edital de fomento/concorrencia\n- [ ] Demanda espontanea da equipe/pesquisa"],
      ["Problema Identificado", "Qual problema de saude, de cuidado ou de gestao o produto visa resolver? Descreva o contexto e sua relevancia para o SUS e/ou para a sociedade."]
    ]
  },
  desenvolvimento: {
    number: "4",
    title: "Eixo de Desenvolvimento Tecnico",
    subtitle: "O como",
    required: "",
    fields: [
      ["Inovacao", "- [ ] Alto - conhecimento inedito\n- [ ] Medio - combinacao de saberes\n- [ ] Baixo - adaptacao de existente"],
      ["Complexidade", "Quais atores, conhecimentos, metodos e etapas foram integrados ao desenvolvimento?"],
      ["Recursos e Infraestrutura", "Quais laboratorios, equipamentos, softwares, bases de dados ou suporte tecnologico institucional foram utilizados?"]
    ]
  },
  aplicabilidade: {
    number: "5",
    title: "Eixo de Aplicabilidade e Alcance",
    subtitle: "O onde",
    required: "",
    fields: [
      ["Abrangencia Territorial", "- [ ] Local/Municipal\n- [ ] Regional/Estadual\n- [ ] Nacional\n- [ ] Internacional"],
      ["Replicabilidade", "- [ ] Sim\n- [ ] Parcialmente\n- [ ] Nao\nComo? Quais condicoes necessarias?"],
      ["Tipo de Impacto", "- [ ] Real, com mudancas ja identificadas\n- [ ] Potencial, com mudancas futuras esperadas"]
    ]
  },
  impacto: {
    number: "6",
    title: "Eixo de Valor e Impacto Social",
    subtitle: "Para quem",
    required: "",
    fields: [
      ["Impacto na Sociedade", "Como o produto contribui para a efetividade do cuidado, qualidade de vida, seguranca do paciente ou reducao de desigualdades?"],
      ["Alinhamento com SUS e ODS", "A quais metas da Agenda de Prioridades em Pesquisa para o SUS e ODS sao atendidos?"],
      ["Impacto Politico/Economico", "O produto gera economia de recursos, melhora gestao publica, capacita profissionais ou fortalece liderancas estrategicas?"]
    ]
  },
  evidencias: {
    number: "7",
    title: "Evidencias e Difusao",
    subtitle: "Comprovar e compartilhar",
    required: "",
    fields: [
      ["Comprovacao Auditavel", "- [ ] PDF do produto\n- [ ] Link de acesso\n- [ ] Registro, patente, marca, software ou ANVISA\n- [ ] Certificados, declaracoes ou atestados"],
      ["Popularizacao da Ciencia e Difusao", "- [ ] Midias digitais\n- [ ] Publicacoes\n- [ ] Eventos\n- [ ] Intervencoes em servicos/comunidade"]
    ]
  }
};

const defaultMarkdown = `---
template: ptt-enfermagem
title: Canvas de Produtos Tecnicos e Tecnologicos (PTT) - Enfermagem
subtitle: Ciencia, cuidado e impacto social para o SUS e para a sociedade
visual:
  icons: true
  iconLibrary: lucide
  palette: enfermagem
---

## 1. Identificacao do Produto

### Titulo do Produto
Nome do produto tecnico ou tecnologico.

### Tipo de PTT
Selecione o tipo principal do produto.

### Subtipo
Indique o subtipo, se aplicavel.

### Autoria
Docente, discente, egresso e colaboradores.

## 2. Eixo de Aderencia Academica

### Vinculo Academico
Em qual Area de Concentracao, Linha de Pesquisa ou Projeto de Pesquisa o produto se insere?

### Natureza do Cuidado
Como o produto contribui para a ciencia da Enfermagem ou para a melhoria da pratica assistencial/gestao em saude?

## 3. Eixo de Demanda e Contexto
icon: users-round

### Origem da Demanda
- [ ] Contratada por ator social publico ou privado
- [ ] Proveniente de edital de fomento/concorrencia
- [ ] Demanda espontanea da equipe/pesquisa

### Problema Identificado
Qual problema de saude, de cuidado ou de gestao o produto visa resolver?

## 4. Eixo de Desenvolvimento Tecnico

### Inovacao
- [ ] Alto - conhecimento inedito
- [ ] Medio - combinacao de saberes
- [ ] Baixo - adaptacao de existente

### Complexidade
Quais atores, conhecimentos, metodos e etapas foram integrados ao desenvolvimento?

### Recursos e Infraestrutura
Quais laboratorios, equipamentos, softwares, bases de dados ou suporte tecnologico institucional foram utilizados?

## 5. Eixo de Aplicabilidade e Alcance

### Abrangencia Territorial
- [ ] Local/Municipal
- [ ] Regional/Estadual
- [ ] Nacional
- [ ] Internacional

### Replicabilidade
- [ ] Sim
- [ ] Parcialmente
- [ ] Nao

### Tipo de Impacto
- [ ] Real
- [ ] Potencial

## 6. Eixo de Valor e Impacto Social

### Impacto na Sociedade
Como o produto contribui para a efetividade do cuidado, qualidade de vida, seguranca do paciente ou reducao de desigualdades?

### Alinhamento com SUS e ODS
A quais metas do SUS e dos ODS o produto contribui?

### Impacto Politico/Economico
O produto gera economia de recursos, melhora gestao publica, capacita profissionais ou fortalece liderancas estrategicas?

## 7. Evidencias e Difusao

### Comprovacao Auditavel
- [ ] PDF do produto
- [ ] Link de acesso
- [ ] Registros, certificados ou declaracoes

### Popularizacao da Ciencia e Difusao
- [ ] Midias digitais
- [ ] Publicacoes
- [ ] Eventos
- [ ] Intervencoes em servicos/comunidade
`;

const markdownInput = document.querySelector("#markdownInput");
const canvasRoot = document.querySelector("#canvasRoot");
const appShell = document.querySelector("#appShell");
const iconsToggle = document.querySelector("#iconsToggle");
const toolbarIconsToggle = document.querySelector("#toolbarIconsToggle");
const renderButton = document.querySelector("#renderButton");
const resetButton = document.querySelector("#resetButton");
const printButton = document.querySelector("#printButton");
const printToolbarButton = document.querySelector("#printToolbarButton");
const downloadButton = document.querySelector("#downloadButton");
const downloadToolbarButton = document.querySelector("#downloadToolbarButton");
const openEditorButton = document.querySelector("#openEditorButton");
const closeEditorButton = document.querySelector("#closeEditorButton");
const sourceStatus = document.querySelector("#sourceStatus");
let sourceMarkdown = defaultMarkdown;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function slugify(value) {
  const normalized = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (normalized.includes("identificacao")) return "identificacao";
  if (normalized.includes("aderencia")) return "aderencia";
  if (normalized.includes("demanda")) return "demanda";
  if (normalized.includes("desenvolvimento")) return "desenvolvimento";
  if (normalized.includes("aplicabilidade")) return "aplicabilidade";
  if (normalized.includes("impacto")) return "impacto";
  if (normalized.includes("evidencias") || normalized.includes("difusao")) return "evidencias";

  return normalized.replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function parseFrontMatter(source) {
  if (!source.startsWith("---")) {
    return { data: {}, body: source };
  }

  const end = source.indexOf("\n---", 3);
  if (end === -1) {
    return { data: {}, body: source };
  }

  const rawYaml = source.slice(3, end).trim();
  const body = source.slice(end + 4).trim();
  const data = {};
  let currentParent = null;

  rawYaml.split(/\r?\n/).forEach((line) => {
    if (!line.trim()) return;
    const nested = /^\s+/.test(line);
    const [rawKey, ...rest] = line.trim().split(":");
    const key = rawKey.trim();
    const value = rest.join(":").trim();

    if (!nested && value === "") {
      data[key] = {};
      currentParent = key;
      return;
    }

    const parsedValue = parseYamlValue(value);
    if (nested && currentParent) {
      data[currentParent][key] = parsedValue;
    } else {
      data[key] = parsedValue;
      currentParent = null;
    }
  });

  return { data, body };
}

function parseYamlValue(value) {
  if (value === "true") return true;
  if (value === "false") return false;
  return value.replace(/^["']|["']$/g, "");
}

function parseMarkdown(body) {
  const lines = body.split(/\r?\n/);
  const sections = [];
  let currentSection = null;
  let currentField = null;

  lines.forEach((line) => {
    const sectionMatch = line.match(/^##\s+(.+)$/);
    const fieldMatch = line.match(/^###\s+(.+)$/);
    const iconMatch = line.match(/^icon:\s*([a-z0-9-]+)\s*$/i);

    if (sectionMatch) {
      currentSection = {
        title: sectionMatch[1].trim(),
        key: slugify(sectionMatch[1]),
        icon: "",
        fields: []
      };
      sections.push(currentSection);
      currentField = null;
      return;
    }

    if (!currentSection) return;

    if (iconMatch && !currentField) {
      currentSection.icon = iconMatch[1].trim();
      return;
    }

    if (fieldMatch) {
      currentField = {
        title: fieldMatch[1].trim(),
        content: []
      };
      currentSection.fields.push(currentField);
      return;
    }

    if (currentField) {
      currentField.content.push(line);
    }
  });

  return sections.map((section) => ({
    ...section,
    fields: section.fields.map((field) => ({
      ...field,
      content: field.content.join("\n").trim()
    }))
  }));
}

function markdownToHtml(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let listOpen = false;

  lines.forEach((line) => {
    const trimmed = line.trim();
    const item = trimmed.match(/^-\s+\[( |x)\]\s+(.+)$/i) || trimmed.match(/^-\s+(.+)$/);

    if (item) {
      if (!listOpen) {
        html.push("<ul>");
        listOpen = true;
      }
      const checked = item.length === 3 && item[1].toLowerCase() === "x" ? " checked" : "";
      const text = item.length === 3 ? item[2] : item[1];
      if (item.length === 3) {
        html.push(`<li><label><input type="checkbox"${checked}> ${escapeHtml(text)}</label></li>`);
      } else {
        html.push(`<li>${escapeHtml(text)}</li>`);
      }
      return;
    }

    if (listOpen) {
      html.push("</ul>");
      listOpen = false;
    }

    if (!trimmed) return;
    html.push(`<p>${escapeHtml(trimmed)}</p>`);
  });

  if (listOpen) html.push("</ul>");
  return html.join("");
}

function renderIcon(iconName, className = "") {
  return `<i data-lucide="${escapeHtml(iconName)}" class="${escapeHtml(className)}"></i>`;
}

function fieldIcon(sectionKey, title, icons) {
  const normalized = slugify(title);
  if (normalized.includes("sus") || normalized.includes("ods")) return icons.ods || "target";
  if (normalized.includes("comprovacao")) return icons.comprovacao || "file-check";
  if (normalized.includes("popularizacao") || normalized.includes("difusao")) return icons.popularizacao || "megaphone";
  if (sectionKey === "demanda") return "search";
  if (sectionKey === "desenvolvimento") return "flask-conical";
  if (sectionKey === "aplicabilidade") return "map-pin";
  if (sectionKey === "impacto") return "heart";
  return "file-text";
}

function mergeSections(parsedSections) {
  const byKey = new Map(parsedSections.map((section) => [section.key, section]));
  return Object.keys(sectionMeta).map((key) => {
    const parsed = byKey.get(key);
    const meta = sectionMeta[key];
    return {
      key,
      icon: parsed?.icon || "",
      fields: parsed?.fields?.length ? parsed.fields : meta.fields.map(([title, content]) => ({ title, content }))
    };
  });
}

function renderField(field, sectionKey, icons) {
  const icon = fieldIcon(sectionKey, field.title, icons);
  return `
    <article class="field">
      <h4>${renderIcon(icon)} ${escapeHtml(field.title)}</h4>
      <div class="editable" contenteditable="true">${markdownToHtml(field.content)}</div>
    </article>
  `;
}

function renderBlock(section, template, icons) {
  const meta = sectionMeta[section.key];
  const icon = section.icon || icons[section.key] || "square";
  const fields = section.fields.map((field) => renderField(field, section.key, icons)).join("");
  const badge = meta.required ? `<div class="required-badge">${escapeHtml(meta.required)}</div>` : "";

  if (section.key === "evidencias") {
    return `
      <section class="canvas-block block-evidencias" data-section="${escapeHtml(section.key)}">
        <div class="block-head">
          <div class="block-icon">${renderIcon(icon)}</div>
          <div>
            <div class="title-row"><span class="block-number">${meta.number}</span><h3>${escapeHtml(meta.title)}</h3></div>
            <p class="block-subtitle">${escapeHtml(meta.subtitle)}</p>
          </div>
        </div>
        <div class="fields">${fields}</div>
        <div class="footer-message">
          <div class="footer-icon">${renderIcon(icons.sus || "cross")}</div>
          Enfermagem + SUS + ODS: promover cuidado, conhecimento e transformacao social com qualidade e equidade.
        </div>
      </section>
    `;
  }

  return `
    <section class="canvas-block block-${escapeHtml(section.key)}" data-section="${escapeHtml(section.key)}" data-template="${escapeHtml(template)}">
      <div class="block-head">
        <div class="block-icon">${renderIcon(icon)}</div>
        <div>
          <div class="title-row"><span class="block-number">${meta.number}</span><h3>${escapeHtml(meta.title)}</h3></div>
          ${meta.subtitle ? `<p class="block-subtitle">${escapeHtml(meta.subtitle)}</p>` : ""}
        </div>
      </div>
      ${badge}
      <div class="fields">${fields}</div>
    </section>
  `;
}

function renderCanvas() {
  const { data, body } = parseFrontMatter(markdownInput.value);
  const template = data.template || "ptt-enfermagem";
  const visual = data.visual || {};
  const icons = iconMap[template] || iconMap["ptt-enfermagem"];
  const parsedSections = parseMarkdown(body);
  const sections = mergeSections(parsedSections);
  const showIcons = iconsToggle.checked && visual.icons !== false;

  canvasRoot.className = `canvas-page${showIcons ? "" : " hide-icons"}`;
  canvasRoot.innerHTML = `
    <header class="canvas-header">
      <div class="header-symbol">${renderIcon(icons.page || "heart-pulse")}</div>
      <div>
        <h2>${escapeHtml(data.title || "Canvas de Produtos Tecnicos e Tecnologicos (PTT) - Enfermagem")}</h2>
        <p>${escapeHtml(data.subtitle || "Ciencia, cuidado e impacto social para o SUS e para a sociedade")}</p>
      </div>
      <div class="header-people">${renderIcon("users-round")}</div>
    </header>
    <div class="canvas-grid">
      ${sections.map((section) => renderBlock(section, template, icons)).join("")}
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function syncIconToggleFromMarkdown() {
  const { data } = parseFrontMatter(markdownInput.value);
  if (data.visual && typeof data.visual.icons === "boolean") {
    iconsToggle.checked = data.visual.icons;
    toolbarIconsToggle.checked = data.visual.icons;
  }
}

loadInitialMarkdown();

renderButton.addEventListener("click", () => {
  localStorage.setItem("canvas-builder-md", markdownInput.value);
  renderCanvas();
});

markdownInput.addEventListener("input", () => {
  localStorage.setItem("canvas-builder-md", markdownInput.value);
  renderCanvas();
});

iconsToggle.addEventListener("change", () => {
  toolbarIconsToggle.checked = iconsToggle.checked;
  renderCanvas();
});

toolbarIconsToggle.addEventListener("change", () => {
  iconsToggle.checked = toolbarIconsToggle.checked;
  renderCanvas();
});

resetButton.addEventListener("click", () => {
  markdownInput.value = sourceMarkdown;
  localStorage.removeItem("canvas-builder-md");
  syncIconToggleFromMarkdown();
  renderCanvas();
});

printButton.addEventListener("click", () => window.print());
printToolbarButton.addEventListener("click", () => window.print());
downloadButton.addEventListener("click", downloadMarkdown);
downloadToolbarButton.addEventListener("click", downloadMarkdown);
openEditorButton.addEventListener("click", () => setEditorOpen(true));
closeEditorButton.addEventListener("click", () => setEditorOpen(false));

async function loadInitialMarkdown() {
  const savedMarkdown = localStorage.getItem("canvas-builder-md");

  if (window.location.protocol.startsWith("http")) {
    try {
      const response = await fetch("/api/markdown", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      sourceMarkdown = await response.text();
      markdownInput.value = sourceMarkdown;
      localStorage.removeItem("canvas-builder-md");
      sourceStatus.textContent = "Markdown carregado de .env: MARKDOWN_PATH";
    } catch (error) {
      markdownInput.value = savedMarkdown || defaultMarkdown;
      sourceStatus.textContent = `Usando fallback local. Falha ao ler /api/markdown: ${error.message}`;
    }
  } else {
    markdownInput.value = savedMarkdown || defaultMarkdown;
    sourceStatus.textContent = "Abra via node server.js para ler o Markdown definido no .env.";
  }

  syncIconToggleFromMarkdown();
  renderCanvas();
}

function setEditorOpen(isOpen) {
  appShell.classList.toggle("editor-open", isOpen);
  openEditorButton.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    markdownInput.focus();
  }
}

function downloadMarkdown() {
  const { data } = parseFrontMatter(markdownInput.value);
  const title = data.title || "canvas";
  const fileName = `${slugify(title) || "canvas"}.md`;
  const blob = new Blob([markdownInput.value], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
