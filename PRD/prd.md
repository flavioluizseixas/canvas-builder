# Adendo ao PRD — Sistema de Ícones e Símbolos Visuais por Template

## 1. Objetivo deste Adendo

Adicionar ao sistema **Canvas Builder MD** uma camada visual baseada em ícones/símbolos, de modo que cada template de canvas possua uma identidade visual própria.

Para o template `ptt-enfermagem`, o sistema deve usar símbolos visuais relacionados à Enfermagem, ao cuidado, ao SUS, aos Objetivos de Desenvolvimento Sustentável — ODS, à evidência científica, à difusão do conhecimento e ao impacto social.

O objetivo é que o canvas gerado preserve a lógica visual da figura de referência apresentada anteriormente, mas em formato totalmente editável em HTML/CSS/JavaScript.

---

## 2. Requisito Visual Geral

O sistema deve associar cada bloco do canvas a um ícone principal.

Cada ícone deve aparecer:

1. No canto superior do bloco.
2. Próximo ao título do eixo.
3. Com tamanho proporcional ao bloco.
4. Com cor compatível com a paleta visual do respectivo eixo.
5. Preferencialmente dentro de um círculo, selo ou contêiner visual.

Exemplo visual esperado:

```text
[ícone circular]
2. Eixo de Aderência Acadêmica
O porquê
```

---

## 3. Biblioteca de Ícones

O sistema deve utilizar uma biblioteca aberta de ícones, preferencialmente uma das seguintes:

```text
Lucide Icons
Heroicons
Font Awesome Free
Bootstrap Icons
Material Symbols
```

Para o MVP, recomenda-se usar:

```text
Lucide Icons
```

Motivos:

* Visual limpo.
* Estilo moderno.
* Fácil uso em JavaScript.
* Boa variedade de ícones de saúde, usuários, arquivo, checklist, globo, alvo, megafone etc.
* Permite renderização como SVG.

---

## 4. Requisito Técnico para Ícones

Cada template deve possuir um mapa de ícones.

Exemplo:

```javascript
const templateIcons = {
  "ptt-enfermagem": {
    appSymbol: "heart-pulse",
    identificacao: "clipboard-list",
    aderencia: "graduation-cap",
    demanda: "users-round",
    desenvolvimento: "stethoscope",
    aplicabilidade: "globe-2",
    impacto: "heart-handshake",
    evidencias: "clipboard-check",
    difusao: "megaphone",
    sus: "cross",
    ods: "circle-dot"
  }
};
```

O renderizador deve buscar o ícone correto a partir do template e da seção.

---

## 5. Ícones Recomendados para o Template PTT Enfermagem

### 5.1 Cabeçalho Geral

Usar um símbolo que remeta a cuidado em saúde.

Ícone recomendado:

```text
heart-pulse
```

Alternativas:

```text
cross
activity
heart
hospital
```

Uso:

* Ao lado do título principal.
* Pode aparecer também no canto superior esquerdo da página.

---

### 5.2 Bloco 1 — Identificação do Produto

Função do bloco:

```text
Registrar o título, tipo de PTT, subtipo e autoria.
```

Ícone recomendado:

```text
clipboard-list
```

Alternativas:

```text
file-text
badge-check
id-card
```

Justificativa visual:

O ícone deve remeter a ficha, formulário, registro ou documentação formal.

---

### 5.3 Bloco 2 — Eixo de Aderência Acadêmica

Função do bloco:

```text
Explicar o vínculo acadêmico e o porquê do produto.
```

Ícone recomendado:

```text
graduation-cap
```

Alternativas:

```text
book-open
landmark
school
```

Justificativa visual:

Representa formação, ciência, vínculo acadêmico, programa de pós-graduação e aderência à linha de pesquisa.

---

### 5.4 Bloco 3 — Eixo de Demanda e Contexto

Função do bloco:

```text
Explicar a origem da demanda, o problema identificado e a necessidade real que motivou o produto.
```

Ícone recomendado:

```text
users-round
```

Alternativas:

```text
search
map-pin
message-circle-question
target
```

Justificativa visual:

Representa atores sociais, comunidade, demanda real, contexto de uso e problema situado.

Este eixo deve aparecer obrigatoriamente entre:

```text
Aderência Acadêmica → Demanda e Contexto → Desenvolvimento Técnico
```

---

### 5.5 Bloco 4 — Eixo de Desenvolvimento Técnico

Função do bloco:

```text
Explicar inovação, complexidade, recursos e densidade técnico-científica.
```

Ícone recomendado:

```text
stethoscope
```

Alternativas:

```text
settings
flask-conical
cpu
wrench
monitor-cog
```

Justificativa visual:

Como o template é da área de Enfermagem, o estetoscópio aproxima o desenvolvimento técnico do cuidado em saúde. Também pode ser combinado com engrenagem ou frasco de laboratório para indicar tecnologia e pesquisa aplicada.

---

### 5.6 Bloco 5 — Eixo de Aplicabilidade e Alcance

Função do bloco:

```text
Explicar abrangência territorial, replicabilidade e tipo de impacto.
```

Ícone recomendado:

```text
globe-2
```

Alternativas:

```text
map
map-pin
route
share-2
```

Justificativa visual:

Representa alcance local, regional, nacional ou internacional, além da possibilidade de disseminação e replicabilidade.

---

### 5.7 Bloco 6 — Eixo de Valor e Impacto Social

Função do bloco:

```text
Explicar o público-alvo, o valor social, o impacto no cuidado, o alinhamento com SUS/ODS e o impacto político/econômico.
```

Ícone recomendado:

```text
heart-handshake
```

Alternativas:

```text
hand-heart
heart-pulse
users
accessibility
badge-plus
```

Justificativa visual:

Representa cuidado, compromisso social, cooperação, equidade, impacto sobre pessoas e fortalecimento do SUS.

---

### 5.8 Bloco 7 — Evidências e Difusão

Função do bloco:

```text
Registrar comprovação auditável e estratégias de popularização da ciência.
```

Ícones recomendados:

Para evidências:

```text
clipboard-check
```

Para difusão:

```text
megaphone
```

Alternativas:

```text
file-check
link
badge-check
share-2
newspaper
radio
```

Justificativa visual:

O bloco combina dois sentidos: comprovar e compartilhar.

---

## 6. Ícones Complementares

Além dos ícones principais dos blocos, o sistema pode usar ícones menores para campos internos.

### 6.1 SUS

Ícone sugerido:

```text
cross
```

Alternativas:

```text
hospital
heart-pulse
badge-plus
```

Uso:

* Próximo ao campo “Alinhamento com o SUS”.
* No rodapé institucional do template.

---

### 6.2 ODS

Ícone sugerido:

```text
circle-dot
```

Alternativas:

```text
goal
target
globe
```

Observação:

Como a identidade visual oficial dos ODS possui marca própria, o sistema não deve depender dela no MVP. Deve usar um ícone genérico representando objetivo, meta ou desenvolvimento sustentável.

---

### 6.3 Popularização da Ciência

Ícone sugerido:

```text
megaphone
```

Alternativas:

```text
radio
newspaper
share-2
messages-square
```

---

### 6.4 Evidência Auditável

Ícone sugerido:

```text
file-check
```

Alternativas:

```text
clipboard-check
link
badge-check
archive
```

---

## 7. Estrutura Técnica Recomendada

Criar um arquivo específico para mapear ícones.

Arquivo:

```text
src/icons.js
```

Conteúdo sugerido:

```javascript
export const iconMap = {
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
```

---

## 8. Função para Renderizar Ícones

Criar uma função utilitária para renderizar ícones.

Exemplo:

```javascript
function renderIcon(iconName, className = "canvas-icon") {
  return `<i data-lucide="${iconName}" class="${className}"></i>`;
}
```

Após renderizar o HTML, chamar:

```javascript
lucide.createIcons();
```

---

## 9. Exemplo de Renderização de Bloco com Ícone

O renderizador deve criar cada bloco seguindo estrutura semelhante a esta:

```html
<section class="canvas-block block-aderencia">
  <div class="block-icon">
    <i data-lucide="graduation-cap"></i>
  </div>

  <div class="block-number">2</div>

  <h2>Eixo de Aderência Acadêmica</h2>
  <p class="block-subtitle">O porquê</p>

  <div class="required-badge">
    Critério obrigatório para avaliação
  </div>

  <div class="field" contenteditable="true" data-section="aderencia" data-field="vinculo-academico">
    <h3>Vínculo Acadêmico</h3>
    <p>Em qual Área de Concentração, Linha de Pesquisa ou Projeto de Pesquisa o produto se insere?</p>
  </div>
</section>
```

---

## 10. Estilo Visual dos Ícones

Adicionar ao CSS:

```css
.block-icon {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px auto;
  background: rgba(255, 255, 255, 0.85);
  border: 2px solid currentColor;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.block-icon svg {
  width: 30px;
  height: 30px;
  stroke-width: 2.2;
}

.block-aderencia {
  color: #4d7c0f;
}

.block-demanda {
  color: #d97706;
}

.block-desenvolvimento {
  color: #2563eb;
}

.block-aplicabilidade {
  color: #7c3aed;
}

.block-impacto {
  color: #e11d48;
}

.block-evidencias {
  color: #0f766e;
}
```

---

## 11. Controle de Exibição de Ícones

O painel visual deve incluir uma opção:

```text
[ ] Exibir ícones
```

Quando ativado, os ícones aparecem nos blocos.

Quando desativado, o layout deve ocultar os ícones, preservando o espaço visual de forma harmônica.

Implementação sugerida:

```javascript
state.visual.showIcons = true;
```

CSS:

```css
.canvas-page.hide-icons .block-icon {
  display: none;
}
```

---

## 12. Ícones no Markdown

O Markdown pode permitir personalização opcional de ícones por seção.

Exemplo:

```markdown
## 3. Eixo de Demanda e Contexto
icon: users-round

### Origem da Demanda
- [ ] Contratada por ator social público ou privado
- [x] Proveniente de edital de fomento
- [ ] Demanda espontânea da equipe de pesquisa
```

Regra:

* Se a seção possuir `icon: nome-do-icone`, usar esse ícone.
* Caso contrário, usar o ícone padrão do template.

---

## 13. Atualização do YAML Front Matter

Adicionar opção global para ícones no YAML:

```markdown
---
template: ptt-enfermagem
title: Canvas de Produtos Técnicos e Tecnológicos em Enfermagem
subtitle: Ciência, cuidado e impacto social para o SUS e para a sociedade
visual:
  icons: true
  iconLibrary: lucide
  palette: enfermagem
---
```

---

## 14. Paleta Visual do Template PTT Enfermagem

A paleta deve remeter à área da saúde, cuidado, ciência e compromisso social.

Paleta sugerida:

```javascript
const enfermagemPalette = {
  pageTitle: "#082f49",
  subtitle: "#0f766e",

  identificacao: "#0f766e",
  aderencia: "#4d7c0f",
  demanda: "#d97706",
  desenvolvimento: "#2563eb",
  aplicabilidade: "#7c3aed",
  impacto: "#e11d48",
  evidencias: "#0f766e",

  background: "#f8fafc",
  blockBackground: "#ffffff",
  mutedBackground: "#f1f5f9",
  border: "#cbd5e1",
  text: "#0f172a"
};
```

---

## 15. Requisito de Identidade Visual do Template PTT Enfermagem

O template `ptt-enfermagem` deve transmitir visualmente os seguintes conceitos:

```text
Ciência
Cuidado
SUS
ODS
Impacto social
Aplicabilidade prática
Evidência auditável
Difusão do conhecimento
```

Para isso, o layout deve conter:

1. Título superior com símbolo de saúde.
2. Cores suaves e institucionais.
3. Blocos com ícones circulares.
4. Setas entre os eixos principais.
5. Rodapé com destaque para comprovação e popularização da ciência.
6. Símbolos complementares de cuidado, saúde coletiva ou difusão.
7. Frase final curta reforçando o compromisso social.

Frase sugerida para o rodapé:

```text
Enfermagem + SUS + ODS: promover cuidado, conhecimento e transformação social com qualidade e equidade.
```

---

## 16. Ajuste no Prompt para o Codex

Adicionar ao prompt de geração do código:

```text
Implemente um sistema de ícones visuais por template usando Lucide Icons.

Para o template ptt-enfermagem, cada bloco deve ter um ícone circular no topo, com os seguintes ícones:
- Identificação do Produto: clipboard-list
- Aderência Acadêmica: graduation-cap
- Demanda e Contexto: users-round
- Desenvolvimento Técnico: stethoscope
- Aplicabilidade e Alcance: globe-2
- Valor e Impacto Social: heart-handshake
- Evidências e Difusão: clipboard-check
- Popularização da Ciência: megaphone
- SUS: cross
- ODS: target

O sistema deve permitir esconder ou mostrar os ícones por configuração visual. O YAML front matter deve aceitar:

visual:
  icons: true
  iconLibrary: lucide
  palette: enfermagem

O renderizador deve usar os ícones padrão do template, mas permitir sobrescrever o ícone de uma seção se o Markdown trouxer uma linha icon: nome-do-icone logo após o título da seção.

Os ícones devem ser renderizados como SVG usando Lucide Icons e devem acompanhar a cor principal do bloco.
```

---

## 17. Critério de Aceitação Adicional

### CA08 — Ícones por Template

Dado o template `ptt-enfermagem`, quando o canvas for renderizado, então cada eixo deve apresentar um ícone visual coerente com sua função.

### CA09 — Eixo de Demanda e Contexto

Dado o template `ptt-enfermagem`, o eixo “Demanda e Contexto” deve aparecer com ícone próprio, preferencialmente `users-round`, e deve estar posicionado entre “Aderência Acadêmica” e “Desenvolvimento Técnico”.

### CA10 — Configuração de Ícones

Dado o YAML com:

```yaml
visual:
  icons: false
```

quando o canvas for renderizado, então os ícones devem ser ocultados sem quebrar o layout.

### CA11 — Personalização de Ícone por Seção

Dado uma seção Markdown com:

```markdown
icon: search
```

quando o canvas for renderizado, então essa seção deve usar o ícone `search` em vez do ícone padrão do template.
