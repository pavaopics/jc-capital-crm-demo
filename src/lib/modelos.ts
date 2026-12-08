// Modelos de proposta. Cada modelo define as seções, o texto e a forma de cobrança.
// Tokens entre chaves duplas são preenchidos com os dados da proposta no momento da geração.

export type Item = { rotulo: string; texto: string };

export type Bloco =
  | { tipo: "texto"; titulo: string; paragrafos: string[] }
  | { tipo: "citacao"; texto: string }
  | { tipo: "lista"; titulo: string; itens: Item[] }
  | { tipo: "clausulas"; titulo: string; itens: Item[] }
  | {
      tipo: "investimento";
      titulo: string;
      destaque: string;
      itens: Item[];
      pagamento: string;
      nota?: string;
    }
  | { tipo: "prazo"; titulo: string; paragrafos: string[] }
  | { tipo: "aceite"; titulo: string; paragrafos: string[] };

export type Modelo = {
  id: string;
  nome: string;
  linha: string;
  resumo: string;
  ideal: string;
  cobranca: string;
  secoes: Bloco[];
};

const CLAUSULAS_PADRAO: Item[] = [
  {
    rotulo: "Autonomia e responsabilidades",
    texto:
      "A JC Capital atuará com autonomia técnica, comercial e organizacional. A contratante deverá fornecer informações e materiais necessários, participar das reuniões articuladas, dar retorno sobre oportunidades e conduzir etapas técnicas, propostas, orçamentos, aprovações, negociações finais, formalizações e entrega dos negócios.",
  },
  {
    rotulo: "Limites do escopo",
    texto:
      "Não estão incluídos, salvo contratação específica, elaboração de projetos ou propostas técnicas, orçamentos, gestão operacional ou de contratos, execução de serviços, atividades administrativas internas, viagens ou outras demandas não previstas expressamente.",
  },
  {
    rotulo: "Despesas externas",
    texto:
      "Despesas extraordinárias, como viagens, hospedagens, eventos, deslocamentos especiais e outros custos externos, serão previamente alinhadas e aprovadas pela contratante, e reembolsadas ou custeadas conforme combinado.",
  },
  {
    rotulo: "Natureza da atuação",
    texto:
      "A parceria contempla atuação diligente no desenvolvimento comercial e construção de oportunidades, não constituindo garantia de fechamento, faturamento ou resultados financeiros.",
  },
];

const NATUREZA_SERVICO = [
  {
    rotulo: "Natureza da atuação",
    texto:
      "A atuação da JC Capital é consultiva e independente, não constituindo garantia de resultado, fechamento, faturamento ou captação.",
  },
];

const ACEITE_TEXTO =
  "O aceite desta proposta, mediante assinatura das partes, formaliza a contratação dos serviços nela descritos e representa concordância com o escopo, condições comerciais, prazo, forma de pagamento e demais termos apresentados. Esta proposta assinada constitui instrumento de contratação, podendo ser complementada por contrato específico.";

export const MODELOS: Modelo[] = [
  {
    id: "representacao",
    nome: "Representação comercial",
    linha: "Desenvolvimento comercial · Representação estratégica de negócios",
    resumo:
      "Abertura de mercado e articulação de oportunidades em nome da contratante, com mensalidade e comissão de sucesso.",
    ideal: "Construtoras, incorporadoras, operadores e empresas que querem presença comercial sem montar estrutura própria.",
    cobranca: "Mensalidade + comissão de sucesso",
    secoes: [
      {
        tipo: "texto",
        titulo: "Apresentação",
        paragrafos: [
          "Em um mercado cada vez mais competitivo, crescer exige mais do que um bom produto, serviço ou projeto. Exige estratégia, acesso, relacionamento qualificado e capacidade de transformar oportunidades em negócios.",
          "A JC Capital atua como parceira estratégica no desenvolvimento comercial de empresas, conectando negócios a pessoas, empresas, parceiros e oportunidades que podem impulsionar seu crescimento.",
          "Por meio de inteligência de mercado, prospecção estratégica, articulação de relacionamentos e desenvolvimento de oportunidades, trabalhamos para ampliar a presença comercial, aproximar potenciais clientes e parceiros, abrir novos mercados e construir caminhos para novas negociações.",
          "Nossa atuação vai além da conexão: envolve compreender os objetivos de cada empresa, identificar oportunidades aderentes, promover aproximações estratégicas e acompanhar o desenvolvimento das relações comerciais, contribuindo para que boas conexões avancem e se transformem em oportunidades reais de negócio.",
        ],
      },
      {
        tipo: "citacao",
        texto:
          "Mais do que ampliar contatos, buscamos gerar conexões com propósito, negócios com potencial e relacionamentos que produzam valor no longo prazo. Acreditamos que grandes negócios começam com as conexões certas, mas se concretizam por meio de estratégia, confiança, consistência e acompanhamento.",
      },
      {
        tipo: "texto",
        titulo: "Quem somos",
        paragrafos: [
          "A JC Capital é uma empresa especializada em estruturação e desenvolvimento de negócios, atuando na identificação de oportunidades, na inteligência estratégica e na articulação de relacionamentos que contribuam para a geração de novos negócios.",
          "Por meio de sua expertise técnica e de relacionamento, a JC Capital conecta empresários, investidores, empresas e parceiros estratégicos, contribuindo para a identificação, avaliação e desenvolvimento de oportunidades em diferentes mercados.",
          "Esta proposta apresenta uma atuação consultiva direcionada aos interesses e objetivos de investimento do cliente, aproximando a contratante de oportunidades alinhadas aos seus objetivos de crescimento e posicionamento. Mais do que prospectar, nosso propósito é construir caminhos comerciais, ativar relacionamentos estratégicos e contribuir para o desenvolvimento de novas frentes de negócio.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Objetivo",
        paragrafos: [
          "A JC Capital propõe desenvolver uma atuação de representação comercial estratégica para a {{contratante}}{{sede}}{{cnpj}}.",
          "Com foco na identificação, prospecção e desenvolvimento de oportunidades comerciais, ampliação de mercado e aproximação com potenciais clientes e parceiros estratégicos.",
          "A iniciativa busca fortalecer a presença comercial da contratante, conectando sua expertise e soluções às demandas e oportunidades identificadas no mercado, por meio da inteligência comercial, articulação de relacionamentos e desenvolvimento de novos negócios.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Escopo",
        itens: [
          {
            rotulo: "Inteligência e mapeamento comercial",
            texto:
              "Identificação de mercados, empresas, potenciais clientes, parceiros e interlocutores estratégicos alinhados aos objetivos da contratante.",
          },
          {
            rotulo: "Prospecção e abertura de mercado",
            texto:
              "Desenvolvimento de abordagens e articulação de conexões qualificadas com potenciais clientes, parceiros e tomadores de decisão.",
          },
          {
            rotulo: "Conexões e reuniões estratégicas",
            texto:
              "Articulação de até {{reunioes}} reuniões estratégicas mensais com interlocutores previamente alinhados ao perfil de interesse da contratante, conforme disponibilidade e confirmação dos terceiros envolvidos. Cancelamentos ou indisponibilidades de terceiros não caracterizam falha da contratada; as partes poderão alinhar reagendamento ou substituição, conforme viabilidade.",
          },
          {
            rotulo: "Desenvolvimento de oportunidades",
            texto:
              "Acompanhamento das oportunidades originadas ou desenvolvidas pela JC Capital, com apoio estratégico aos tratativos comerciais e identificação de próximos passos.",
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "Posicionamento e entregas",
        paragrafos: [
          "Aproximação institucional da contratante junto aos tomadores de decisão das empresas e relacionamentos estratégicos, ampliando sua presença e potencial de geração de negócios.",
          "A atuação será acompanhada por registros comerciais e alinhamentos periódicos, contemplando contatos prospectados, reuniões articuladas e realizadas, oportunidades identificadas e em desenvolvimento, pipeline comercial e respectivos estágios, próximos passos e prioridades.",
          "O acompanhamento permitirá visibilidade sobre a evolução das atividades e oportunidades, sem constituir promessa ou garantia de fechamento, faturamento ou resultado financeiro.",
        ],
      },
      {
        tipo: "investimento",
        titulo: "Investimento",
        destaque: "{{valor}} por mês",
        itens: [
          { rotulo: "Consultoria estratégica", texto: "{{consultoria}} mensais." },
          { rotulo: "JC Business Club", texto: "{{clube}} mensais, contemplando um integrante indicado pelo cliente." },
          { rotulo: "Mensalidade", texto: "{{valor}}, em parcelas mensais e sucessivas." },
          { rotulo: "Pagamento", texto: "{{pagamento}}" },
          { rotulo: "Dados bancários", texto: "{{banco}}" },
          {
            rotulo: "Comissão de sucesso",
            texto:
              "A comissão de {{comissao}}% será aplicável aos negócios decorrentes de oportunidades identificadas, prospectadas, articuladas ou desenvolvidas pela JC Capital. A apuração e o pagamento ocorrerão sobre os valores efetivamente recebidos pela contratante, salvo condição específica acordada por escrito. O direito à comissão será preservado para oportunidades originadas ou substancialmente desenvolvidas durante a vigência e concretizadas posteriormente, e detalhado no contrato que será anexo a esta proposta.",
          },
        ],
        pagamento: "",
      },
      {
        tipo: "clausulas",
        titulo: "Condições e limites de atuação",
        itens: CLAUSULAS_PADRAO,
      },
      {
        tipo: "prazo",
        titulo: "Prazo, prorrogação e encerramento",
        paragrafos: [
          "A contratação terá prazo inicial mínimo de {{prazo}} meses, com início na data de assinatura. Após esse período, será automaticamente prorrogada por prazo indeterminado, caso não haja manifestação contrária de qualquer das partes.",
          "Após o prazo mínimo, o encerramento deverá ser comunicado formalmente por escrito, com antecedência mínima de 30 dias. Durante o aviso prévio, os serviços e pagamentos permanecerão vigentes. O encerramento não prejudicará valores vencidos, despesas aprovadas ou comissões devidas, nos termos aplicáveis.",
        ],
      },
      { tipo: "aceite", titulo: "Aceite e formalização", paragrafos: [ACEITE_TEXTO] },
    ],
  },

  {
    id: "consultoria",
    nome: "Consultoria e desenvolvimento comercial",
    linha: "Consultoria · Estruturação comercial",
    resumo:
      "Diagnóstico, posicionamento e plano comercial, com acompanhamento por prazo determinado. Remuneração fixa.",
    ideal: "Empresas que já têm operação e precisam organizar a frente comercial antes de escalar.",
    cobranca: "Mensalidade fixa, sem comissão",
    secoes: [
      {
        tipo: "texto",
        titulo: "Apresentação",
        paragrafos: [
          "Em um mercado cada vez mais competitivo, crescer exige mais do que um bom produto, serviço ou projeto. Exige estratégia, acesso, relacionamento qualificado e capacidade de transformar oportunidades em negócios.",
          "A JC Capital atua como parceira estratégica no desenvolvimento comercial de empresas, conectando negócios a pessoas, empresas, parceiros e oportunidades que podem impulsionar seu crescimento.",
          "Por meio de inteligência de mercado, prospecção estratégica, articulação de relacionamentos e desenvolvimento de oportunidades, trabalhamos para ampliar a presença comercial, aproximar potenciais clientes e parceiros, abrir novos mercados e construir caminhos para novas negociações.",
          "Nossa atuação vai além da conexão: envolve compreender os objetivos de cada empresa, identificar oportunidades aderentes, promover aproximações estratégicas e acompanhar o desenvolvimento das relações comerciais, contribuindo para que boas conexões avancem e se transformem em oportunidades reais de negócio.",
        ],
      },
      {
        tipo: "citacao",
        texto:
          "Mais do que ampliar contatos, buscamos gerar conexões com propósito, negócios com potencial e relacionamentos que produzam valor no longo prazo. Acreditamos que grandes negócios começam com as conexões certas, mas se concretizam por meio de estratégia, confiança, consistência e acompanhamento.",
      },
      {
        tipo: "texto",
        titulo: "Quem somos",
        paragrafos: [
          "A JC Capital é uma empresa especializada em estruturação e desenvolvimento de negócios, atuando na identificação de oportunidades, na inteligência estratégica e na articulação de relacionamentos que contribuam para a geração de novos negócios.",
          "Além da representação comercial, a JC Capital atua na organização da frente comercial de empresas: posicionamento, tese de abordagem, priorização de mercados e desenho do processo de prospecção.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Objetivo",
        paragrafos: [
          "A JC Capital propõe uma consultoria de desenvolvimento comercial para a {{contratante}}{{sede}}. O trabalho parte do diagnóstico da operação atual e termina com um plano comercial executável, com prioridades, responsáveis e metas de curto prazo.",
          "A proposta não inclui execução de prospecção em nome da contratante. O foco é estruturar o caminho para que a própria equipe execute com consistência.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Escopo",
        itens: [
          {
            rotulo: "Diagnóstico comercial",
            texto:
              "Análise de portfólio, clientes atuais, canais de aquisição, ciclo de venda e gargalos da operação.",
          },
          {
            rotulo: "Posicionamento e tese",
            texto:
              "Definição da proposta de valor, dos segmentos prioritários e da narrativa de abordagem.",
          },
          {
            rotulo: "Plano comercial",
            texto:
              "Priorização de mercados e contas, desenho do processo de prospecção e critérios de qualificação.",
          },
          {
            rotulo: "Acompanhamento",
            texto:
              "Até {{reunioes}} encontros mensais de acompanhamento com a liderança comercial para revisão do plano.",
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "Entregas",
        paragrafos: [
          "Relatório de diagnóstico com leitura de mercado, concorrência e oportunidades não exploradas.",
          "Documento de posicionamento e tese comercial, pronto para uso em apresentações e abordagens.",
          "Plano comercial com prioridades, calendário e indicadores de acompanhamento.",
          "Encontros mensais de revisão, com registro de decisões e próximos passos.",
        ],
      },
      {
        tipo: "investimento",
        titulo: "Investimento",
        destaque: "{{valor}} por mês",
        itens: [
          { rotulo: "Mensalidade", texto: "{{valor}} mensais, em parcelas sucessivas." },
          { rotulo: "Comissão de sucesso", texto: "Não se aplica a este modelo." },
          { rotulo: "Pagamento", texto: "{{pagamento}}" },
          { rotulo: "Dados bancários", texto: "{{banco}}" },
        ],
        pagamento: "",
      },
      {
        tipo: "clausulas",
        titulo: "Condições e limites de atuação",
        itens: [
          {
            rotulo: "Autonomia e responsabilidades",
            texto:
              "A JC Capital atuará com autonomia técnica e metodológica. A contratante deverá fornecer dados, materiais e acesso à liderança necessários para o diagnóstico e o acompanhamento.",
          },
          {
            rotulo: "Limites do escopo",
            texto:
              "Não estão incluídos execução de prospecção, elaboração de materiais gráficos, implementação de CRM, contratação de equipe ou qualquer entrega não descrita nesta proposta.",
          },
          ...NATUREZA_SERVICO,
        ],
      },
      {
        tipo: "prazo",
        titulo: "Prazo e encerramento",
        paragrafos: [
          "A consultoria terá duração de {{prazo}} meses, contados da assinatura, prorrogáveis mediante acordo entre as partes.",
          "O encerramento antecipado deverá ser comunicado por escrito com 30 dias de antecedência. As entregas realizadas até a data permanecem devidas.",
        ],
      },
      { tipo: "aceite", titulo: "Aceite e formalização", paragrafos: [ACEITE_TEXTO] },
    ],
  },

  {
    id: "branded",
    nome: "Branded residences",
    linha: "Branded residences · Representação BPA no Brasil",
    resumo:
      "Licenciamento de marca de luxo para o empreendimento, com curadoria de parceiros e estruturação da operação.",
    ideal: "Incorporadores com terreno ou projeto de alto padrão que querem associar uma marca internacional.",
    cobranca: "Fee por etapa + êxito no licenciamento",
    secoes: [
      {
        tipo: "texto",
        titulo: "A prática",
        paragrafos: [
          "Por meio de sua relação com a Branded Property Advisory (BPA), a JC Capital traz ao Brasil o acesso ao universo do licenciamento de marcas de luxo e aos conceitos de branded real estate.",
          "A marca deixou de ser um acessório do projeto. Ela define posicionamento, precificação, experiência de hospitalidade e o próprio desenho do produto imobiliário.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Objetivo",
        paragrafos: [
          "A JC Capital propõe estruturar a aproximação entre a {{contratante}}{{sede}} e marcas internacionais compatíveis com o posicionamento do empreendimento, conduzindo a conversa desde a seleção até a formalização do licenciamento.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Escopo",
        itens: [
          {
            rotulo: "Curadoria de marca",
            texto:
              "Mapeamento de marcas compatíveis com o ativo, o mercado e o ticket pretendido, com análise de aderência e histórico de licenciamento.",
          },
          {
            rotulo: "Estruturação da proposta",
            texto:
              "Preparação do material de apresentação do projeto e da tese de valor para a marca.",
          },
          {
            rotulo: "Articulação e negociação",
            texto:
              "Condução das conversas com as áreas de desenvolvimento de marca, apoio na negociação de termos e no desenho da parceria.",
          },
          {
            rotulo: "Operação e hospitalidade",
            texto:
              "Apoio na escolha do operador e no alinhamento dos padrões de serviço exigidos pela marca.",
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "Etapas e entregas",
        paragrafos: [
          "Etapa 1, diagnóstico e curadoria: relatório de marcas avaliadas com justificativa de aderência.",
          "Etapa 2, aproximação: apresentação do projeto às marcas selecionadas e agenda de reuniões.",
          "Etapa 3, negociação: apoio na carta de intenções, nos termos econômicos e no cronograma de licenciamento.",
        ],
      },
      {
        tipo: "investimento",
        titulo: "Investimento",
        destaque: "Honorários de {{valor}}, divididos por etapa",
        itens: [
          { rotulo: "Etapa 1 · Curadoria", texto: "30% do valor total, na assinatura." },
          { rotulo: "Etapa 2 · Aproximação", texto: "30% no início das conversas com as marcas." },
          { rotulo: "Etapa 3 · Negociação", texto: "40% na assinatura da carta de intenções." },
          { rotulo: "Êxito no licenciamento", texto: "{{comissao}}% sobre o valor do contrato de licença, quando houver." },
          { rotulo: "Dados bancários", texto: "{{banco}}" },
        ],
        pagamento: "",
        nota: "Os honorários podem ser ajustados conforme o porte do empreendimento.",
      },
      {
        tipo: "clausulas",
        titulo: "Condições",
        itens: [
          {
            rotulo: "Confidencialidade",
            texto:
              "Informações de marca, materiais recebidos e termos em negociação são confidenciais e não podem ser divulgados sem autorização escrita.",
          },
          {
            rotulo: "Uso de marca",
            texto:
              "Nenhum uso de marca, nome ou material das licenciadoras é permitido antes da formalização do instrumento correspondente.",
          },
          {
            rotulo: "Exclusividade territorial",
            texto: "A atuação é exclusiva para o empreendimento descrito nesta proposta, no território indicado.",
          },
          ...NATUREZA_SERVICO,
        ],
      },
      {
        tipo: "prazo",
        titulo: "Prazo",
        paragrafos: [
          "O trabalho tem duração estimada de {{prazo}} meses, podendo variar conforme o ritmo das licenciadoras.",
          "Encerramento por qualquer das partes mediante aviso escrito de 30 dias. Etapas concluídas permanecem devidas.",
        ],
      },
      { tipo: "aceite", titulo: "Aceite e formalização", paragrafos: [ACEITE_TEXTO] },
    ],
  },

  {
    id: "captacao",
    nome: "Estruturação e captação",
    linha: "Estruturação · Captação de recursos e investidores",
    resumo:
      "Preparação do ativo, material de investimento e condução do processo junto a fundos e investidores.",
    ideal: "Empresas e incorporadores que precisam captar recursos e não têm acesso direto a fundos.",
    cobranca: "Comissão de êxito sobre o valor captado",
    secoes: [
      {
        tipo: "texto",
        titulo: "Apresentação",
        paragrafos: [
          "Em um mercado cada vez mais competitivo, crescer exige mais do que um bom produto, serviço ou projeto. Exige estratégia, acesso, relacionamento qualificado e capacidade de transformar oportunidades em negócios.",
          "A JC Capital atua como parceira estratégica no desenvolvimento comercial de empresas, conectando negócios a pessoas, empresas, parceiros e oportunidades que podem impulsionar seu crescimento.",
          "Por meio de inteligência de mercado, prospecção estratégica, articulação de relacionamentos e desenvolvimento de oportunidades, trabalhamos para ampliar a presença comercial, aproximar potenciais clientes e parceiros, abrir novos mercados e construir caminhos para novas negociações.",
          "Nossa atuação vai além da conexão: envolve compreender os objetivos de cada empresa, identificar oportunidades aderentes, promover aproximações estratégicas e acompanhar o desenvolvimento das relações comerciais, contribuindo para que boas conexões avancem e se transformem em oportunidades reais de negócio.",
        ],
      },
      {
        tipo: "citacao",
        texto:
          "Mais do que ampliar contatos, buscamos gerar conexões com propósito, negócios com potencial e relacionamentos que produzam valor no longo prazo. Acreditamos que grandes negócios começam com as conexões certas, mas se concretizam por meio de estratégia, confiança, consistência e acompanhamento.",
      },
      {
        tipo: "texto",
        titulo: "Quem somos",
        paragrafos: [
          "A JC Capital atua na estruturação e no desenvolvimento de negócios, conectando empresas, investidores e instituições financeiras.",
          "A operação com fundos e bancos internacionais permite condições de prazo, carência e custo que dificilmente são acessadas diretamente por empresas de médio porte.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Objetivo",
        paragrafos: [
          "Estruturar a captação pretendida pela {{contratante}}{{sede}}, preparando o material de investimento e conduzindo a apresentação a fundos, family offices e instituições financeiras compatíveis com o perfil do ativo.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Escopo",
        itens: [
          {
            rotulo: "Estruturação do ativo",
            texto:
              "Organização das informações financeiras, jurídicas e operacionais necessárias para a análise de investidores.",
          },
          {
            rotulo: "Material de captação",
            texto:
              "Preparação de apresentação institucional, memorando e projeções para o processo.",
          },
          {
            rotulo: "Mapeamento de investidores",
            texto:
              "Seleção de fundos, family offices e instituições alinhados ao ticket e ao setor.",
          },
          {
            rotulo: "Roadshow e negociação",
            texto:
              "Articulação das reuniões, acompanhamento das due diligences e apoio na negociação dos termos.",
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "Entregas",
        paragrafos: [
          "Relatório de estruturação com lacunas e ajustes necessários antes da abordagem.",
          "Material de captação em português e inglês.",
          "Agenda de reuniões com investidores e registro do estágio de cada conversa.",
          "Apoio na negociação até a assinatura do instrumento financeiro.",
        ],
      },
      {
        tipo: "investimento",
        titulo: "Investimento",
        destaque: "Sem custo fixo · comissão de {{comissao}}%",
        itens: [
          {
            rotulo: "Comissão de êxito",
            texto:
              "{{comissao}}% sobre o valor efetivamente captado e desembolsado, devido no recebimento dos recursos.",
          },
          {
            rotulo: "Custos do processo",
            texto:
              "Despesas com material, viagens e terceiros são previamente aprovadas pela contratante.",
          },
          { rotulo: "Dados bancários", texto: "{{banco}}" },
        ],
        pagamento:
          "A comissão será paga em até 10 dias úteis após o desembolso dos recursos à contratante.",
        nota: "O percentual pode variar conforme ticket, prazo e complexidade da estrutura.",
      },
      {
        tipo: "clausulas",
        titulo: "Condições",
        itens: [
          {
            rotulo: "Exclusividade",
            texto:
              "Durante a vigência, a contratante não negociará com os investidores apresentados pela JC Capital por outro intermediário.",
          },
          {
            rotulo: "Preservação do direito",
            texto:
              "O direito à comissão é preservado para oportunidades apresentadas na vigência e concluídas em até 12 meses após o encerramento.",
          },
          {
            rotulo: "Confidencialidade",
            texto:
              "Dados financeiros e documentos do processo são tratados como confidenciais por ambas as partes.",
          },
          ...NATUREZA_SERVICO,
        ],
      },
      {
        tipo: "prazo",
        titulo: "Prazo",
        paragrafos: [
          "O mandato tem vigência de {{prazo}} meses, renovável por acordo entre as partes.",
          "Encerramento mediante aviso escrito de 30 dias, sem prejuízo das comissões já constituídas.",
        ],
      },
      { tipo: "aceite", titulo: "Aceite e formalização", paragrafos: [ACEITE_TEXTO] },
    ],
  },

  {
    id: "clube",
    nome: "JC Business Club",
    linha: "Comunidade · JC Business Club",
    resumo:
      "Adesão ao clube de relacionamento, com encontros, curadoria de conexões e acesso à rede da JC Capital.",
    ideal: "Empresários e executivos que querem circular na rede sem contratar representação.",
    cobranca: "Adesão mensal",
    secoes: [
      {
        tipo: "texto",
        titulo: "O clube",
        paragrafos: [
          "O JC Business Club é um ambiente de relacionamento para empresários e investidores, com encontros curados e acesso à rede construída pela JC Capital ao longo de mais de uma década.",
          "A participação não inclui prestação de serviços de representação ou consultoria. É acesso a ambiente, agenda e relacionamentos.",
        ],
      },
      {
        tipo: "lista",
        titulo: "O que a adesão inclui",
        itens: [
          {
            rotulo: "Encontros do clube",
            texto: "Participação nos encontros periódicos, com curadoria de convidados por tema.",
          },
          {
            rotulo: "Apresentações qualificadas",
            texto: "Apresentação do participante ao grupo e conexão com até três contatos por trimestre.",
          },
          {
            rotulo: "Acesso a eventos",
            texto: "Prioridade e condição especial nos eventos promovidos pela JC Capital.",
          },
          {
            rotulo: "Conteúdo e leitura de mercado",
            texto: "Compartilhamento de análises e oportunidades identificadas pela equipe.",
          },
        ],
      },
      {
        tipo: "investimento",
        titulo: "Investimento",
        destaque: "{{valor}} por mês",
        itens: [
          { rotulo: "Adesão mensal", texto: "{{valor}} por participante." },
          { rotulo: "Pagamento", texto: "{{pagamento}}" },
          { rotulo: "Dados bancários", texto: "{{banco}}" },
        ],
        pagamento: "Mensalidade cobrada até o 5º dia útil de cada mês.",
      },
      {
        tipo: "clausulas",
        titulo: "Regras de participação",
        itens: [
          {
            rotulo: "Vigência",
            texto:
              "A adesão tem vigência de {{prazo}} meses, renovada automaticamente por iguais períodos, salvo manifestação em contrário.",
          },
          {
            rotulo: "Cancelamento",
            texto: "O cancelamento pode ser solicitado a qualquer momento, com efeito no ciclo seguinte.",
          },
          {
            rotulo: "Confidencialidade",
            texto:
              "O que é compartilhado nos encontros é confidencial e não pode ser divulgado fora do clube.",
          },
          {
            rotulo: "Conduta",
            texto:
              "A JC Capital pode suspender a participação em caso de conduta incompatível com o ambiente do clube.",
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "Observações",
        paragrafos: [
          "A adesão não garante apresentação a contrapartes específicas, nem resultado comercial. O clube é um ambiente de relacionamento, não um contrato de representação.",
        ],
      },
      { tipo: "aceite", titulo: "Aceite", paragrafos: [ACEITE_TEXTO] },
    ],
  },

  {
    id: "forum",
    nome: "JC Fórum de Negócios",
    linha: "Evento · JC Fórum de Negócios",
    resumo:
      "Cota de patrocínio ou participação no fórum, com visibilidade, convites e agenda qualificada.",
    ideal: "Empresas que querem se posicionar diante de investidores, incorporadores e lideranças setoriais.",
    cobranca: "Cota única por edição",
    secoes: [
      {
        tipo: "texto",
        titulo: "O fórum",
        paragrafos: [
          "O JC Fórum de Negócios reúne empresários, investidores, incorporadores e lideranças para discutir oportunidades e novos negócios, com curadoria de convidados e agenda fechada.",
          "O evento é uma extensão da rede da JC Capital e funciona como ponto de encontro entre capital, projetos e execução.",
        ],
      },
      {
        tipo: "lista",
        titulo: "O que a cota inclui",
        itens: [
          {
            rotulo: "Presença de marca",
            texto: "Marca do patrocinador no material do evento e nos painéis de apoio.",
          },
          {
            rotulo: "Convites",
            texto: "Dez convites nominais para convidados indicados pela empresa.",
          },
          {
            rotulo: "Agenda qualificada",
            texto: "Agenda de reuniões pré-agendadas com participantes selecionados pela curadoria.",
          },
          {
            rotulo: "Participação em painel",
            texto: "Um representante da empresa em painel ou mesa de discussão, conforme programação.",
          },
        ],
      },
      {
        tipo: "investimento",
        titulo: "Investimento",
        destaque: "{{valor}} por edição",
        itens: [
          { rotulo: "Cota de patrocínio", texto: "{{valor}}, em parcela única." },
          { rotulo: "Pagamento", texto: "{{pagamento}}" },
          { rotulo: "Dados bancários", texto: "{{banco}}" },
        ],
        pagamento: "Pagamento integral na confirmação da cota, com emissão de nota fiscal.",
      },
      {
        tipo: "clausulas",
        titulo: "Condições",
        itens: [
          {
            rotulo: "Confirmacão",
            texto:
              "A cota é confirmada após o pagamento e a validação da curadoria quanto à aderência da empresa ao perfil do evento.",
          },
          {
            rotulo: "Alterações de programação",
            texto:
              "A organização pode ajustar horários, formato e painéis por razões operacionais, preservando as entregas contratadas.",
          },
          {
            rotulo: "Cancelamento",
            texto:
              "Cancelamentos até 30 dias antes do evento têm devolução de 50% do valor. Depois desse prazo, não há devolução.",
          },
        ],
      },
      {
        tipo: "texto",
        titulo: "Observações",
        paragrafos: [
          "A cota não garante resultado comercial nem apresentação a contrapartes específicas.",
        ],
      },
      { tipo: "aceite", titulo: "Aceite", paragrafos: [ACEITE_TEXTO] },
    ],
  },
];

export function acharModelo(id: string | undefined) {
  return MODELOS.find((m) => m.id === id) ?? MODELOS[0];
}
