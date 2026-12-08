# Histórico do protótipo

## v0.014 — 2026-12-07
- Impressão em A4 com margens, largura de folha e cor de fundo preservada.
- Capa passou a ocupar a primeira página sozinha, como no modelo original.
- Cláusulas, itens de escopo, assinaturas e citações não quebram no meio.
- Títulos ficam junto do primeiro parágrafo da seção.

## v0.013 — 2026-12-07
- Propostas com busca por empresa, contato, modelo e referência.
- Filtro por status (cartões clicáveis com contagem) e por modelo.
- Ordenação por data, valor e empresa, com contagem de resultados e limpar filtros.
- Estado vazio com ação de limpar filtros.

## v0.012 — 2026-12-07
- Auditoria de máscaras em `docs/05-auditoria-mascaras.md`.
- Dinheiro com prefixo R$ fixo no campo.
- Telefone, CPF/CNPJ, data e hora com máscara progressiva e validação.
- Validação de e-mail no cadastro de lead e de equipe.
- Percentual com sufixo no parâmetro comercial.

## v0.011 — 2026-12-07
- Página de leads com busca, filtros por etapa, temperatura e funil, cadastro, edição e exclusão.
- Menu lateral com ícones e botão de recolher no topo; recolhido mostra apenas os ícones,
  com monograma e dica de nome.
- O estado do menu fica guardado no navegador.

## v0.010 — 2026-12-07
- Funil passou a usar linhas nas divisões entre etapas, de cima a baixo, em vez de linha-guia
  no centro de cada faixa.

## v0.009 — 2026-12-07
- Identificação do funil passou para fora da faixa: nome de etapa alinhado no topo, valor na
  linha de baixo e linha-guia fina ligando o rótulo ao segmento correspondente.

## v0.008 — 2026-12-07
- Funil do painel redesenhado com curvas contínuas, em que a altura de cada etapa
  influencia as vizinhas.
- Identificação passou para dentro do próprio segmento: nome no topo, quantidade no centro
  e valor na base. A lista de apoio abaixo do gráfico foi removida.

## v0.007 — 2026-12-07
- Auditoria de campos, máscaras e cálculos em `docs/04-auditoria-campos.md`.
- Dinheiro passou a ser armazenado em centavos e formatado por regra única.
- Valor da oportunidade deixou de ser anual disfarçado de mensal: agora é `valorMensal`.
- Campo monetário único com centavos em parâmetros e cadastro de lead.
- Percentual, prazo, data, telefone, site e documento com formatadores próprios.
- Painel e indicadores passaram a falar em pipeline mensal e receita mensal.

## v0.006 — 2026-12-07
- Parâmetros comerciais com edição, criação, duplicação e ativação/desativação.
- Cada parâmetro agora pertence a um modelo de proposta, com campos que mudam conforme a
  forma de cobrança (mensalidade, honorários, cota, comissão).
- Filtro por modelo e contagem de parâmetros por frente.
- Proposta passou a buscar o parâmetro pelo modelo e a calcular a composição a partir do
  valor negociado.

## v0.005 — 2026-12-07
- Cadastro de modelos de proposta com seis tipos: representação, consultoria, branded residences,
  captação, JC Business Club e JC Fórum.
- Documento passou a ser gerado por modelo: seções, escopo, cobrança e cláusulas próprias.
- Proposta deixa de ser uma página fixa e passa a ser um renderizador de modelo com tokens.
- Lista de propostas ganhou coluna de modelo e valor genérico.

## v0.004 — 2026-12-07
- Proposta comercial reescrita para cobrir todas as seções do modelo original: introdução,
  quem somos, objetivo com endereço da contratante, escopo, posicionamento e entregas,
  investimento com composição e dados bancários, condições e limites, prazo e aceite.
- Incluídos os textos que faltavam: manifesto de abertura, composição do JC Business Club,
  comissão sobre valores efetivamente recebidos, autonomia, limites do escopo, despesas
  externas, natureza da atuação, aviso prévio e CPF na assinatura.
- Proposta passou a mostrar referência (PCAxxx), assinaturas em bloco e rodapé da marca.

## v0.003 — 2026-12-07
- Toda linha da tabela de propostas abre a proposta (e o mesmo na tabela de oportunidades).
- Removidos do front textos de desenvolvimento, decisões pendentes e avisos de demonstração.
- Página de parâmetros comerciais substituiu "regras que faltam definir" por "onde cada valor aparece".
- Página de transcrição reescrita como funcionalidade em breve, sem notas de implementação.
- Botão "Imprimir / PDF" passou a funcionar pelo navegador.
- Títulos e textos de confirmação deixaram de mencionar "sistema final".

## v0.002 — 2026-12-07
- Design system claro, sem serifa (Inter), com contraste documentado.
- Usuária logada corrigida para Jenne; JC Capital tratada como empresa.
- Funil de atendimento horizontal no painel, altura por quantidade de leads.
- Cadastro de lead (`/leads/novo`).
- Cadastro de equipe, parceiros e origens (`/equipe`).
- Contadores do funil alinhados em coluna central.

## v0.001 — 2026-12-07
- Primeiro front navegável com dados de demonstração.
- Painel, oportunidades, ficha, atendimentos, propostas e prévia do documento.
- Indicadores e área reservada de transcrição.
- Importação da planilha legada e documentação de arquitetura e mapeamento.
