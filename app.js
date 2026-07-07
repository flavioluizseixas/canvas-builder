const DEFAULT_TEMPLATE = "ptt-enfermagem";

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
    identificacao: "clipboard-list",
    problema: "circle-alert",
    solucao: "lightbulb",
    "metricas-chave": "chart-column",
    proposta: "gem",
    "proposta-valor-unica": "gem",
    vantagem: "shield-check",
    "vantagem-injusta": "shield-check",
    segmentos: "users-round",
    "segmentos-clientes": "users-round",
    canais: "route",
    custos: "calculator",
    "estrutura-custos": "calculator",
    receitas: "badge-dollar-sign",
    "fontes-receita": "badge-dollar-sign",
    metricas: "chart-column"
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

const leanSectionMeta = {
  identificacao: {
    number: "",
    title: "Identificação do Produto",
    subtitle: "",
    className: "block-identificacao lean-identification",
    fields: [
      ["Título do Produto", "Informe o nome do produto, serviço ou solução."],
      ["Autoria", "Informe a autoria ou equipe responsável."]
    ]
  },
  problema: {
    number: "1",
    title: "Problema",
    subtitle: "",
    className: "block-problem",
    fields: [
      ["Principais Problemas", "- Problema 1\n- Problema 2\n- Problema 3"],
      ["Alternativas Existentes", "- Alternativa 1\n- Alternativa 2"]
    ]
  },
  solucao: {
    number: "4",
    title: "Solução",
    subtitle: "",
    className: "block-solution",
    fields: [
      ["Solução Proposta", "Descrição da solução."],
      ["Funcionalidades Principais", "- Funcionalidade 1\n- Funcionalidade 2\n- Funcionalidade 3"]
    ]
  },
  metricas: {
    number: "8",
    title: "Métricas-Chave",
    subtitle: "",
    className: "block-key-metrics",
    fields: [
      ["Indicadores", "- Indicador 1\n- Indicador 2\n- Indicador 3"]
    ]
  },
  proposta: {
    number: "3",
    title: "Proposta de Valor Única",
    subtitle: "",
    className: "block-unique-value-proposition",
    fields: [
      ["Proposta Central de Valor", "Descrição da proposta de valor."],
      ["Frase de Impacto", "Frase curta que resume o valor central."]
    ]
  },
  vantagem: {
    number: "9",
    title: "Vantagem Injusta",
    subtitle: "",
    className: "block-unfair-advantage",
    fields: [
      ["Vantagens Difíceis de Copiar", "- Vantagem 1\n- Vantagem 2\n- Vantagem 3"]
    ]
  },
  canais: {
    number: "5",
    title: "Canais",
    subtitle: "",
    className: "block-channels",
    fields: [
      ["Canais", "- Canal 1\n- Canal 2\n- Canal 3"]
    ]
  },
  segmentos: {
    number: "2",
    title: "Segmentos de Clientes",
    subtitle: "",
    className: "block-customer-segments",
    fields: [
      ["Segmentos de Clientes", "- Segmento 1\n- Segmento 2\n- Segmento 3"],
      ["Primeiros Adotantes", "- Primeiro adotante 1\n- Primeiro adotante 2"]
    ]
  },
  custos: {
    number: "7",
    title: "Estrutura de Custos",
    subtitle: "",
    className: "block-cost-structure",
    fields: [
      ["Principais Custos", "- Custo 1\n- Custo 2\n- Custo 3"]
    ]
  },
  receitas: {
    number: "6",
    title: "Fontes de Receita",
    subtitle: "",
    className: "block-revenue-streams",
    fields: [
      ["Fontes de Receita", "- Fonte de receita 1\n- Fonte de receita 2\n- Fonte de receita 3"]
    ]
  }
};

const templateRegistry = {
  "ptt-enfermagem": {
    className: "template-ptt-enfermagem",
    title: "Canvas de Produtos Tecnicos e Tecnologicos (PTT) - Enfermagem",
    subtitle: "Ciencia, cuidado e impacto social para o SUS e para a sociedade",
    sections: sectionMeta
  },
  "lean-canvas": {
    className: "template-lean-canvas",
    title: "Lean Canvas",
    subtitle: "Mapeie seu modelo de negócio, suas hipóteses e sua estratégia de validação",
    sections: leanSectionMeta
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
const templateSelect = document.querySelector("#templateSelect");
const renderButton = document.querySelector("#renderButton");
const resetButton = document.querySelector("#resetButton");
const printButton = document.querySelector("#printButton");
const printToolbarButton = document.querySelector("#printToolbarButton");
const downloadButton = document.querySelector("#downloadButton");
const downloadHtmlButton = document.querySelector("#downloadHtmlButton");
const markdownFileInput = document.querySelector("#markdownFileInput");
const openEditorButton = document.querySelector("#openEditorButton");
const closeEditorButton = document.querySelector("#closeEditorButton");
const sourceStatus = document.querySelector("#sourceStatus");
let sourceMarkdown = defaultMarkdown;
let hasPendingDownload = false;

const canvasPresets = {
  "ptt-enfermagem": {
    label: "PTT Enfermagem",
    path: "/content/ptt-enfermagem-canvas.md"
  },
  "lean-canvas": {
    label: "Lean Canvas",
    path: "/content/lean-canvas.md"
  }
};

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
  if (normalized.includes("problema") || normalized.includes("problem")) return "problema";
  if (normalized.includes("solucao") || normalized.includes("solution")) return "solucao";
  if (normalized.includes("metricas") || normalized.includes("key metrics")) return "metricas";
  if (normalized.includes("proposta") || normalized.includes("valor unica") || normalized.includes("unique value")) return "proposta";
  if (normalized.includes("vantagem") || normalized.includes("unfair advantage")) return "vantagem";
  if (normalized.includes("canais") || normalized.includes("channels")) return "canais";
  if (normalized.includes("segmentos") || normalized.includes("clientes") || normalized.includes("customer segments")) return "segmentos";
  if (normalized.includes("custos") || normalized.includes("cost structure")) return "custos";
  if (normalized.includes("receita") || normalized.includes("revenue streams")) return "receitas";
  if (normalized.includes("aderencia")) return "aderencia";
  if (normalized.includes("demanda")) return "demanda";
  if (normalized.includes("desenvolvimento")) return "desenvolvimento";
  if (normalized.includes("aplicabilidade")) return "aplicabilidade";
  if (normalized.includes("impacto")) return "impacto";
  if (normalized.includes("evidencias") || normalized.includes("difusao")) return "evidencias";

  return normalized.replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function parseFrontMatter(source) {
  source = String(source || "").replace(/^\uFEFF/, "");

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

function getFrontMatterText(source) {
  if (!source.startsWith("---")) return "";
  const end = source.indexOf("\n---", 3);
  if (end === -1) return "";
  return source.slice(0, end + 4).trim();
}

function parseYamlValue(value) {
  if (value === "true") return true;
  if (value === "false") return false;
  return value.replace(/^["']|["']$/g, "");
}

function isKnownTemplate(templateName) {
  return Object.prototype.hasOwnProperty.call(templateRegistry, templateName);
}

function resolveTemplateName(templateName, fallbackTemplate = DEFAULT_TEMPLATE) {
  if (isKnownTemplate(templateName)) return templateName;
  if (isKnownTemplate(fallbackTemplate)) return fallbackTemplate;
  return DEFAULT_TEMPLATE;
}

function getSelectedTemplateName() {
  return resolveTemplateName(templateSelect.value);
}

function getRenderedTemplateName() {
  const renderedBlock = canvasRoot.querySelector(".canvas-block[data-template]");
  return resolveTemplateName(renderedBlock?.dataset.template, getSelectedTemplateName());
}

function resolveMarkdownTemplate(data, fallbackTemplate = DEFAULT_TEMPLATE) {
  return resolveTemplateName(data.template, fallbackTemplate);
}

function ensureFrontMatterTemplate(frontMatter, templateName) {
  const resolvedTemplate = resolveTemplateName(templateName);
  if (!frontMatter) return `---\ntemplate: ${resolvedTemplate}\n---`;
  if (/^template\s*:/m.test(frontMatter)) {
    return frontMatter.replace(/^template\s*:.+$/m, `template: ${resolvedTemplate}`);
  }
  return frontMatter.replace(/^---\s*$/m, `---\ntemplate: ${resolvedTemplate}`);
}

function ensureMarkdownTemplate(source, fallbackTemplate) {
  const { data } = parseFrontMatter(source);
  if (isKnownTemplate(data.template)) return source;

  const resolvedTemplate = resolveTemplateName(fallbackTemplate);
  const frontMatter = getFrontMatterText(source);
  if (frontMatter) {
    return source.replace(frontMatter, ensureFrontMatterTemplate(frontMatter, resolvedTemplate));
  }

  return `${ensureFrontMatterTemplate("", resolvedTemplate)}\n\n${String(source || "").replace(/^\uFEFF/, "").trim()}\n`;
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

function getTemplate(templateName) {
  return templateRegistry[resolveTemplateName(templateName)];
}

function mergeSections(parsedSections, templateConfig) {
  const byKey = new Map(parsedSections.map((section) => [section.key, section]));
  return Object.keys(templateConfig.sections).map((key) => {
    const parsed = byKey.get(key);
    const meta = templateConfig.sections[key];
    return {
      key,
      icon: parsed?.icon || "",
      fields: parsed?.fields?.length ? parsed.fields : meta.fields.map(([title, content]) => ({ title, content }))
    };
  });
}

function isLeanSubarea(sectionKey, title) {
  const normalized = slugify(title);
  return (sectionKey === "problema" && normalized === "alternativas-existentes")
    || (sectionKey === "segmentos" && normalized === "primeiros-adotantes");
}

function renderField(field, sectionKey, icons, fieldIndex, templateName) {
  const icon = fieldIcon(sectionKey, field.title, icons);
  const subarea = templateName === "lean-canvas" && isLeanSubarea(sectionKey, field.title);
  return `
    <article class="field${subarea ? " field-subarea" : ""}" data-field-index="${fieldIndex}">
      ${subarea ? `<div class="subarea-title">${escapeHtml(field.title)}</div>` : `<h4>${renderIcon(icon)} ${escapeHtml(field.title)}</h4>`}
      <div class="editable" contenteditable="true">${markdownToHtml(field.content)}</div>
    </article>
  `;
}

function renderBlock(section, templateName, templateConfig, icons) {
  const meta = templateConfig.sections[section.key];
  const icon = section.icon || icons[section.key] || "square";
  const fields = section.fields.map((field, index) => renderField(field, section.key, icons, index, templateName)).join("");
  const badge = meta.required ? `<div class="required-badge">${escapeHtml(meta.required)}</div>` : "";
  const blockClass = meta.className || `block-${section.key}`;

  if (templateName === "ptt-enfermagem" && section.key === "evidencias") {
    return `
      <section class="canvas-block ${escapeHtml(blockClass)}" data-section="${escapeHtml(section.key)}">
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
    <section class="canvas-block ${escapeHtml(blockClass)}" data-section="${escapeHtml(section.key)}" data-template="${escapeHtml(templateName)}">
      <div class="block-head">
        <div class="block-icon">${renderIcon(icon)}</div>
        <div>
          <div class="title-row">${meta.number ? `<span class="block-number">${meta.number}</span>` : ""}<h3>${escapeHtml(meta.title)}</h3></div>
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
  const template = resolveMarkdownTemplate(data, getSelectedTemplateName());
  const templateConfig = getTemplate(template);
  const visual = data.visual || {};
  const icons = iconMap[template] || iconMap[DEFAULT_TEMPLATE];
  const parsedSections = parseMarkdown(body);
  const sections = mergeSections(parsedSections, templateConfig);
  const showIcons = iconsToggle.checked && visual.icons !== false;

  canvasRoot.className = `canvas-page ${templateConfig.className}${showIcons ? "" : " hide-icons"}`;
  canvasRoot.innerHTML = `
    <header class="canvas-header">
      <div class="header-symbol">${renderIcon(icons.page || "heart-pulse")}</div>
      <div>
        <h2>${escapeHtml(data.title || templateConfig.title)}</h2>
        <p>${escapeHtml(data.subtitle || templateConfig.subtitle)}</p>
      </div>
      <div class="header-logo"><img src="imgs/logo.png" alt="Logo"></div>
    </header>
    <div class="canvas-grid">
      ${sections.map((section) => renderBlock(section, template, templateConfig, icons)).join("")}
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
  }
  templateSelect.value = resolveMarkdownTemplate(data, getSelectedTemplateName());
}

loadInitialMarkdown();

renderButton.addEventListener("click", () => {
  localStorage.setItem("canvas-builder-md", markdownInput.value);
  hasPendingDownload = true;
  renderCanvas();
});

markdownInput.addEventListener("input", () => {
  localStorage.setItem("canvas-builder-md", markdownInput.value);
  hasPendingDownload = true;
  renderCanvas();
});

canvasRoot.addEventListener("focusout", syncMarkdownFromCanvas);
canvasRoot.addEventListener("change", syncMarkdownFromCanvas);

iconsToggle.addEventListener("change", () => {
  renderCanvas();
});

resetButton.addEventListener("click", () => {
  markdownInput.value = sourceMarkdown;
  localStorage.removeItem("canvas-builder-md");
  hasPendingDownload = false;
  syncIconToggleFromMarkdown();
  renderCanvas();
});

printButton.addEventListener("click", printCanvasPdf);
printToolbarButton.addEventListener("click", printCanvasPdf);
downloadButton.addEventListener("click", downloadMarkdown);
downloadHtmlButton.addEventListener("click", downloadHtml);
markdownFileInput.addEventListener("change", uploadMarkdown);
templateSelect.addEventListener("change", async () => {
  const nextTemplate = templateSelect.value;
  const currentTemplate = resolveMarkdownTemplate(parseFrontMatter(markdownInput.value).data, getRenderedTemplateName());

  if (!(await confirmPendingDownload())) {
    templateSelect.value = currentTemplate;
    return;
  }

  await loadCanvasPreset(nextTemplate);
});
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
      hasPendingDownload = false;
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
  syncMarkdownFromCanvas();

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
  hasPendingDownload = false;
}

function printCanvasPdf() {
  syncMarkdownFromCanvas();
  const { data } = parseFrontMatter(markdownInput.value);
  const previousTitle = document.title;
  document.title = data.title ? `${data.title} - Canvas` : "Canvas";
  document.body.classList.add("printing-canvas");

  window.setTimeout(() => {
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove("printing-canvas");
      document.title = previousTitle;
    }, 300);
  }, 50);
}

function syncMarkdownFromCanvas() {
  if (!canvasRoot.querySelector(".canvas-block")) return;
  const markdown = buildMarkdownFromCanvas();
  markdownInput.value = markdown;
  localStorage.setItem("canvas-builder-md", markdown);
  hasPendingDownload = true;
}

async function confirmPendingDownload() {
  if (!hasPendingDownload) return true;

  const shouldDownload = window.confirm(
    "Ha alteracoes no canvas atual que ainda nao foram baixadas em Markdown.\n\nClique em OK para baixar o Markdown antes de continuar.\nClique em Cancelar para permanecer neste canvas."
  );

  if (shouldDownload) {
    downloadMarkdown();
    return true;
  }

  return false;
}

async function loadCanvasPreset(templateName) {
  const preset = canvasPresets[templateName];
  if (!preset) return;

  try {
    const response = await fetch(preset.path, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    sourceMarkdown = await response.text();
    markdownInput.value = sourceMarkdown;
    localStorage.removeItem("canvas-builder-md");
    hasPendingDownload = false;
    syncIconToggleFromMarkdown();
    renderCanvas();
    sourceStatus.textContent = `${preset.label} carregado de ${preset.path}.`;
  } catch (error) {
    sourceStatus.textContent = `Nao foi possivel carregar ${preset.label}: ${error.message}`;
  }
}

async function uploadMarkdown(event) {
  const [file] = event.target.files;
  if (!file) return;
  const fallbackTemplate = getSelectedTemplateName();

  if (!(await confirmPendingDownload())) {
    markdownFileInput.value = "";
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    markdownInput.value = ensureMarkdownTemplate(String(reader.result || ""), fallbackTemplate);
    localStorage.setItem("canvas-builder-md", markdownInput.value);
    sourceMarkdown = markdownInput.value;
    hasPendingDownload = false;
    syncIconToggleFromMarkdown();
    renderCanvas();
    sourceStatus.textContent = `Arquivo carregado: ${file.name}`;
    markdownFileInput.value = "";
  });
  reader.readAsText(file);
}

function buildMarkdownFromCanvas() {
  const { data } = parseFrontMatter(markdownInput.value);
  const templateName = resolveMarkdownTemplate(data, getSelectedTemplateName());
  const templateConfig = getTemplate(templateName);
  const frontMatter = ensureFrontMatterTemplate(getFrontMatterText(markdownInput.value), templateName);
  const sections = [...canvasRoot.querySelectorAll(".canvas-block")].map((block) => {
    const key = block.dataset.section;
    const meta = templateConfig.sections[key];
    if (!meta) return "";

    const fields = [...block.querySelectorAll(".field")].map((field) => {
      const title = field.querySelector("h4")?.innerText.trim()
        || field.querySelector(".subarea-title")?.innerText.trim()
        || "Campo";
      const content = editableToMarkdown(field.querySelector(".editable"));
      return `### ${title}\n${content}`;
    });

    const heading = meta.number ? `## ${meta.number}. ${meta.title}` : `## ${meta.title}`;
    return `${heading}\n\n${fields.join("\n\n")}`;
  }).filter(Boolean);

  return `${frontMatter}\n\n${sections.join("\n\n")}\n`;
}

function editableToMarkdown(editable) {
  if (!editable) return "";

  const lines = [];
  [...editable.children].forEach((child) => {
    if (child.tagName === "UL") {
      [...child.querySelectorAll("li")].forEach((item) => {
        const checkbox = item.querySelector("input[type='checkbox']");
        const text = item.innerText.trim();
        if (checkbox) {
          lines.push(`- [${checkbox.checked ? "x" : " "}] ${text}`);
        } else {
          lines.push(`- ${text}`);
        }
      });
      return;
    }

    const text = child.innerText.trim();
    if (text) lines.push(text);
  });

  if (!lines.length) return editable.innerText.trim();
  return lines.join("\n");
}

async function downloadHtml() {
  syncMarkdownFromCanvas();
  const { data } = parseFrontMatter(markdownInput.value);
  const title = data.title || "canvas";
  const fileName = `${slugify(title) || "canvas"}.html`;
  let styles = "";

  try {
    const response = await fetch("styles.css", { cache: "no-store" });
    if (response.ok) {
      styles = `<style>${await response.text()}</style>`;
    }
  } catch (error) {
    styles = `<link rel="stylesheet" href="styles.css">`;
  }

  const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    ${styles}
  </head>
  <body>
    <main class="preview-panel exported-html">
      ${canvasRoot.outerHTML}
    </main>
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"><\/script>
    <script>lucide.createIcons();<\/script>
  </body>
</html>`;
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
