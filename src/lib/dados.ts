// Dados de demonstração. Nenhum backend ainda: tudo vive em memória.
// Os 13 registros reais importados da planilha foram mantidos como base e
// complementados com casos plausíveis para as telas de análise fazerem sentido.

export type Etapa =
  | "novo"
  | "qualificado"
  | "reuniao"
  | "proposta"
  | "negociacao"
  | "ganho"
  | "perdido";

export type Oportunidade = {
  id: string;
  codigo: string;
  cliente: string;
  empresa: string;
  segmento: string;
  funil: "Representação" | "Consultoria";
  temperatura: "Quente" | "Morno" | "Frio";
  fonte: string;
  etapa: Etapa;
  status: "Em andamento" | "Desistiu" | "Ganho";
  valorMensal: number; // centavos
  proximaAcao: string;
  dataProximaAcao: string | null;
  responsavel: string;
  originador: string;
  telefone: string;
  email: string;
  site: string;
  imovel: string;
  momento: string;
  tipo: string;
  observacoes: string;
  criadoEm: string;
  razaoSocial?: string;
  endereco?: string;
  cnpj?: string;
};

export const ETAPAS: { chave: Etapa; rotulo: string }[] = [
  { chave: "novo", rotulo: "Novo" },
  { chave: "qualificado", rotulo: "Qualificado" },
  { chave: "reuniao", rotulo: "Reunião" },
  { chave: "proposta", rotulo: "Proposta" },
  { chave: "negociacao", rotulo: "Negociação" },
  { chave: "ganho", rotulo: "Ganho" },
  { chave: "perdido", rotulo: "Perdido" },
];

export const oportunidades: Oportunidade[] = [
  {
    id: "op-01",
    codigo: "1",
    cliente: "Floriano Essenfelder",
    empresa: "F Essenfelder — Since 1890",
    segmento: "Moda",
    funil: "Consultoria",
    temperatura: "Morno",
    fonte: "LinkedIn",
    etapa: "perdido",
    status: "Desistiu",
    valorMensal: 500000,
    proximaAcao: "Retomar em maio de 2027",
    dataProximaAcao: "2027-05-10",
    responsavel: "Jenne Soares",
    originador: "Jennifer",
    telefone: "11 90000-0001",
    email: "",
    site: "",
    imovel: "Consultoria de Marca",
    momento: "Outros",
    tipo: "Consultoria",
    observacoes: "Retornar ligação em maio ou junho de 2027.",
    criadoEm: "2026-11-02",
  },
  {
    id: "op-02",
    codigo: "2",
    cliente: "Tercio e Enzo",
    empresa: "Costa Feitosa Construtora",
    segmento: "Construtora",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Outros",
    etapa: "reuniao",
    status: "Em andamento",
    valorMensal: 1100000,
    proximaAcao: "Agendar 2ª reunião",
    dataProximaAcao: "2026-12-11",
    responsavel: "Jenne Soares",
    originador: "Jenne",
    telefone: "11 90000-0002",
    email: "enzo@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Em expansão",
    tipo: "Construtora: galpão, hospitalar, escola",
    observacoes: "Jennifer passar agenda. Follow para agendar a segunda reunião.",
    criadoEm: "2026-11-14",
  },
  {
    id: "op-03",
    codigo: "3",
    cliente: "Matheus Machado",
    empresa: "UTG Engenharia",
    segmento: "Construtora",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Indicação",
    etapa: "proposta",
    status: "Em andamento",
    valorMensal: 1100000,
    proximaAcao: "Follow da proposta",
    dataProximaAcao: "2026-12-08",
    responsavel: "Jenne Soares",
    originador: "Jennifer",
    telefone: "11 90000-0003",
    email: "matheuspaulomachado@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Estruturando expansão",
    tipo: "Construtora de residencial e hotel",
    observacoes: "Proposta enviada em 05/12. Follow marcado para 08/12.",
    criadoEm: "2026-10-21",
    razaoSocial: "UTG Empreendimentos Imobiliários LTDA",
    endereco:
      "Avenida Padre Alarico Zacharias, 65, Sala 306, Edifício Gaivotas, Jardim Belvedere, Araras SP, CEP 13601-200",
    cnpj: "", 
  },
  {
    id: "op-04",
    codigo: "4",
    cliente: "André Lima",
    empresa: "Wanaka Capital",
    segmento: "Crédito imobiliário",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Relacionamento",
    etapa: "qualificado",
    status: "Em andamento",
    valorMensal: 800000,
    proximaAcao: "Enviar proposta de representação",
    dataProximaAcao: "2026-12-09",
    responsavel: "André",
    originador: "André",
    telefone: "11 90000-0004",
    email: "andre@exemplo.com.br",
    site: "wanakacapital.com.br",
    imovel: "Representação Comercial",
    momento: "Avaliando novos canais",
    tipo: "Crédito imobiliário",
    observacoes: "",
    criadoEm: "2026-11-28",
  },
  {
    id: "op-05",
    codigo: "5",
    cliente: "Marina Duarte",
    empresa: "Makasi",
    segmento: "Crédito imobiliário",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Relacionamento",
    etapa: "proposta",
    status: "Em andamento",
    valorMensal: 1200000,
    proximaAcao: "Revisar escopo com a diretoria",
    dataProximaAcao: "2026-12-12",
    responsavel: "André",
    originador: "André",
    telefone: "11 90000-0005",
    email: "contato@exemplo.com.br",
    site: "makasi.com.br",
    imovel: "Crédito Associativo",
    momento: "Lançando produto",
    tipo: "Fintech de crédito",
    observacoes: "Interesse em crédito associativo fora do MCMV.",
    criadoEm: "2026-11-30",
  },
  {
    id: "op-06",
    codigo: "6",
    cliente: "Gigio Martinez",
    empresa: "TORP Land Capital",
    segmento: "Incorporação de alto padrão",
    funil: "Representação",
    temperatura: "Morno",
    fonte: "Indicação",
    etapa: "reuniao",
    status: "Em andamento",
    valorMensal: 1500000,
    proximaAcao: "Mapear empreendimentos prioritários",
    dataProximaAcao: "2026-12-15",
    responsavel: "Jennifer",
    originador: "Jenne",
    telefone: "11 90000-0006",
    email: "gigio@exemplo.com.br",
    site: "torp.com.br",
    imovel: "Loteamentos e resorts",
    momento: "Expandindo fora de SP",
    tipo: "Incorporadora",
    observacoes: "Atua em SP, RJ, PA, MS e GO.",
    criadoEm: "2026-11-05",
  },
  {
    id: "op-07",
    codigo: "7",
    cliente: "Validar contato",
    empresa: "MPD Engenharia",
    segmento: "Construtora",
    funil: "Representação",
    temperatura: "Frio",
    fonte: "Prospecção",
    etapa: "novo",
    status: "Em andamento",
    valorMensal: 1000000,
    proximaAcao: "Identificar decisor",
    dataProximaAcao: "2026-12-16",
    responsavel: "Jennifer",
    originador: "Jennifer",
    telefone: "11 90000-0007",
    email: "",
    site: "mpd.com.br",
    imovel: "Representação Comercial",
    momento: "Sem informação",
    tipo: "Incorporadora e construtora",
    observacoes: "Atuação em logística, saúde, educação e hotelaria.",
    criadoEm: "2026-11-18",
  },
  {
    id: "op-08",
    codigo: "8",
    cliente: "Carlos Casagrande",
    empresa: "Desencred",
    segmento: "Crédito imobiliário",
    funil: "Representação",
    temperatura: "Morno",
    fonte: "Indicação",
    etapa: "qualificado",
    status: "Em andamento",
    valorMensal: 800000,
    proximaAcao: "Enviar apresentação institucional",
    dataProximaAcao: "2026-12-10",
    responsavel: "André",
    originador: "André",
    telefone: "11 90000-0008",
    email: "carloscasagrande@exemplo.com.br",
    site: "grupodesencred.com.br",
    imovel: "Análise de crédito",
    momento: "Ampliando carteira",
    tipo: "Crédito para PF e PJ",
    observacoes: "",
    criadoEm: "2026-11-22",
  },
  {
    id: "op-09",
    codigo: "9",
    cliente: "Renata Salles",
    empresa: "Grupo Salles Incorporações",
    segmento: "Incorporação",
    funil: "Consultoria",
    temperatura: "Quente",
    fonte: "Indicação",
    etapa: "negociacao",
    status: "Em andamento",
    valorMensal: 600000,
    proximaAcao: "Fechar condições do contrato",
    dataProximaAcao: "2026-12-09",
    responsavel: "Jennifer",
    originador: "Jennifer",
    telefone: "11 90000-0009",
    email: "renata@exemplo.com.br",
    site: "sallesinc.com.br",
    imovel: "Consultoria de posicionamento",
    momento: "Revisão de portfólio",
    tipo: "Incorporadora",
    observacoes: "Pediu ajuste de prazo de 6 para 3 meses.",
    criadoEm: "2026-10-12",
  },
  {
    id: "op-10",
    codigo: "10",
    cliente: "Paulo Ribeiro",
    empresa: "Ribeiro Hotéis",
    segmento: "Hotelaria",
    funil: "Representação",
    temperatura: "Morno",
    fonte: "Evento",
    etapa: "proposta",
    status: "Em andamento",
    valorMensal: 1400000,
    proximaAcao: "Apresentar proposta ao conselho",
    dataProximaAcao: "2026-12-14",
    responsavel: "Jenne Soares",
    originador: "Jenne",
    telefone: "11 90000-0010",
    email: "paulo@exemplo.com.br",
    site: "ribeirohoteis.com.br",
    imovel: "Representação Comercial",
    momento: "Novas bandeiras",
    tipo: "Rede hoteleira",
    observacoes: "Interesse em branded residences.",
    criadoEm: "2026-11-08",
  },
  {
    id: "op-11",
    codigo: "11",
    cliente: "Beatriz Nogueira",
    empresa: "Nogueira Arquitetura",
    segmento: "Arquitetura",
    funil: "Consultoria",
    temperatura: "Frio",
    fonte: "Instagram",
    etapa: "novo",
    status: "Em andamento",
    valorMensal: 400000,
    proximaAcao: "Primeira conversa",
    dataProximaAcao: "2026-12-18",
    responsavel: "Jennifer",
    originador: "Jennifer",
    telefone: "11 90000-0011",
    email: "contato@exemplo.com.br",
    site: "nogueiraarq.com.br",
    imovel: "Consultoria de marca",
    momento: "Reposicionamento",
    tipo: "Escritório de arquitetura",
    observacoes: "",
    criadoEm: "2026-12-02",
  },
  {
    id: "op-12",
    codigo: "12",
    cliente: "Eduardo Prado",
    empresa: "Prado Agro",
    segmento: "Agronegócio",
    funil: "Representação",
    temperatura: "Morno",
    fonte: "Relacionamento",
    etapa: "ganho",
    status: "Ganho",
    valorMensal: 1100000,
    proximaAcao: "Onboarding e calendário",
    dataProximaAcao: "2026-12-08",
    responsavel: "André",
    originador: "André",
    telefone: "11 90000-0012",
    email: "eduardo@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Captando investimento",
    tipo: "Produtor rural",
    observacoes: "Contrato assinado em 03/12.",
    criadoEm: "2026-10-02",
  },
  {
    id: "op-13",
    codigo: "13",
    cliente: "Luciana Freire",
    empresa: "Freire Empreendimentos",
    segmento: "Incorporação",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Indicação",
    etapa: "negociacao",
    status: "Em andamento",
    valorMensal: 1300000,
    proximaAcao: "Enviar minuta revisada",
    dataProximaAcao: "2026-12-09",
    responsavel: "Jenne Soares",
    originador: "Jenne",
    telefone: "11 90000-0013",
    email: "luciana@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Lançamento em 2027",
    tipo: "Incorporadora",
    observacoes: "Sócia jurídica revisando comissão de sucesso.",
    criadoEm: "2026-10-28",
  },
  {
    id: "op-14",
    codigo: "14",
    cliente: "Sofia Menezes",
    empresa: "Casa Menezes",
    segmento: "Mobiliário",
    funil: "Consultoria",
    temperatura: "Morno",
    fonte: "LinkedIn",
    etapa: "reuniao",
    status: "Em andamento",
    valorMensal: 500000,
    proximaAcao: "Diagnóstico de marca",
    dataProximaAcao: "2026-12-17",
    responsavel: "Jennifer",
    originador: "Jennifer",
    telefone: "11 90000-0014",
    email: "sofia@exemplo.com.br",
    site: "casamenezes.com.br",
    imovel: "Consultoria de expansão",
    momento: "Abrindo segunda loja",
    tipo: "Varejo de mobiliário",
    observacoes: "",
    criadoEm: "2026-11-25",
  },
  {
    id: "op-15",
    codigo: "15",
    cliente: "Henrique Vaz",
    empresa: "Vaz Logística",
    segmento: "Logística",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Evento",
    etapa: "proposta",
    status: "Em andamento",
    valorMensal: 1100000,
    proximaAcao: "Ligar para tratar escopo",
    dataProximaAcao: "2026-12-08",
    responsavel: "Jenne Soares",
    originador: "Jenne",
    telefone: "11 90000-0015",
    email: "henrique@exemplo.com.br",
    site: "vazlog.com.br",
    imovel: "Galpões logísticos",
    momento: "Expansão nacional",
    tipo: "Operador logístico",
    observacoes: "Quer começar em janeiro.",
    criadoEm: "2026-11-11",
  },
  {
    id: "op-16",
    codigo: "16",
    cliente: "Tatiana Reis",
    empresa: "Reis Hospitalidade",
    segmento: "Hotelaria",
    funil: "Consultoria",
    temperatura: "Frio",
    fonte: "Prospecção",
    etapa: "qualificado",
    status: "Em andamento",
    valorMensal: 600000,
    proximaAcao: "Confirmar reunião",
    dataProximaAcao: "2026-12-19",
    responsavel: "Jennifer",
    originador: "Jennifer",
    telefone: "11 90000-0016",
    email: "tatiana@exemplo.com.br",
    site: "",
    imovel: "Consultoria de posicionamento",
    momento: "Avaliando rebranding",
    tipo: "Hotel boutique",
    observacoes: "",
    criadoEm: "2026-11-27",
  },
  {
    id: "op-17",
    codigo: "17",
    cliente: "Marcos Tavares",
    empresa: "Tavares Construções",
    segmento: "Construtora",
    funil: "Representação",
    temperatura: "Morno",
    fonte: "Indicação",
    etapa: "perdido",
    status: "Desistiu",
    valorMensal: 1000000,
    proximaAcao: "Reavaliar em 2027",
    dataProximaAcao: "2027-03-01",
    responsavel: "André",
    originador: "André",
    telefone: "11 90000-0017",
    email: "marcos@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Corte de custos",
    tipo: "Construtora",
    observacoes: "Congelou novos contratos até o segundo trimestre.",
    criadoEm: "2026-09-15",
  },
  {
    id: "op-18",
    codigo: "18",
    cliente: "Aline Prado",
    empresa: "Prado Investimentos",
    segmento: "Investimentos",
    funil: "Consultoria",
    temperatura: "Quente",
    fonte: "Indicação",
    etapa: "ganho",
    status: "Ganho",
    valorMensal: 600000,
    proximaAcao: "Iniciar diagnóstico",
    dataProximaAcao: "2026-12-10",
    responsavel: "Jennifer",
    originador: "Jennifer",
    telefone: "11 90000-0018",
    email: "aline@exemplo.com.br",
    site: "",
    imovel: "Consultoria estratégica",
    momento: "Novo fundo",
    tipo: "Family office",
    observacoes: "Assinou em 28/11.",
    criadoEm: "2026-10-30",
  },
  {
    id: "op-19",
    codigo: "19",
    cliente: "Diego Fontes",
    empresa: "Fontes Participações",
    segmento: "Investimentos",
    funil: "Representação",
    temperatura: "Morno",
    fonte: "LinkedIn",
    etapa: "reuniao",
    status: "Em andamento",
    valorMensal: 1200000,
    proximaAcao: "Enviar agenda de conexões",
    dataProximaAcao: "2026-12-12",
    responsavel: "Jenne Soares",
    originador: "Jenne",
    telefone: "11 90000-0019",
    email: "diego@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Buscando ativos",
    tipo: "Holding familiar",
    observacoes: "",
    criadoEm: "2026-11-20",
  },
  {
    id: "op-20",
    codigo: "20",
    cliente: "Camila Souza",
    empresa: "Souza Empreendimentos",
    segmento: "Incorporação",
    funil: "Representação",
    temperatura: "Quente",
    fonte: "Indicação",
    etapa: "novo",
    status: "Em andamento",
    valorMensal: 1300000,
    proximaAcao: "Qualificar demanda",
    dataProximaAcao: "2026-12-11",
    responsavel: "Jenne Soares",
    originador: "Jenne",
    telefone: "11 90000-0020",
    email: "camila@exemplo.com.br",
    site: "",
    imovel: "Representação Comercial",
    momento: "Novo projeto",
    tipo: "Incorporadora",
    observacoes: "",
    criadoEm: "2026-12-04",
  },
];

export type Atendimento = {
  id: string;
  oportunidadeId: string;
  data: string;
  hora: string;
  duracao: number;
  tipo: "Reunião" | "Ligação" | "E-mail" | "Visita" | "Evento";
  participantes: string;
  pauta: string;
  resumo: string;
  sinais: string[];
  objecoes: string;
  proximosPassos: string;
  proximaData: string | null;
  temperatura: "Quente" | "Morno" | "Frio";
  etapaAnterior: Etapa;
  etapaNova: Etapa;
  autor: string;
};

export const atendimentos: Atendimento[] = [
  {
    id: "at-01",
    oportunidadeId: "op-03",
    data: "2026-12-05",
    hora: "10:00",
    duracao: 55,
    tipo: "Reunião",
    participantes: "Matheus Machado, Jenne Soares",
    pauta: "Apresentar escopo de representação",
    resumo:
      "Matheus explicou que a UTG quer entrar em Araras e região com produto residencial de médio padrão. Hoje a força comercial é interna e limitada a São Paulo. Ele valorizou a rede de construtoras e o acesso a incorporadores. Pediu proposta com escopo enxuto, sem projeto técnico. Disse que a decisão passa pelo sócio, que não estava na reunião.",
    sinais: ["Interesse alto", "Decisor ausente", "Urgência média"],
    objecoes: "Preço acima do que imaginava; quer entender o que está incluso.",
    proximosPassos: "Enviar proposta até 05/12 e agendar call com o sócio.",
    proximaData: "2026-12-08",
    temperatura: "Quente",
    etapaAnterior: "reuniao",
    etapaNova: "proposta",
    autor: "Jenne Soares",
  },
  {
    id: "at-02",
    oportunidadeId: "op-13",
    data: "2026-12-04",
    hora: "15:30",
    duracao: 40,
    tipo: "Reunião",
    participantes: "Luciana Freire, Jennifer Chen",
    pauta: "Revisão da minuta",
    resumo:
      "Luciana trouxe a sócia jurídica. A discussão ficou toda na comissão de sucesso: querem limitar a 3% e condicionar ao recebimento efetivo. Toparam manter o mensal. Pediram prazo de 30 dias de aviso e exclusividade por região. Ficou combinado enviar a minuta revisada com essas mudanças.",
    sinais: ["Avanço jurídico", "Exclusividade pedida"],
    objecoes: "Comissão de sucesso de 5% considerada alta.",
    proximosPassos: "Enviar minuta revisada com 3% e exclusividade regional.",
    proximaData: "2026-12-09",
    temperatura: "Quente",
    etapaAnterior: "proposta",
    etapaNova: "negociacao",
    autor: "Jennifer Chen",
  },
  {
    id: "at-03",
    oportunidadeId: "op-02",
    data: "2026-12-03",
    hora: "09:00",
    duracao: 70,
    tipo: "Reunião",
    participantes: "Tercio, Enzo, Jenne Soares",
    pauta: "Diagnóstico inicial",
    resumo:
      "Primeira conversa na construtora. Enzo apresentou o pipeline de galpões e obras hospitalares. Não têm estrutura de prospecção fora do estado. O Tercio saiu no meio para outra obra, então a conversa de decisão ficou com o Enzo. Ficou claro que precisam de abertura de portas, não de consultoria.",
    sinais: ["Necessidade clara", "Decisor presente", "Compra rápida"],
    objecoes: "Já tentaram representante antes e não funcionou.",
    proximosPassos: "Segunda reunião com apresentação de casos.",
    proximaData: "2026-12-11",
    temperatura: "Quente",
    etapaAnterior: "qualificado",
    etapaNova: "reuniao",
    autor: "Jenne Soares",
  },
  {
    id: "at-04",
    oportunidadeId: "op-05",
    data: "2026-12-02",
    hora: "11:00",
    duracao: 45,
    tipo: "Ligação",
    participantes: "Marina Duarte, André Lima",
    pauta: "Crédito associativo",
    resumo:
      "Marina detalhou o lançamento do crédito associativo fora do MCMV. Quer apresentar a solução para incorporadoras do interior. O gargalo é credibilidade no interior paulista. Se interessou pelo formato de representação com comissão por volume.",
    sinais: ["Produto pronto", "Interesse em representação"],
    objecoes: "Precisa de prova de resultado antes de aumentar o mensal.",
    proximosPassos: "Revisar escopo com a diretoria da Makasi.",
    proximaData: "2026-12-12",
    temperatura: "Quente",
    etapaAnterior: "reuniao",
    etapaNova: "proposta",
    autor: "André Lima",
  },
  {
    id: "at-05",
    oportunidadeId: "op-09",
    data: "2026-12-01",
    hora: "16:00",
    duracao: 35,
    tipo: "Reunião",
    participantes: "Renata Salles, Jennifer Chen",
    pauta: "Condições do contrato",
    resumo:
      "Renata quer fechar, mas pediu prazo de 3 meses em vez de 6, com renovação automática. O escopo está aceito. Ficou pendente só a redação do aviso prévio. Ela sinalizou que assina antes do recesso.",
    sinais: ["Fechamento próximo", "Só ajuste contratual"],
    objecoes: "",
    proximosPassos: "Revisar prazo para 3 meses e reenviar.",
    proximaData: "2026-12-09",
    temperatura: "Quente",
    etapaAnterior: "negociacao",
    etapaNova: "negociacao",
    autor: "Jennifer Chen",
  },
  {
    id: "at-06",
    oportunidadeId: "op-10",
    data: "2026-11-29",
    hora: "14:00",
    duracao: 60,
    tipo: "Visita",
    participantes: "Paulo Ribeiro, Jenne Soares",
    pauta: "Conhecer o hotel e o plano de bandeiras",
    resumo:
      "Visita ao hotel em Santos. Paulo quer trazer uma bandeira de luxo para o ativo e estuda branded residences no terreno ao lado. Hoje a rede tem três unidades e nenhum canal estruturado de captação. A conversa evoluiu para representação comercial com escopo de expansão.",
    sinais: ["Projeto de longo prazo", "Interesse em branded"],
    objecoes: "Conselho precisa aprovar budget anual.",
    proximosPassos: "Apresentar proposta ao conselho.",
    proximaData: "2026-12-14",
    temperatura: "Morno",
    etapaAnterior: "reuniao",
    etapaNova: "proposta",
    autor: "Jenne Soares",
  },
  {
    id: "at-07",
    oportunidadeId: "op-15",
    data: "2026-11-27",
    hora: "10:30",
    duracao: 30,
    tipo: "Ligação",
    participantes: "Henrique Vaz, Jenne Soares",
    pauta: "Escopo e início",
    resumo:
      "Henrique confirmou que quer começar em janeiro. Pediu para entender como funciona o acompanhamento e quantas reuniões por mês. Acha o modelo aderente, mas quer ver a proposta por escrito antes de levar ao board.",
    sinais: ["Orçamento aprovado", "Quer iniciar em janeiro"],
    objecoes: "",
    proximosPassos: "Ligar para tratar escopo detalhado.",
    proximaData: "2026-12-08",
    temperatura: "Quente",
    etapaAnterior: "reuniao",
    etapaNova: "proposta",
    autor: "Jenne Soares",
  },
  {
    id: "at-08",
    oportunidadeId: "op-17",
    data: "2026-11-24",
    hora: "09:30",
    duracao: 25,
    tipo: "Ligação",
    participantes: "Marcos Tavares, André Lima",
    pauta: "Follow do contrato",
    resumo:
      "Marcos avisou que a construtora congelou novos contratos até o segundo trimestre de 2027 por causa do custo de obra. Não é objeção à proposta, é momento de caixa. Pediu para retomar em março.",
    sinais: ["Sem verba no curto prazo"],
    objecoes: "Momento financeiro.",
    proximosPassos: "Retomar em março de 2027.",
    proximaData: "2027-03-01",
    temperatura: "Frio",
    etapaAnterior: "qualificado",
    etapaNova: "perdido",
    autor: "André Lima",
  },
  {
    id: "at-09",
    oportunidadeId: "op-01",
    data: "2026-11-21",
    hora: "17:00",
    duracao: 20,
    tipo: "Ligação",
    participantes: "Floriano Essenfelder, Jenne Soares",
    pauta: "Retomada da consultoria",
    resumo:
      "Floriano está reorganizando a operação da marca e não tem banda para projeto novo neste ano. Disse que faz questão de conversar em maio ou junho de 2027. Relação preservada.",
    sinais: ["Interesse futuro", "Sem urgência"],
    objecoes: "Falta de tempo interno.",
    proximosPassos: "Retornar ligação em maio de 2027.",
    proximaData: "2027-05-10",
    temperatura: "Frio",
    etapaAnterior: "qualificado",
    etapaNova: "perdido",
    autor: "Jenne Soares",
  },
  {
    id: "at-10",
    oportunidadeId: "op-12",
    data: "2026-11-20",
    hora: "11:00",
    duracao: 50,
    tipo: "Reunião",
    participantes: "Eduardo Prado, André Lima",
    pauta: "Assinatura",
    resumo:
      "Reunião de fechamento no escritório. Contrato assinado com início em dezembro. Eduardo pediu que o primeiro mês fosse dedicado a mapear investidores para a safra 2027.",
    sinais: ["Fechado"],
    objecoes: "",
    proximosPassos: "Onboarding e calendário de conexões.",
    proximaData: "2026-12-08",
    temperatura: "Quente",
    etapaAnterior: "negociacao",
    etapaNova: "ganho",
    autor: "André Lima",
  },
  {
    id: "at-11",
    oportunidadeId: "op-18",
    data: "2026-11-18",
    hora: "15:00",
    duracao: 40,
    tipo: "Reunião",
    participantes: "Aline Prado, Jennifer Chen",
    pauta: "Aprovação da consultoria",
    resumo:
      "Aline aprovou a consultoria estratégica para estruturar o novo fundo. Quer começar pelo diagnóstico de tese e depois ir para originação. Assinou a proposta no mesmo dia.",
    sinais: ["Fechado", "Expansão futura"],
    objecoes: "",
    proximosPassos: "Iniciar diagnóstico.",
    proximaData: "2026-12-10",
    temperatura: "Quente",
    etapaAnterior: "negociacao",
    etapaNova: "ganho",
    autor: "Jennifer Chen",
  },
  {
    id: "at-12",
    oportunidadeId: "op-06",
    data: "2026-11-17",
    hora: "10:00",
    duracao: 65,
    tipo: "Reunião",
    participantes: "Gigio Martinez, Jenne Soares",
    pauta: "Mapeamento de empreendimentos",
    resumo:
      "Gigio apresentou os quatro projetos prioritários do grupo. O interesse é encontrar investidores e operadores para resorts e loteamentos. A TORP tem estrutura jurídica pronta, mas pouca presença no Sudeste para captação.",
    sinais: ["Pipeline grande", "Decisor presente"],
    objecoes: "Prefere pagar variável sobre fixo.",
    proximosPassos: "Mapear empreendimentos prioritários.",
    proximaData: "2026-12-15",
    temperatura: "Morno",
    etapaAnterior: "qualificado",
    etapaNova: "reuniao",
    autor: "Jenne Soares",
  },
];

export type Proposta = {
  id: string;
  oportunidadeId: string;
  modeloId: string;
  versao: number;
  status: "Rascunho" | "Enviada" | "Aceita" | "Recusada";
  valorMensal: number;
  comissao: number;
  prazoMeses: number;
  criadoEm: string;
  enviadaEm: string | null;
};

export const propostas: Proposta[] = [
  { id: "pr-01", modeloId: "representacao", oportunidadeId: "op-03", versao: 1, status: "Enviada", valorMensal: 1100000, comissao: 5, prazoMeses: 6, criadoEm: "2026-12-05", enviadaEm: "2026-12-05" },
  { id: "pr-02", modeloId: "representacao", oportunidadeId: "op-05", versao: 2, status: "Enviada", valorMensal: 1200000, comissao: 4, prazoMeses: 6, criadoEm: "2026-12-02", enviadaEm: "2026-12-03" },
  { id: "pr-03", modeloId: "representacao", oportunidadeId: "op-10", versao: 1, status: "Rascunho", valorMensal: 1400000, comissao: 5, prazoMeses: 6, criadoEm: "2026-12-01", enviadaEm: null },
  { id: "pr-04", modeloId: "representacao", oportunidadeId: "op-09", versao: 2, status: "Enviada", valorMensal: 1200000, comissao: 5, prazoMeses: 3, criadoEm: "2026-11-28", enviadaEm: "2026-11-29" },
  { id: "pr-05", modeloId: "representacao", oportunidadeId: "op-15", versao: 1, status: "Rascunho", valorMensal: 1100000, comissao: 5, prazoMeses: 6, criadoEm: "2026-11-30", enviadaEm: null },
  { id: "pr-06", modeloId: "representacao", oportunidadeId: "op-13", versao: 3, status: "Enviada", valorMensal: 1300000, comissao: 5, prazoMeses: 6, criadoEm: "2026-11-26", enviadaEm: "2026-11-27" },
  { id: "pr-07", modeloId: "representacao", oportunidadeId: "op-12", versao: 1, status: "Aceita", valorMensal: 1100000, comissao: 5, prazoMeses: 6, criadoEm: "2026-11-10", enviadaEm: "2026-11-11" },
  { id: "pr-08", modeloId: "consultoria", oportunidadeId: "op-18", versao: 1, status: "Aceita", valorMensal: 1000000, comissao: 0, prazoMeses: 3, criadoEm: "2026-11-15", enviadaEm: "2026-11-16" },
  { id: "pr-09", modeloId: "representacao", oportunidadeId: "op-17", versao: 1, status: "Recusada", valorMensal: 1100000, comissao: 5, prazoMeses: 6, criadoEm: "2026-10-20", enviadaEm: "2026-10-21" },
  { id: "pr-10", modeloId: "branded", oportunidadeId: "op-10", versao: 1, status: "Rascunho", valorMensal: 18000000, comissao: 5, prazoMeses: 6, criadoEm: "2026-12-06", enviadaEm: null },
  { id: "pr-11", modeloId: "captacao", oportunidadeId: "op-06", versao: 1, status: "Enviada", valorMensal: 0, comissao: 3, prazoMeses: 12, criadoEm: "2026-12-01", enviadaEm: "2026-12-02" },
  { id: "pr-12", modeloId: "clube", oportunidadeId: "op-19", versao: 1, status: "Aceita", valorMensal: 100000, comissao: 0, prazoMeses: 12, criadoEm: "2026-11-20", enviadaEm: "2026-11-20" },
  { id: "pr-13", modeloId: "forum", oportunidadeId: "op-20", versao: 1, status: "Rascunho", valorMensal: 2500000, comissao: 0, prazoMeses: 1, criadoEm: "2026-12-05", enviadaEm: null },
];

export type Plano = {
  id: string;
  nome: string;
  modeloId: string;
  mensalidade: number;
  consultoria: number;
  clube: number;
  comissao: number;
  prazo: number;
  reunioes: number;
  ativo: boolean;
};

export const planos: Plano[] = [
  {
    id: "pl-01",
    nome: "Representação Comercial",
    modeloId: "representacao",
    mensalidade: 1100000,
    consultoria: 1000000,
    clube: 100000,
    comissao: 5,
    prazo: 6,
    reunioes: 4,
    ativo: true,
  },
  {
    id: "pl-02",
    nome: "Consultoria Estratégica",
    modeloId: "consultoria",
    mensalidade: 1000000,
    consultoria: 1000000,
    clube: 0,
    comissao: 0,
    prazo: 3,
    reunioes: 2,
    ativo: true,
  },
  {
    id: "pl-03",
    nome: "Representação Premium",
    modeloId: "representacao",
    mensalidade: 1400000,
    consultoria: 1200000,
    clube: 200000,
    comissao: 5,
    prazo: 12,
    reunioes: 6,
    ativo: true,
  },
  {
    id: "pl-04",
    nome: "Branded · Empreendimento",
    modeloId: "branded",
    mensalidade: 18000000,
    consultoria: 18000000,
    clube: 0,
    comissao: 5,
    prazo: 6,
    reunioes: 0,
    ativo: true,
  },
  {
    id: "pl-05",
    nome: "Captação · Comissão de êxito",
    modeloId: "captacao",
    mensalidade: 0,
    consultoria: 0,
    clube: 0,
    comissao: 3,
    prazo: 12,
    reunioes: 0,
    ativo: true,
  },
  {
    id: "pl-06",
    nome: "JC Business Club · Mensal",
    modeloId: "clube",
    mensalidade: 100000,
    consultoria: 0,
    clube: 100000,
    comissao: 0,
    prazo: 12,
    reunioes: 0,
    ativo: true,
  },
  {
    id: "pl-07",
    nome: "JC Fórum · Cota de patrocínio",
    modeloId: "forum",
    mensalidade: 2500000,
    consultoria: 0,
    clube: 0,
    comissao: 0,
    prazo: 1,
    reunioes: 0,
    ativo: true,
  },
];

// ---------- derivados ----------

export function empresaDa(op: Oportunidade) {
  return op.empresa;
}

export function porEtapa(etapa: Etapa) {
  return oportunidades.filter((o) => o.etapa === etapa);
}

export function emAberto() {
  return oportunidades.filter((o) => o.etapa !== "ganho" && o.etapa !== "perdido");
}

export function atendimentosDe(oportunidadeId: string) {
  return atendimentos
    .filter((a) => a.oportunidadeId === oportunidadeId)
    .sort((a, b) => (a.data < b.data ? 1 : -1));
}

export function propostasDe(oportunidadeId: string) {
  return propostas.filter((p) => p.oportunidadeId === oportunidadeId);
}

export function buscaOportunidade(id: string) {
  return oportunidades.find((o) => o.id === id);
}

export {
  money,
  money0,
  pct,
  meses,
  dataBR,
  dataCurta,
  dataLonga,
  telefone,
  documento,
  site,
  emailValido,
  soDigitos,
} from "./formato";

export function diasAte(iso: string | null) {
  if (!iso) return null;
  const hoje = new Date("2026-12-07T00:00:00");
  const alvo = new Date(iso + "T00:00:00");
  return Math.round((alvo.getTime() - hoje.getTime()) / 86400000);
}

// ---------- indicadores ----------

function soma(lista: Oportunidade[]) {
  return lista.reduce((t, o) => t + o.valorMensal, 0);
}

function agrupar<T extends string>(lista: Oportunidade[], campo: (o: Oportunidade) => T) {
  const m = new Map<T, Oportunidade[]>();
  for (const o of lista) {
    const k = campo(o);
    m.set(k, [...(m.get(k) ?? []), o]);
  }
  return [...m.entries()]
    .map(([rotulo, itens]) => ({
      rotulo,
      quantidade: itens.length,
      valor: soma(itens),
    }))
    .sort((a, b) => b.quantidade - a.quantidade);
}

export const indicadores = {
  total: oportunidades.length,
  abertas: emAberto().length,
  ganhas: oportunidades.filter((o) => o.etapa === "ganho").length,
  perdidas: oportunidades.filter((o) => o.etapa === "perdido").length,
  pipeline: soma(emAberto()),
  receitaFechada: soma(oportunidades.filter((o) => o.etapa === "ganho")),
  ticketMedio: Math.round(soma(emAberto()) / Math.max(emAberto().length, 1)),
  reunioesMes: atendimentos.filter((a) => a.data >= "2026-12-01").length,
  taxaConversao: Math.round(
    (oportunidades.filter((o) => o.etapa === "ganho").length /
      Math.max(oportunidades.filter((o) => o.etapa !== "novo").length, 1)) *
      100,
  ),
  funil: ETAPAS.map((e) => ({
    ...e,
    quantidade: porEtapa(e.chave).length,
    valor: soma(porEtapa(e.chave)),
  })),
  porFonte: agrupar(oportunidades, (o) => o.fonte),
  porSegmento: agrupar(oportunidades, (o) => o.segmento),
  porFunil: agrupar(oportunidades, (o) => o.funil),
  porOriginador: agrupar(oportunidades, (o) => o.originador),
  porTemperatura: agrupar(oportunidades, (o) => o.temperatura),
  propostasPorStatus: ["Rascunho", "Enviada", "Aceita", "Recusada"].map((s) => ({
    rotulo: s,
    quantidade: propostas.filter((p) => p.status === s).length,
    valor: propostas.filter((p) => p.status === s).reduce((t, p) => t + p.valorMensal, 0),
  })),
};

export const proximasAcoes = emAberto()
  .filter((o) => o.dataProximaAcao)
  .sort((a, b) => (a.dataProximaAcao! < b.dataProximaAcao! ? -1 : 1));

export const atividadeRecente = [...atendimentos]
  .sort((a, b) => (a.data < b.data ? 1 : -1))
  .slice(0, 6);
