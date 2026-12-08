// Cadastros que alimentam os dropdowns do sistema.

export type MembroEquipe = {
  id: string;
  nome: string;
  email: string;
  papel: string;
  area: string;
  ativo: boolean;
};

export const equipe: MembroEquipe[] = [
  {
    id: "u-01",
    nome: "Jenne Soares",
    email: "jenne@jccapital.com.br",
    papel: "Associada",
    area: "Desenvolvimento comercial",
    ativo: true,
  },
  {
    id: "u-02",
    nome: "Jennifer Chen",
    email: "jennifer@jccapital.com.br",
    papel: "Diretora",
    area: "Originação e estruturação",
    ativo: true,
  },
  {
    id: "u-03",
    nome: "André Lima",
    email: "andre@jccapital.com.br",
    papel: "Associado",
    area: "Relacionamento e crédito",
    ativo: true,
  },
];

export type Parceiro = {
  id: string;
  nome: string;
  tipo: "Indicador" | "Parceiro" | "Fornecedor";
  area: string;
  contato: string;
  email: string;
  site: string;
  ativo: boolean;
};

export const parceiros: Parceiro[] = [
  {
    id: "pc-01",
    nome: "Wilmar",
    tipo: "Indicador",
    area: "Construção e incorporação",
    contato: "Wilmar",
    email: "",
    site: "",
    ativo: true,
  },
  {
    id: "pc-02",
    nome: "Wanaka Capital",
    tipo: "Parceiro",
    area: "Crédito e estruturação financeira",
    contato: "André Lima",
    email: "andre@wanakacapital.com.br",
    site: "wanakacapital.com.br",
    ativo: true,
  },
  {
    id: "pc-03",
    nome: "Branded Property Advisory (BPA)",
    tipo: "Parceiro",
    area: "Licenciamento de marcas e branded real estate",
    contato: "Internacional",
    email: "",
    site: "brandedpropertyadvisory.com",
    ativo: true,
  },
  {
    id: "pc-04",
    nome: "Horwath HTL",
    tipo: "Parceiro",
    area: "Hotelaria e hospitalidade",
    contato: "Jennifer Chen",
    email: "",
    site: "horwathhtl.com",
    ativo: true,
  },
  {
    id: "pc-05",
    nome: "Gráfica Prime",
    tipo: "Fornecedor",
    area: "Impressão de propostas e materiais",
    contato: "Atendimento",
    email: "contato@graficaprime.com.br",
    site: "",
    ativo: true,
  },
];

export const fontes = [
  "Indicação",
  "Relacionamento",
  "LinkedIn",
  "Prospecção",
  "Evento",
  "Instagram",
  "Outros",
];

export const papeis = ["Diretora", "Associada", "Associado", "Analista"] as const;

export const tiposParceiro = ["Indicador", "Parceiro", "Fornecedor"] as const;

export const segmentos = [
  "Construtora",
  "Incorporação",
  "Incorporação de alto padrão",
  "Crédito imobiliário",
  "Hotelaria",
  "Logística",
  "Investimentos",
  "Moda",
  "Arquitetura",
  "Mobiliário",
  "Agronegócio",
];
