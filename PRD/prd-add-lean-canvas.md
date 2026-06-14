# PRD Incremental — Adição do Template Lean Canvas ao Canvas Builder MD

## 1. Objetivo desta Incrementação

Adicionar ao sistema **Canvas Builder MD** um novo template visual chamado:

```yaml
template: lean-canvas
```

Esse template deve permitir que o usuário carregue um arquivo Markdown estruturado como Lean Canvas, visualize o conteúdo em um canvas gráfico editável, mantenha a mesma qualidade visual do template PTT Enfermagem e possa exportar o resultado em PDF, HTML estático e Markdown atualizado.

---

## 2. Contexto Atual do Sistema

Assume-se que o sistema atual já possui:

* Upload de arquivo Markdown.
* Leitura de YAML front matter.
* Parser de seções Markdown.
* Renderização de canvas visual.
* Edição inline com `contenteditable`.
* Exportação para PDF.
* Exportação para HTML.
* Exportação para Markdown.
* Uso de templates definidos em `src/templates.js`.
* Uso de ícones visuais com Lucide Icons.
* Estrutura básica de CSS para canvas em A4 landscape.

Esta incrementação deve preservar tudo que já funciona e apenas acrescentar o novo template **Lean Canvas**.

---

## 3. Escopo da Incrementação

### 3.1 Incluir no escopo

Adicionar:

1. Novo template `lean-canvas`.
2. Novo layout visual em CSS Grid.
3. Novo mapeamento de seções do Lean Canvas.
4. Novo conjunto de ícones Lucide.
5. Nova paleta visual para inovação/startup.
6. Novo exemplo Markdown `examples/lean-canvas.md`.
7. Botão ou opção para carregar exemplo de Lean Canvas.
8. Atualização do seletor de templates.
9. Ajustes no parser/renderizador, se necessário, para suportar a estrutura do Lean Canvas.
10. Critérios de aceitação específicos para o Lean Canvas.

### 3.2 Fora do escopo

Não implementar nesta etapa:

* Business Model Canvas.
* Editor drag and drop.
* Login.
* Banco de dados.
* Backend.
* Colaboração em tempo real.
* IA para preencher automaticamente o canvas.
* Pontuação automática.
* Validação de modelo de negócio.

---

## 4. Requisito Principal

O sistema deve reconhecer arquivos Markdown com:

```yaml
template: lean-canvas
```

e renderizá-los usando o novo template visual Lean Canvas.

Exemplo:

```markdown
---
template: lean-canvas
title: Lean Canvas
subtitle: Da hipótese de problema à validação do modelo de negócio
author: Flávio Seixas
version: 1.0
paper: A4
orientation: landscape
visual:
  icons: true
  iconLibrary: lucide
  palette: startup
---
```

---

## 5. Estrutura Conceitual do Lean Canvas

O Lean Canvas deve organizar o preenchimento segundo a lógica:

```text
Problema → Solução → Proposta de Valor → Clientes → Canais → Receita/Custos → Métricas → Evidências
```

O template deve conter os seguintes blocos:

1. Identificação.
2. Problema.
3. Solução.
4. Proposta de Valor Única.
5. Vantagem Injusta.
6. Segmentos de Clientes.
7. Canais.
8. Estrutura de Custos.
9. Fontes de Receita.
10. Métricas-Chave.
11. Evidências e Experimentos.

---

## 6. Layout Visual Esperado

O Lean Canvas deve usar layout em **A4 landscape**, com CSS Grid, seguindo uma estrutura semelhante ao Lean Canvas clássico.

### 6.1 Distribuição Espacial

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. Identificação                                                             │
├───────────────┬───────────────┬──────────────────┬───────────────┬──────────┤
│ 2. Problema   │ 3. Solução    │ 4. Proposta de   │ 5. Vantagem   │ 6. Seg.  │
│               │               │ Valor Única      │ Injusta       │ Clientes │
├───────────────┤               │                  ├───────────────┤          │
│10. Métricas   │               │                  │ 7. Canais     │          │
├───────────────┴───────────────┼──────────────────┴───────────────┴──────────┤
│ 8. Estrutura de Custos        │ 9. Fontes de Receita                         │
├───────────────────────────────┴──────────────────────────────────────────────┤
│ 11. Evidências e Experimentos                                                │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 6.2 Regras de posicionamento

* **Identificação** deve ocupar toda a largura superior.
* **Proposta de Valor Única** deve ficar no centro e ter destaque visual.
* **Problema** deve aparecer à esquerda.
* **Segmentos de Clientes** deve aparecer à direita.
* **Solução** deve ficar entre Problema e Proposta de Valor.
* **Vantagem Injusta** deve ficar entre Proposta de Valor e Segmentos de Clientes.
* **Canais** deve ficar abaixo de Vantagem Injusta.
* **Métricas-Chave** deve ficar abaixo de Problema.
* **Estrutura de Custos** e **Fontes de Receita** devem aparecer na parte inferior.
* **Evidências e Experimentos** deve ocupar o rodapé.

---

## 7. Mapeamento dos Blocos

### 7.1 Bloco 1 — Identificação

Função:

Registrar a ideia, produto, responsável, versão e estágio.

Campos esperados:

* Nome da Ideia ou Produto.
* Descrição Curta.
* Estágio.
* Responsável.
* Data.
* Versão.

Ícone:

```text
clipboard-list
```

Cor sugerida:

```text
#0f766e
```

---

### 7.2 Bloco 2 — Problema

Função:

Explicar a dor principal do usuário ou cliente.

Campos esperados:

* Problemas principais.
* Alternativas existentes.
* Consequências do problema.
* Urgência da dor.

Ícone:

```text
circle-alert
```

Cor sugerida:

```text
#dc2626
```

---

### 7.3 Bloco 3 — Solução

Função:

Explicar como o produto resolve o problema.

Campos esperados:

* Funcionalidades principais.
* Abordagem proposta.
* Produto mínimo viável.
* Como a solução reduz a dor.

Ícone:

```text
lightbulb
```

Cor sugerida:

```text
#2563eb
```

---

### 7.4 Bloco 4 — Proposta de Valor Única

Função:

Explicar a promessa central do produto.

Campos esperados:

* Promessa central.
* Frase de impacto.
* Benefício principal.
* Razão para adoção.
* Diferencial percebido.

Ícone:

```text
gem
```

Cor sugerida:

```text
#7c3aed
```

Observação:

Este bloco deve ter destaque visual, pois é o centro do Lean Canvas.

---

### 7.5 Bloco 5 — Vantagem Injusta

Função:

Explicar o que é difícil de copiar.

Campos esperados:

* Diferenciais difíceis de replicar.
* Ativos exclusivos.
* Conhecimento acumulado.
* Rede de parceiros.
* Dados, validação ou expertise própria.

Ícone:

```text
shield-check
```

Cor sugerida:

```text
#9333ea
```

---

### 7.6 Bloco 6 — Segmentos de Clientes

Função:

Explicar para quem a solução é criada.

Campos esperados:

* Usuários.
* Clientes.
* Instituições.
* Primeiros adotantes.
* Perfil do público prioritário.
* Quem paga.
* Quem usa.

Ícone:

```text
users-round
```

Cor sugerida:

```text
#ea580c
```

---

### 7.7 Bloco 7 — Canais

Função:

Explicar como a solução chega aos usuários/clientes.

Campos esperados:

* Canais de aquisição.
* Canais de relacionamento.
* Canais de entrega.
* Estratégias de implantação.
* Parcerias de acesso.

Ícone:

```text
route
```

Cor sugerida:

```text
#0891b2
```

---

### 7.8 Bloco 8 — Estrutura de Custos

Função:

Explicar os principais custos para desenvolver, operar e escalar a solução.

Campos esperados:

* Desenvolvimento.
* Equipe.
* Infraestrutura.
* Hospedagem.
* Suporte.
* Marketing.
* Capacitação.
* Validação.

Ícone:

```text
calculator
```

Cor sugerida:

```text
#475569
```

---

### 7.9 Bloco 9 — Fontes de Receita

Função:

Explicar como o produto, projeto ou solução se sustenta economicamente.

Campos esperados:

* Venda direta.
* Licenciamento.
* Assinatura.
* Prestação de serviço.
* Projeto institucional.
* Editais de fomento.
* Implantação.
* Capacitação.

Ícone:

```text
badge-dollar-sign
```

Cor sugerida:

```text
#16a34a
```

---

### 7.10 Bloco 10 — Métricas-Chave

Função:

Explicar como medir aprendizado, validação e tração.

Campos esperados:

* Indicadores de uso.
* Indicadores de resultado.
* Indicadores de adoção.
* Indicadores financeiros.
* Indicadores de impacto.
* Indicadores de aprendizado.

Ícone:

```text
chart-column
```

Cor sugerida:

```text
#0f766e
```

---

### 7.11 Bloco 11 — Evidências e Experimentos

Função:

Registrar hipóteses críticas, testes, evidências de validação e próximos passos.

Campos esperados:

* Hipóteses críticas.
* Experimentos planejados.
* Evidências coletadas.
* Próximos testes.
* Critérios de sucesso.
* Aprendizados.

Ícone:

```text
flask-conical
```

Cor sugerida:

```text
#0f172a
```

---

## 8. Alterações em `src/templates.js`

Adicionar o template `lean-canvas` ao objeto de templates existente.

```javascript
export const leanCanvasTemplate = {
  name: "Lean Canvas",
  className: "template-lean-canvas",
  title: "Lean Canvas",
  subtitle: "Da hipótese de problema à validação do modelo de negócio",
  sections: [
    {
      id: "identificacao",
      match: ["identificação", "identificacao"],
      area: "header",
      className: "header-block",
      icon: "clipboard-list"
    },
    {
      id: "problema",
      match: ["problema"],
      area: "problema",
      className: "block-problema",
      icon: "circle-alert"
    },
    {
      id: "solucao",
      match: ["solução", "solucao"],
      area: "solucao",
      className: "block-solucao",
      icon: "lightbulb"
    },
    {
      id: "proposta",
      match: ["proposta", "valor"],
      area: "proposta",
      className: "block-proposta",
      icon: "gem"
    },
    {
      id: "vantagem",
      match: ["vantagem"],
      area: "vantagem",
      className: "block-vantagem",
      icon: "shield-check"
    },
    {
      id: "segmentos",
      match: ["segmentos", "clientes"],
      area: "segmentos",
      className: "block-segmentos",
      icon: "users-round"
    },
    {
      id: "canais",
      match: ["canais"],
      area: "canais",
      className: "block-canais",
      icon: "route"
    },
    {
      id: "custos",
      match: ["custos"],
      area: "custos",
      className: "block-custos",
      icon: "calculator"
    },
    {
      id: "receitas",
      match: ["receita", "receitas"],
      area: "receitas",
      className: "block-receitas",
      icon: "badge-dollar-sign"
    },
    {
      id: "metricas",
      match: ["métricas", "metricas"],
      area: "metricas",
      className: "block-metricas",
      icon: "chart-column"
    },
    {
      id: "evidencias",
      match: ["evidências", "evidencias", "experimentos"],
      area: "footer",
      className: "footer-block",
      icon: "flask-conical"
    }
  ]
};
```

Se o arquivo `templates.js` já exporta um objeto chamado `templates`, adicionar:

```javascript
templates["lean-canvas"] = leanCanvasTemplate;
```

ou incluir diretamente:

```javascript
export const templates = {
  ...templatesExistentes,
  "lean-canvas": leanCanvasTemplate
};
```

---

## 9. Alterações em `src/icons.js`

Adicionar o mapeamento de ícones para `lean-canvas`.

```javascript
export const leanCanvasIcons = {
  page: "layout-template",
  identificacao: "clipboard-list",
  problema: "circle-alert",
  solucao: "lightbulb",
  proposta: "gem",
  vantagem: "shield-check",
  segmentos: "users-round",
  canais: "route",
  custos: "calculator",
  receitas: "badge-dollar-sign",
  metricas: "chart-column",
  evidencias: "flask-conical"
};
```

Se já existir `iconMap`, acrescentar:

```javascript
iconMap["lean-canvas"] = leanCanvasIcons;
```

---

## 10. Alterações em `styles/templates.css`

Adicionar o CSS Grid do Lean Canvas.

```css
.template-lean-canvas {
  display: grid;
  grid-template-columns: 1fr 1fr 1.25fr 1fr 1fr;
  grid-template-rows: auto 1fr 1fr auto auto;
  gap: 10px;
}

.template-lean-canvas .header-block {
  grid-column: 1 / -1;
  grid-row: 1;
  color: #0f766e;
}

.template-lean-canvas .block-problema {
  grid-column: 1;
  grid-row: 2;
  color: #dc2626;
}

.template-lean-canvas .block-solucao {
  grid-column: 2;
  grid-row: 2 / 4;
  color: #2563eb;
}

.template-lean-canvas .block-proposta {
  grid-column: 3;
  grid-row: 2 / 4;
  color: #7c3aed;
}

.template-lean-canvas .block-vantagem {
  grid-column: 4;
  grid-row: 2;
  color: #9333ea;
}

.template-lean-canvas .block-segmentos {
  grid-column: 5;
  grid-row: 2 / 4;
  color: #ea580c;
}

.template-lean-canvas .block-metricas {
  grid-column: 1;
  grid-row: 3;
  color: #0f766e;
}

.template-lean-canvas .block-canais {
  grid-column: 4;
  grid-row: 3;
  color: #0891b2;
}

.template-lean-canvas .block-custos {
  grid-column: 1 / 3;
  grid-row: 4;
  color: #475569;
}

.template-lean-canvas .block-receitas {
  grid-column: 3 / 6;
  grid-row: 4;
  color: #16a34a;
}

.template-lean-canvas .footer-block {
  grid-column: 1 / -1;
  grid-row: 5;
  color: #0f172a;
}
```

---

## 11. Ajustes Visuais Específicos

Para manter a qualidade gráfica:

1. O bloco **Proposta de Valor Única** deve ter maior destaque.
2. Usar ícones circulares no topo de cada bloco.
3. Usar cores diferentes por eixo.
4. Manter bordas arredondadas.
5. Manter sombra leve.
6. Manter tipografia hierárquica.
7. Evitar excesso de texto visível por bloco.
8. Permitir que o conteúdo role internamente ou seja reduzido conforme a densidade visual.
9. O PDF deve preservar a orientação paisagem.

Sugestão de CSS adicional:

```css
.template-lean-canvas .block-proposta {
  background: linear-gradient(180deg, #ffffff 0%, #f5f3ff 100%);
  border-width: 3px;
}

.template-lean-canvas .canvas-block {
  min-height: 120px;
}

.template-lean-canvas .field {
  font-size: 11px;
}
```

---

## 12. Alterações na Interface

### 12.1 Seletor de Templates

Adicionar ao seletor:

```html
<option value="lean-canvas">Lean Canvas</option>
```

### 12.2 Botão de Exemplo

Adicionar botão:

```html
<button id="loadLeanCanvasExample">
  Carregar Exemplo Lean Canvas
</button>
```

### 12.3 Comportamento

Ao clicar no botão, o sistema deve carregar o conteúdo de `examples/lean-canvas.md` ou o exemplo embutido em `src/examples.js`.

---

## 13. Alterações em `src/examples.js`

Adicionar uma constante com o exemplo de Lean Canvas:

```javascript
export const leanCanvasExample = `---
template: lean-canvas
title: Lean Canvas
subtitle: Da hipótese de problema à validação do modelo de negócio
author: Flávio Seixas
version: 1.0
paper: A4
orientation: landscape
visual:
  icons: true
  iconLibrary: lucide
  palette: startup
---

## 1. Identificação

### Nome da Ideia ou Produto
Aplicativo de apoio à triagem de enfermagem.

### Descrição Curta
Solução digital para apoiar profissionais de enfermagem na classificação inicial de risco.

### Estágio
- [ ] Ideação
- [x] Protótipo
- [ ] MVP
- [ ] Piloto
- [ ] Operação

## 2. Problema

### Problemas Principais
- Variação na classificação de risco entre profissionais.
- Tempo elevado de espera na triagem.
- Dificuldade de registrar justificativas clínicas de forma padronizada.

### Alternativas Existentes
Planilhas, formulários em papel, protocolos impressos ou sistemas hospitalares pouco adaptados à realidade local.

## 3. Solução

### Funcionalidades Principais
- Registro estruturado dos sinais e sintomas.
- Sugestão de classificação baseada em protocolo.
- Histórico de atendimentos.
- Exportação de relatórios.

### Produto Mínimo Viável
Protótipo web com cadastro de atendimento, registro de sinais/sintomas e sugestão inicial de classificação.

## 4. Proposta de Valor Única

### Promessa Central
Apoiar a equipe de enfermagem na triagem com mais padronização, rastreabilidade e segurança.

### Frase de Impacto
Triagem mais segura, rápida e padronizada para serviços de saúde.

## 5. Vantagem Injusta

### Diferenciais Difíceis de Copiar
- Integração com pesquisa acadêmica.
- Validação com profissionais de enfermagem.
- Adaptação ao contexto do SUS.
- Base em protocolos assistenciais.
- Experiência acumulada em informática em saúde.

## 6. Segmentos de Clientes

### Usuários
Profissionais de enfermagem que atuam em triagem e acolhimento.

### Clientes ou Instituições
Unidades básicas de saúde, UPAs, hospitais públicos e serviços vinculados ao SUS.

### Primeiros Adotantes
Serviços com alta demanda assistencial e interesse em qualificar a classificação de risco.

## 7. Canais

### Canais de Acesso
- Capacitação em serviços de saúde.
- Parcerias com programas de pós-graduação.
- Projetos de extensão.
- Apresentação para gestores do SUS.

## 8. Estrutura de Custos

### Custos Principais
- Desenvolvimento de software.
- Hospedagem.
- Suporte técnico.
- Capacitação.
- Validação clínica.
- Manutenção.

## 9. Fontes de Receita

### Modelo Econômico
- Projeto institucional.
- Licenciamento para instituições.
- Prestação de serviço de implantação.
- Capacitação profissional.
- Editais de fomento.

## 10. Métricas-Chave

### Indicadores
- Tempo médio de triagem.
- Percentual de classificações revisadas.
- Número de profissionais capacitados.
- Número de atendimentos registrados.
- Satisfação dos usuários.
- Aderência ao protocolo.

## 11. Evidências e Experimentos

### Hipóteses Críticas
- A equipe de enfermagem aceitará usar a solução durante a rotina.
- A solução reduzirá a variabilidade da classificação.
- O tempo de triagem não aumentará.

### Próximos Testes
- Teste com protótipo navegável.
- Oficina com profissionais.
- Piloto em unidade de saúde.
- Avaliação de usabilidade.
`;
```

---

## 14. Arquivo `examples/lean-canvas.md`

Criar também o arquivo físico:

```text
examples/lean-canvas.md
```

com o mesmo conteúdo do exemplo acima.

---

## 15. Ajustes no Parser

O parser atual deve continuar funcionando se já identifica:

* YAML front matter.
* Seções `##`.
* Campos `###`.
* Checkboxes.
* Listas.

Caso o parser dependa de nomes fixos de seções do PTT Enfermagem, refatorar para usar o mapeamento definido em `templates.js`.

Regra esperada:

```text
O parser extrai as seções do Markdown.
O renderer consulta o template ativo.
O renderer associa cada seção ao bloco correto usando os termos em match[].
```

Exemplo:

```javascript
function matchSectionToTemplate(sectionTitle, template) {
  const normalizedTitle = normalizeText(sectionTitle);

  return template.sections.find((templateSection) => {
    return templateSection.match.some((term) =>
      normalizedTitle.includes(normalizeText(term))
    );
  });
}
```

---

## 16. Ajustes no Renderer

O renderer deve:

1. Identificar o template ativo.
2. Usar `template.className` no container principal.
3. Renderizar cada seção com `className` do template.
4. Renderizar o ícone definido para a seção.
5. Aplicar o título e subtítulo do YAML.
6. Preservar edição inline.
7. Chamar `lucide.createIcons()` após renderizar.

Estrutura esperada de bloco:

```html
<section class="canvas-block block-problema" data-section-id="problema">
  <div class="block-icon">
    <i data-lucide="circle-alert"></i>
  </div>

  <h2>2. Problema</h2>
  <p class="block-subtitle">A dor</p>

  <div class="field" contenteditable="true">
    ...
  </div>
</section>
```

---

## 17. Exportações

As exportações existentes devem funcionar sem mudanças profundas.

### 17.1 PDF

Garantir que o `lean-canvas` seja exportado em:

```text
A4 landscape
```

### 17.2 HTML

Garantir que o HTML exportado inclua:

* Classe `template-lean-canvas`.
* CSS necessário.
* Ícones ou referência ao Lucide.
* Conteúdo atualizado.

### 17.3 Markdown

Garantir que o Markdown exportado preserve:

```yaml
template: lean-canvas
```

---

## 18. Critérios de Aceitação

### CA01 — Reconhecimento do template

Dado um Markdown com:

```yaml
template: lean-canvas
```

quando o usuário fizer upload, o sistema deve renderizar o Lean Canvas.

---

### CA02 — Exibição dos blocos obrigatórios

O Lean Canvas renderizado deve conter:

1. Identificação.
2. Problema.
3. Solução.
4. Proposta de Valor Única.
5. Vantagem Injusta.
6. Segmentos de Clientes.
7. Canais.
8. Estrutura de Custos.
9. Fontes de Receita.
10. Métricas-Chave.
11. Evidências e Experimentos.

---

### CA03 — Layout em grade

O layout deve respeitar a estrutura:

* Identificação no cabeçalho.
* Proposta de Valor Única no centro.
* Problema à esquerda.
* Segmentos de Clientes à direita.
* Custos e Receitas na linha inferior.
* Evidências e Experimentos no rodapé.

---

### CA04 — Ícones

Cada bloco deve exibir o ícone correto:

* Identificação: `clipboard-list`
* Problema: `circle-alert`
* Solução: `lightbulb`
* Proposta de Valor Única: `gem`
* Vantagem Injusta: `shield-check`
* Segmentos de Clientes: `users-round`
* Canais: `route`
* Estrutura de Custos: `calculator`
* Fontes de Receita: `badge-dollar-sign`
* Métricas-Chave: `chart-column`
* Evidências e Experimentos: `flask-conical`

---

### CA05 — Qualidade visual

O Lean Canvas deve manter o mesmo padrão visual do PTT Enfermagem:

* Cores por bloco.
* Ícones circulares.
* Bordas arredondadas.
* Sombra leve.
* Tipografia hierárquica.
* Boa legibilidade.
* Exportação fiel para PDF.

---

### CA06 — Edição inline

Todos os campos do Lean Canvas devem ser editáveis diretamente no canvas.

---

### CA07 — Exportação PDF

Ao clicar em **Exportar PDF**, o Lean Canvas deve ser exportado em A4 landscape.

---

### CA08 — Exportação HTML

Ao clicar em **Exportar HTML**, o sistema deve gerar um HTML estático com o Lean Canvas renderizado.

---

### CA09 — Exportação Markdown

Ao clicar em **Exportar Markdown**, o sistema deve gerar um Markdown atualizado, mantendo:

```yaml
template: lean-canvas
```

---

### CA10 — Exemplo carregável

O sistema deve ter uma forma de carregar um exemplo de Lean Canvas, por botão ou seletor.

---

## 19. Prompt Incremental para o Codex

Use este prompt no Codex:

```text
Leia o PRD incremental abaixo e implemente apenas a incrementação necessária para adicionar o template Lean Canvas ao sistema Canvas Builder MD já existente.

Não reescreva o sistema inteiro. Preserve o funcionamento atual do template PTT Enfermagem.

Objetivo:
Adicionar suporte ao template `lean-canvas`, com layout visual profissional em A4 landscape, usando CSS Grid, ícones Lucide, edição inline e exportações já existentes.

Tarefas:
1. Atualizar `src/templates.js` para incluir o template `lean-canvas`.
2. Atualizar `src/icons.js` para incluir os ícones do Lean Canvas.
3. Atualizar `styles/templates.css` com o CSS Grid do Lean Canvas.
4. Atualizar a interface para incluir o template Lean Canvas no seletor.
5. Adicionar botão ou opção para carregar exemplo de Lean Canvas.
6. Atualizar `src/examples.js` com `leanCanvasExample`.
7. Criar o arquivo `examples/lean-canvas.md`.
8. Verificar se o parser atual associa seções por template usando `match[]`.
9. Ajustar o renderer para aplicar `template.className`, `className` de cada bloco e ícones corretos.
10. Garantir que PDF, HTML e Markdown funcionem para `lean-canvas`.

O Lean Canvas deve ter os blocos:
- Identificação
- Problema
- Solução
- Proposta de Valor Única
- Vantagem Injusta
- Segmentos de Clientes
- Canais
- Estrutura de Custos
- Fontes de Receita
- Métricas-Chave
- Evidências e Experimentos

Layout:
- Identificação no topo ocupando toda a largura.
- Problema à esquerda.
- Solução ao lado de Problema.
- Proposta de Valor Única no centro, com destaque.
- Vantagem Injusta à direita da Proposta de Valor.
- Segmentos de Clientes na extrema direita.
- Métricas-Chave abaixo de Problema.
- Canais abaixo de Vantagem Injusta.
- Estrutura de Custos na parte inferior esquerda.
- Fontes de Receita na parte inferior direita.
- Evidências e Experimentos no rodapé.

Ícones Lucide:
- Identificação: clipboard-list
- Problema: circle-alert
- Solução: lightbulb
- Proposta de Valor Única: gem
- Vantagem Injusta: shield-check
- Segmentos de Clientes: users-round
- Canais: route
- Estrutura de Custos: calculator
- Fontes de Receita: badge-dollar-sign
- Métricas-Chave: chart-column
- Evidências e Experimentos: flask-conical

Preserve:
- Upload Markdown.
- Edição inline.
- Exportação PDF.
- Exportação HTML.
- Exportação Markdown.
- Template PTT Enfermagem existente.

Ao final, informe os arquivos modificados e como testar:
1. Carregar exemplo Lean Canvas.
2. Fazer upload de examples/lean-canvas.md.
3. Editar campos.
4. Exportar PDF.
5. Exportar HTML.
6. Exportar Markdown.
```

---

## 20. Plano de Implementação em Etapas

### Etapa 1 — Template e ícones

Modificar:

* `src/templates.js`
* `src/icons.js`

Resultado esperado:

O sistema reconhece `lean-canvas` como template válido.

---

### Etapa 2 — CSS do layout

Modificar:

* `styles/templates.css`

Resultado esperado:

O Lean Canvas aparece com grid próprio.

---

### Etapa 3 — Exemplo

Modificar/criar:

* `src/examples.js`
* `examples/lean-canvas.md`

Resultado esperado:

Usuário consegue carregar exemplo de Lean Canvas.

---

### Etapa 4 — Interface

Modificar:

* `index.html`
* `src/main.js`

Resultado esperado:

Usuário consegue selecionar Lean Canvas e carregar exemplo.

---

### Etapa 5 — Renderer

Modificar, se necessário:

* `src/renderer.js`

Resultado esperado:

Cada bloco recebe classe, ícone e posição corretos.

---

### Etapa 6 — Exportação

Validar:

* `src/exporter.js`
* `src/markdown.js`

Resultado esperado:

PDF, HTML e Markdown funcionam para o Lean Canvas.

---

## 21. Testes Manuais

### Teste 1 — Carregar exemplo

1. Abrir `index.html`.
2. Clicar em **Carregar Exemplo Lean Canvas**.
3. Verificar se o Lean Canvas é renderizado.

Resultado esperado:

Canvas em A4 landscape com todos os blocos e ícones.

---

### Teste 2 — Upload Markdown

1. Fazer upload de `examples/lean-canvas.md`.
2. Verificar se o sistema reconhece `template: lean-canvas`.

Resultado esperado:

Template correto renderizado automaticamente.

---

### Teste 3 — Edição inline

1. Editar o campo “Promessa Central”.
2. Clicar fora do campo.
3. Exportar Markdown.

Resultado esperado:

O Markdown exportado deve conter o texto alterado.

---

### Teste 4 — Exportar PDF

1. Renderizar Lean Canvas.
2. Clicar em **Exportar PDF**.

Resultado esperado:

PDF em A4 landscape com layout preservado.

---

### Teste 5 — Exportar HTML

1. Renderizar Lean Canvas.
2. Clicar em **Exportar HTML**.
3. Abrir o arquivo gerado no navegador.

Resultado esperado:

HTML estático exibe o Lean Canvas corretamente.

---

## 22. Resultado Esperado da Incrementação

Ao final, o sistema Canvas Builder MD deverá suportar dois templates:

```text
ptt-enfermagem
lean-canvas
```

O novo template Lean Canvas deverá ter a mesma qualidade gráfica do template PTT Enfermagem, mantendo:

* Estrutura visual profissional.
* Ícones coerentes.
* Blocos coloridos.
* Edição direta.
* Exportação em PDF, HTML e Markdown.
* Separação entre conteúdo Markdown e template visual.
