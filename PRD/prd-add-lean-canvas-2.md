# PRD Incremental Ajustado — Lean Canvas em Português com 9 Blocos

## 1. Objetivo desta Incrementação

Adaptar o template `lean-canvas` do sistema **Canvas Builder MD** para que os nomes dos blocos apareçam em **português**, mantendo a estrutura visual clássica do Lean Canvas apresentada na referência.

O template deve continuar usando:

```yaml
template: lean-canvas
```

mas a renderização visual, os exemplos e os títulos dos blocos devem usar português.

---

## 2. Estrutura Correta do Lean Canvas em Português

O template deve conter **9 blocos principais**:

```text
1. Problema
2. Solução
3. Proposta de Valor Única
4. Vantagem Injusta
5. Segmentos de Clientes
6. Métricas-Chave
7. Canais
8. Estrutura de Custos
9. Fontes de Receita
```

O template **não deve conter**:

```text
Evidências e Experimentos
```

---

## 3. Subáreas Internas

Dois blocos devem possuir subáreas internas:

```text
Problema
└── Alternativas Existentes

Segmentos de Clientes
└── Primeiros Adotantes
```

Essas subáreas devem aparecer visualmente dentro dos respectivos blocos principais, e não como blocos independentes.

---

## 4. Layout Visual Esperado

O layout deve seguir a estrutura clássica em A4 paisagem:

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Lean Canvas Digital                                      Subtítulo           │
├───────────────┬───────────────┬──────────────────┬───────────────┬──────────┤
│ Problema      │ Solução       │ Proposta de      │ Vantagem      │ Segmentos│
│               │               │ Valor Única      │ Injusta       │ de       │
│               ├───────────────┤                  ├───────────────┤ Clientes │
│ Alternativas  │ Métricas-     │                  │ Canais        │ Primeiros│
│ Existentes    │ Chave         │                  │               │ Adotantes│
├───────────────┴───────────────┴────────┬─────────┴───────────────┴──────────┤
│ Estrutura de Custos                     │ Fontes de Receita                  │
└─────────────────────────────────────────┴────────────────────────────────────┘
```

---

## 5. Regra Espacial dos Blocos Inferiores

Os blocos inferiores devem seguir a referência visual:

```text
Estrutura de Custos ocupa da esquerda até a metade do bloco central.
Fontes de Receita ocupa da metade do bloco central até a direita.
```

Para isso, usar uma grade com **10 colunas**:

```text
Problema                         colunas 1–2
Solução / Métricas-Chave          colunas 3–4
Proposta de Valor Única           colunas 5–6
Vantagem Injusta / Canais         colunas 7–8
Segmentos de Clientes             colunas 9–10

Estrutura de Custos               colunas 1–5
Fontes de Receita                 colunas 6–10
```

---

## 6. Cabeçalho do Template

O cabeçalho deve ocupar toda a largura superior.

Texto padrão:

```text
Lean Canvas Digital
Mapeie como sua solução digital cria, entrega e captura valor
```

O texto deve vir do YAML front matter:

```yaml
template: lean-canvas
title: Lean Canvas Digital
subtitle: Mapeie como sua solução digital cria, entrega e captura valor
```

Caso o usuário não informe `title` e `subtitle`, usar:

```text
Título padrão: Lean Canvas
Subtítulo padrão: Mapeie seu modelo de negócio, suas hipóteses e sua estratégia de validação
```

---

## 7. Blocos do Template

### 7.1 Problema

Título visual:

```text
Problema
```

Função:

Registrar as principais dores, necessidades ou problemas do usuário.

Campos esperados:

```markdown
### Principais Problemas
- Problema 1
- Problema 2
- Problema 3

### Alternativas Existentes
- Alternativa 1
- Alternativa 2
```

A seção `Alternativas Existentes` deve ser renderizada como subárea dentro do bloco `Problema`.

Ícone:

```text
circle-alert
```

Cor sugerida:

```text
#ec4899
```

---

### 7.2 Solução

Título visual:

```text
Solução
```

Função:

Registrar como o produto ou serviço pretende resolver os problemas.

Campos esperados:

```markdown
### Solução Proposta
Descrição da solução.

### Funcionalidades Principais
- Funcionalidade 1
- Funcionalidade 2
- Funcionalidade 3
```

Ícone:

```text
lightbulb
```

Cor sugerida:

```text
#ec4899
```

---

### 7.3 Métricas-Chave

Título visual:

```text
Métricas-Chave
```

Função:

Registrar indicadores principais de validação, tração, desempenho e aprendizado.

Campos esperados:

```markdown
### Indicadores
- Indicador 1
- Indicador 2
- Indicador 3
```

Ícone:

```text
chart-column
```

Cor sugerida:

```text
#ec4899
```

---

### 7.4 Proposta de Valor Única

Título visual:

```text
Proposta de Valor Única
```

Função:

Registrar a promessa central do produto, o benefício principal e o diferencial percebido.

Campos esperados:

```markdown
### Proposta Central de Valor
Descrição da proposta de valor.

### Frase de Impacto
Frase curta que resume o valor central.
```

Ícone:

```text
gem
```

Cor sugerida:

```text
#ec4899
```

Este bloco deve ficar no centro do canvas e ocupar duas linhas verticais.

---

### 7.5 Vantagem Injusta

Título visual:

```text
Vantagem Injusta
```

Função:

Registrar o que o produto, equipe ou organização possui que é difícil de copiar.

Campos esperados:

```markdown
### Vantagens Difíceis de Copiar
- Vantagem 1
- Vantagem 2
- Vantagem 3
```

Ícone:

```text
shield-check
```

Cor sugerida:

```text
#ec4899
```

Observação:

O termo “Vantagem Injusta” deve ser mantido por ser uma tradução usual de *Unfair Advantage* no Lean Canvas. Se desejar, o sistema pode mostrar tooltip explicativo:

```text
Aquilo que é difícil de copiar ou replicar pelos concorrentes.
```

---

### 7.6 Canais

Título visual:

```text
Canais
```

Função:

Registrar como a solução chegará aos usuários, clientes, parceiros ou instituições.

Campos esperados:

```markdown
### Canais
- Canal 1
- Canal 2
- Canal 3
```

Ícone:

```text
route
```

Cor sugerida:

```text
#ec4899
```

---

### 7.7 Segmentos de Clientes

Título visual:

```text
Segmentos de Clientes
```

Função:

Registrar os segmentos de clientes, usuários ou instituições atendidas.

Campos esperados:

```markdown
### Segmentos de Clientes
- Segmento 1
- Segmento 2
- Segmento 3

### Primeiros Adotantes
- Primeiro adotante 1
- Primeiro adotante 2
```

A seção `Primeiros Adotantes` deve ser renderizada como subárea dentro do bloco `Segmentos de Clientes`.

Ícone:

```text
users-round
```

Cor sugerida:

```text
#ec4899
```

---

### 7.8 Estrutura de Custos

Título visual:

```text
Estrutura de Custos
```

Função:

Registrar os principais custos fixos, variáveis, operacionais e estratégicos.

Campos esperados:

```markdown
### Principais Custos
- Custo 1
- Custo 2
- Custo 3
```

Ícone:

```text
calculator
```

Cor sugerida:

```text
#65a30d
```

Este bloco deve ocupar a parte inferior esquerda, indo até a metade do bloco central.

---

### 7.9 Fontes de Receita

Título visual:

```text
Fontes de Receita
```

Função:

Registrar as fontes de receita ou formas de sustentabilidade econômica.

Campos esperados:

```markdown
### Fontes de Receita
- Fonte de receita 1
- Fonte de receita 2
- Fonte de receita 3
```

Ícone:

```text
badge-dollar-sign
```

Cor sugerida:

```text
#facc15
```

Este bloco deve ocupar a parte inferior direita, começando na metade do bloco central.

---

## 8. Alterações em `src/templates.js`

Substituir a definição anterior de `lean-canvas` por esta versão com títulos em português.

```javascript
export const leanCanvasTemplate = {
  name: "Lean Canvas",
  className: "template-lean-canvas",
  title: "Lean Canvas Digital",
  subtitle: "Mapeie como sua solução digital cria, entrega e captura valor",
  sections: [
    {
      id: "problema",
      title: "Problema",
      match: ["problema", "problem"],
      area: "problem",
      className: "block-problem",
      icon: "circle-alert"
    },
    {
      id: "solucao",
      title: "Solução",
      match: ["solução", "solucao", "solution"],
      area: "solution",
      className: "block-solution",
      icon: "lightbulb"
    },
    {
      id: "metricas-chave",
      title: "Métricas-Chave",
      match: ["métricas-chave", "metricas-chave", "métricas", "metricas", "key metrics"],
      area: "key-metrics",
      className: "block-key-metrics",
      icon: "chart-column"
    },
    {
      id: "proposta-valor-unica",
      title: "Proposta de Valor Única",
      match: [
        "proposta de valor única",
        "proposta de valor unica",
        "proposta de valor",
        "unique value proposition"
      ],
      area: "unique-value-proposition",
      className: "block-unique-value-proposition",
      icon: "gem"
    },
    {
      id: "vantagem-injusta",
      title: "Vantagem Injusta",
      match: ["vantagem injusta", "vantagem competitiva", "unfair advantage"],
      area: "unfair-advantage",
      className: "block-unfair-advantage",
      icon: "shield-check"
    },
    {
      id: "canais",
      title: "Canais",
      match: ["canais", "channels"],
      area: "channels",
      className: "block-channels",
      icon: "route"
    },
    {
      id: "segmentos-clientes",
      title: "Segmentos de Clientes",
      match: ["segmentos de clientes", "clientes", "customer segments"],
      area: "customer-segments",
      className: "block-customer-segments",
      icon: "users-round"
    },
    {
      id: "estrutura-custos",
      title: "Estrutura de Custos",
      match: ["estrutura de custos", "custos", "cost structure"],
      area: "cost-structure",
      className: "block-cost-structure",
      icon: "calculator"
    },
    {
      id: "fontes-receita",
      title: "Fontes de Receita",
      match: ["fontes de receita", "receitas", "revenue streams"],
      area: "revenue-streams",
      className: "block-revenue-streams",
      icon: "badge-dollar-sign"
    }
  ]
};
```

Registrar o template como:

```javascript
templates["lean-canvas"] = leanCanvasTemplate;
```

ou incluí-lo no objeto principal:

```javascript
export const templates = {
  "ptt-enfermagem": pttEnfermagemTemplate,
  "lean-canvas": leanCanvasTemplate
};
```

---

## 9. Alterações em `src/icons.js`

Substituir o mapeamento anterior do Lean Canvas por IDs em português:

```javascript
export const leanCanvasIcons = {
  page: "layout-template",
  problema: "circle-alert",
  solucao: "lightbulb",
  "metricas-chave": "chart-column",
  "proposta-valor-unica": "gem",
  "vantagem-injusta": "shield-check",
  canais: "route",
  "segmentos-clientes": "users-round",
  "estrutura-custos": "calculator",
  "fontes-receita": "badge-dollar-sign"
};
```

Caso o sistema use os nomes técnicos em inglês para CSS, isso não é problema. O importante é que a **interface visual** e o **Markdown de exemplo** estejam em português.

---

## 10. CSS Visual do Lean Canvas

O CSS pode manter classes técnicas em inglês para facilitar compatibilidade, mas os títulos exibidos devem ser em português.

Adicionar ou substituir em `styles/templates.css`:

```css
.template-lean-canvas {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  grid-template-rows: auto 1fr 1fr auto;
  gap: 8px;
}

.template-lean-canvas .lean-header,
.template-lean-canvas .header-block {
  grid-column: 1 / 11;
  grid-row: 1;
  color: #1d4ed8;
}

.template-lean-canvas .block-problem {
  grid-column: 1 / 3;
  grid-row: 2 / 4;
  color: #ec4899;
}

.template-lean-canvas .block-solution {
  grid-column: 3 / 5;
  grid-row: 2;
  color: #ec4899;
}

.template-lean-canvas .block-key-metrics {
  grid-column: 3 / 5;
  grid-row: 3;
  color: #ec4899;
}

.template-lean-canvas .block-unique-value-proposition {
  grid-column: 5 / 7;
  grid-row: 2 / 4;
  color: #ec4899;
}

.template-lean-canvas .block-unfair-advantage {
  grid-column: 7 / 9;
  grid-row: 2;
  color: #ec4899;
}

.template-lean-canvas .block-channels {
  grid-column: 7 / 9;
  grid-row: 3;
  color: #ec4899;
}

.template-lean-canvas .block-customer-segments {
  grid-column: 9 / 11;
  grid-row: 2 / 4;
  color: #ec4899;
}

.template-lean-canvas .block-cost-structure {
  grid-column: 1 / 6;
  grid-row: 4;
  color: #65a30d;
}

.template-lean-canvas .block-revenue-streams {
  grid-column: 6 / 11;
  grid-row: 4;
  color: #eab308;
}
```

---

## 11. Estilo Visual Inspirado na Figura

### Cabeçalho azul

```css
.template-lean-canvas .canvas-header {
  background: #3f5bd8;
  color: white;
  border-radius: 0;
  padding: 14px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

### Títulos dos blocos em faixas coloridas

```css
.template-lean-canvas .canvas-block-title {
  background: currentColor;
  color: white;
  text-align: center;
  font-weight: 800;
  padding: 6px;
  border-radius: 0;
  margin: -10px -10px 10px -10px;
}
```

### Blocos com fundo cinza claro

```css
.template-lean-canvas .canvas-block {
  background: #f3f4f6;
  border: none;
  border-radius: 0;
  box-shadow: none;
  padding: 10px;
  overflow: hidden;
}
```

### Campos em estilo nota adesiva

```css
.template-lean-canvas .field {
  background: #fef9c3;
  border-radius: 0;
  padding: 8px;
  min-height: 48px;
  font-size: 11px;
  box-shadow: none;
}
```

---

## 12. Subáreas Internas em Português

O renderer deve tratar como subáreas internas os campos:

```text
Alternativas Existentes
Primeiros Adotantes
```

### 12.1 Alternativas Existentes

Se o Markdown possuir:

```markdown
### Alternativas Existentes
...
```

dentro da seção `## Problema`, renderizar uma faixa interna com o título:

```text
Alternativas Existentes
```

CSS sugerido:

```css
.template-lean-canvas .subarea-title {
  background: #3f5bd8;
  color: white;
  font-weight: 700;
  text-align: center;
  padding: 6px;
  margin: 10px -10px 8px -10px;
}
```

### 12.2 Primeiros Adotantes

Se o Markdown possuir:

```markdown
### Primeiros Adotantes
...
```

dentro da seção `## Segmentos de Clientes`, renderizar uma faixa interna com o título:

```text
Primeiros Adotantes
```

---

## 13. Markdown de Exemplo em Português

Criar ou substituir:

```text
examples/lean-canvas.md
```

Conteúdo:

```markdown
---
template: lean-canvas
title: Lean Canvas Digital
subtitle: Mapeie como sua solução digital cria, entrega e captura valor
author: Flávio Seixas
version: 1.0
paper: A4
orientation: landscape
visual:
  icons: true
  iconLibrary: lucide
  palette: digital-lean
---

## Problema

### Principais Problemas
- Variação na classificação de risco entre profissionais.
- Tempo elevado de espera na triagem.
- Dificuldade de registrar justificativas clínicas de forma padronizada.

### Alternativas Existentes
- Planilhas.
- Formulários em papel.
- Protocolos impressos.
- Sistemas hospitalares pouco adaptados à realidade local.

## Solução

### Solução Proposta
Aplicação web para apoiar profissionais de enfermagem na classificação inicial de risco.

### Funcionalidades Principais
- Registro estruturado dos sinais e sintomas.
- Sugestão de classificação baseada em protocolo.
- Histórico de atendimentos.
- Exportação de relatórios.

## Métricas-Chave

### Indicadores
- Tempo médio de triagem.
- Percentual de classificações revisadas.
- Número de profissionais capacitados.
- Número de atendimentos registrados.
- Satisfação dos usuários.

## Proposta de Valor Única

### Proposta Central de Valor
Triagem mais segura, rápida e padronizada para serviços de saúde.

### Frase de Impacto
Apoio digital à decisão para equipes de enfermagem.

## Vantagem Injusta

### Vantagens Difíceis de Copiar
- Integração com pesquisa acadêmica.
- Validação com profissionais de enfermagem.
- Adaptação ao contexto do SUS.
- Base em protocolos assistenciais.
- Experiência acumulada em informática em saúde.

## Canais

### Canais
- Capacitação em serviços de saúde.
- Parcerias com programas de pós-graduação.
- Projetos de extensão.
- Apresentação para gestores do SUS.

## Segmentos de Clientes

### Segmentos de Clientes
- Profissionais de enfermagem.
- Unidades básicas de saúde.
- UPAs.
- Hospitais públicos.
- Serviços vinculados ao SUS.

### Primeiros Adotantes
- Serviços com alta demanda assistencial.
- Equipes interessadas em qualificar a classificação de risco.
- Gestores envolvidos com inovação em saúde.

## Estrutura de Custos

### Principais Custos
- Desenvolvimento de software.
- Hospedagem.
- Suporte técnico.
- Capacitação.
- Validação clínica.
- Manutenção.

## Fontes de Receita

### Fontes de Receita
- Projeto institucional.
- Licenciamento para instituições.
- Prestação de serviço de implantação.
- Capacitação profissional.
- Editais de fomento.
```

---

## 14. Ajuste no Renderer

O renderer deve garantir que:

1. O template `lean-canvas` renderize exatamente 9 blocos principais.
2. Os títulos visualizados estejam em português.
3. Não exista bloco separado para `Alternativas Existentes`.
4. Não exista bloco separado para `Primeiros Adotantes`.
5. `Alternativas Existentes` seja renderizado como subárea dentro de `Problema`.
6. `Primeiros Adotantes` seja renderizado como subárea dentro de `Segmentos de Clientes`.
7. Não seja renderizado o bloco `Evidências e Experimentos`.
8. O cabeçalho seja visualmente destacado em azul.

---

## 15. Regras de Matching das Seções

O sistema deve aceitar títulos em português e, opcionalmente, títulos em inglês para compatibilidade.

Mapeamento:

```text
Problema / Problem → block-problem
Solução / Solution → block-solution
Métricas-Chave / Key Metrics → block-key-metrics
Proposta de Valor Única / Unique Value Proposition → block-unique-value-proposition
Vantagem Injusta / Unfair Advantage → block-unfair-advantage
Canais / Channels → block-channels
Segmentos de Clientes / Customer Segments → block-customer-segments
Estrutura de Custos / Cost Structure → block-cost-structure
Fontes de Receita / Revenue Streams → block-revenue-streams
```

Se um Markdown antigo possuir:

```text
Evidências e Experimentos
```

o sistema deve ignorar essa seção ou mostrar aviso:

```text
A seção “Evidências e Experimentos” não faz parte do template Lean Canvas clássico e não será renderizada.
```

---

## 16. Critérios de Aceitação

### CA01 — Nomes em português

O template `lean-canvas` deve exibir os nomes dos blocos em português:

```text
Problema
Solução
Proposta de Valor Única
Vantagem Injusta
Segmentos de Clientes
Métricas-Chave
Canais
Estrutura de Custos
Fontes de Receita
```

---

### CA02 — Número de blocos

O template `lean-canvas` deve renderizar exatamente 9 blocos principais.

---

### CA03 — Ausência de Evidências e Experimentos

O template `lean-canvas` não deve renderizar o bloco “Evidências e Experimentos”.

---

### CA04 — Subárea Alternativas Existentes

O conteúdo `Alternativas Existentes` deve aparecer dentro do bloco `Problema`.

---

### CA05 — Subárea Primeiros Adotantes

O conteúdo `Primeiros Adotantes` deve aparecer dentro do bloco `Segmentos de Clientes`.

---

### CA06 — Distribuição superior

A área superior deve ter 5 colunas visuais:

```text
Problema | Solução/Métricas-Chave | Proposta de Valor Única | Vantagem Injusta/Canais | Segmentos de Clientes
```

---

### CA07 — Distribuição inferior

Os blocos inferiores devem obedecer à divisão:

```text
Estrutura de Custos: colunas 1 a 5
Fontes de Receita: colunas 6 a 10
```

Ou seja:

```text
Estrutura de Custos termina na metade do bloco central.
Fontes de Receita começa na metade do bloco central.
```

---

### CA08 — Exportação PDF

O template deve ser exportado em PDF A4 paisagem preservando o layout.

---

### CA09 — Exportação HTML

O template deve ser exportado em HTML estático preservando o layout.

---

### CA10 — Exportação Markdown

O Markdown exportado deve manter:

```yaml
template: lean-canvas
```

e os nomes das seções em português.

---

### CA11 — Qualidade visual

O layout deve se aproximar da referência visual enviada, com:

* Cabeçalho azul.
* Títulos de blocos em faixas coloridas.
* Fundo claro.
* Campos em estilo nota adesiva.
* Grade em paisagem.
* Boa legibilidade.
* Estrutura próxima ao Lean Canvas clássico.

---

## 17. Prompt Incremental para o Codex

Use este prompt no Codex:

```text
Ajuste o template lean-canvas conforme o PRD incremental.

Não reescreva o sistema inteiro.
Preserve o template PTT Enfermagem existente.
Modifique apenas o necessário para corrigir o Lean Canvas.

O Lean Canvas deve seguir a estrutura clássica com 9 blocos principais, todos com nomes em português:
1. Problema
2. Solução
3. Proposta de Valor Única
4. Vantagem Injusta
5. Segmentos de Clientes
6. Métricas-Chave
7. Canais
8. Estrutura de Custos
9. Fontes de Receita

Remova o bloco Evidências e Experimentos do Lean Canvas.

Alternativas Existentes deve ser uma subárea dentro de Problema.
Primeiros Adotantes deve ser uma subárea dentro de Segmentos de Clientes.

O layout deve usar CSS Grid com 10 colunas:
- Problema: colunas 1–2, linhas 2–3.
- Solução: colunas 3–4, linha 2.
- Métricas-Chave: colunas 3–4, linha 3.
- Proposta de Valor Única: colunas 5–6, linhas 2–3.
- Vantagem Injusta: colunas 7–8, linha 2.
- Canais: colunas 7–8, linha 3.
- Segmentos de Clientes: colunas 9–10, linhas 2–3.
- Estrutura de Custos: colunas 1–5, linha 4.
- Fontes de Receita: colunas 6–10, linha 4.

Os blocos inferiores devem ficar divididos na metade do bloco central:
Estrutura de Custos termina na metade da Proposta de Valor Única.
Fontes de Receita começa na metade da Proposta de Valor Única.

Atualize:
- src/templates.js
- src/icons.js
- styles/templates.css
- src/examples.js
- examples/lean-canvas.md
- renderer, se necessário

O visual deve se aproximar da imagem de referência:
- Cabeçalho azul.
- Títulos dos blocos em faixas coloridas.
- Blocos com fundo cinza claro.
- Campos internos em estilo nota adesiva.
- Layout A4 paisagem.
- Exportação PDF, HTML e Markdown preservadas.

Ao final, informe os arquivos modificados e como testar:
1. Carregar exemplo Lean Canvas.
2. Verificar se há exatamente 9 blocos.
3. Verificar se Alternativas Existentes está dentro de Problema.
4. Verificar se Primeiros Adotantes está dentro de Segmentos de Clientes.
5. Exportar PDF.
6. Exportar HTML.
7. Exportar Markdown.
```

---

## 18. Resultado Esperado

Após a implementação, o sistema deve exibir o Lean Canvas no formato:

```text
Problema | Solução | Proposta de Valor Única | Vantagem Injusta | Segmentos de Clientes
Problema | Métricas-Chave | Proposta de Valor Única | Canais | Segmentos de Clientes
Estrutura de Custos até a metade do centro | Fontes de Receita da metade do centro até a direita
```

Com todos os nomes exibidos em português e mantendo a estrutura visual clássica do Lean Canvas.
