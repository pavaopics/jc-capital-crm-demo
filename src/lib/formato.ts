// Regras únicas de formatação e leitura de campos.
// Dinheiro é sempre armazenado em centavos (inteiro). Documento, telefone e
// site são armazenados sem máscara e formatados apenas na exibição.

const MOEDA = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const MOEDA0 = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** Valor com centavos. Usar em contrato, proposta e recibo. */
export function money(centavos: number): string {
  return MOEDA.format((centavos || 0) / 100);
}

/** Valor sem centavos. Usar em painel, tabela e gráfico. */
export function money0(centavos: number): string {
  return MOEDA0.format((centavos || 0) / 100);
}

/** Valor editável, sem símbolo: "11.000,00". */
export function moneyInput(centavos: number): string {
  return ((centavos || 0) / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Lê valor digitado e devolve centavos.
 * Aceita "R$ 11.000,00", "11000", "11.000", "11000,50" e "11000.50".
 */
export function parseMoney(entrada: string | number): number {
  if (typeof entrada === "number") return Math.round(entrada * 100);
  const limpo = entrada.replace(/[^\d.,-]/g, "").trim();
  if (!limpo) return 0;
  const temVirgula = limpo.includes(",");
  let normalizado = limpo;
  if (temVirgula) {
    normalizado = limpo.replace(/\./g, "").replace(",", ".");
  } else if ((limpo.match(/\./g) || []).length > 0 && /\.\d{3}(\D|$)/.test(limpo)) {
    normalizado = limpo.replace(/\./g, "");
  }
  const valor = Number(normalizado);
  return Number.isFinite(valor) ? Math.round(valor * 100) : 0;
}

/** Percentual com vírgula e no máximo duas casas. */
export function pct(n: number): string {
  const texto = (Number.isFinite(n) ? n : 0)
    .toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 })
    .replace(/,00$/, "");
  return `${texto}%`;
}

/** Prazo em meses, sempre no singular ou plural correto. */
export function meses(n: number): string {
  const q = Math.trunc(n || 0);
  return q === 1 ? "1 mês" : `${q} meses`;
}

export function dataBR(iso: string | null): string {
  if (!iso) return "—";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export function dataCurta(iso: string | null): string {
  if (!iso) return "—";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a.slice(2)}`;
}

export function dataLonga(iso: string | null): string {
  if (!iso) return "—";
  const [a, m, d] = iso.split("-");
  const nomes = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  return `${Number(d)} ${nomes[Number(m) - 1]} ${a}`;
}

/** Telefone: guardar só dígitos, exibir (11) 99999-0000. */
export function telefone(digitos: string | null): string {
  if (!digitos) return "—";
  const d = digitos.replace(/\D/g, "");
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return digitos;
}

/** CNPJ ou CPF: guardar só dígitos, exibir com máscara. */
export function documento(valor: string | null): string {
  if (!valor) return "—";
  const d = valor.replace(/\D/g, "");
  if (d.length === 14) {
    return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  }
  if (d.length === 11) {
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  }
  return valor;
}

/** Site: guardar domínio sem protocolo, exibir como domínio. */
export function site(valor: string | null): string {
  if (!valor) return "—";
  return valor.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Apenas dígitos. Toda máscara parte daqui. */
export function soDigitos(valor: string | null | undefined): string {
  return (valor ?? "").replace(/\D/g, "");
}

/** Máscara progressiva de telefone enquanto digita. */
export function telefoneParcial(valor: string): string {
  const d = soDigitos(valor).slice(0, 11);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Máscara progressiva de CPF ou CNPJ, decidida pelo tamanho. */
export function documentoParcial(valor: string): string {
  const d = soDigitos(valor).slice(0, 14);
  if (!d) return "";
  if (d.length <= 11) {
    if (d.length <= 3) return d;
    if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
    if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  }
  const base = `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}`;
  return d.length > 12 ? `${base}-${d.slice(12)}` : base;
}

/** Máscara progressiva de data dd/mm/aaaa. */
export function dataParcial(valor: string): string {
  const d = soDigitos(valor).slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

/** Converte dd/mm/aaaa em ISO, recusando data inexistente. */
export function dataParaISO(valor: string): string | null {
  const d = soDigitos(valor);
  if (d.length !== 8) return null;
  const dia = Number(d.slice(0, 2));
  const mes = Number(d.slice(2, 4));
  const ano = Number(d.slice(4));
  if (ano < 1900 || ano > 2100) return null;
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  if (
    data.getUTCFullYear() !== ano ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCDate() !== dia
  ) {
    return null;
  }
  return `${String(ano).padStart(4, "0")}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

/** ISO para dd/mm/aaaa, para preencher o campo de edição. */
export function isoParaInput(iso: string | null): string {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export function emailValido(valor: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
}

/** Máscara progressiva de hora 24h. */
export function horaParcial(valor: string): string {
  const d = soDigitos(valor).slice(0, 4);
  return d.length <= 2 ? d : `${d.slice(0, 2)}:${d.slice(2)}`;
}

export function horaValida(valor: string): boolean {
  const m = valor.match(/^(\d{2}):(\d{2})$/);
  if (!m) return false;
  return Number(m[1]) < 24 && Number(m[2]) < 60;
}
