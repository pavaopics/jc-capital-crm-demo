import type { ReactNode } from "react";

export function IconeBusca({ tamanho = 14 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconeUpload({ tamanho = 18 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 16V4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M7.5 8.5L12 4l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 15v3.5A1.5 1.5 0 005.5 20h13a1.5 1.5 0 001.5-1.5V15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}


export function PageHead({
  eyebrow,
  titulo,
  sub,
  acoes,
}: {
  eyebrow: string;
  titulo: string;
  sub?: string;
  acoes?: ReactNode;
}) {
  return (
    <div className="page-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="page-title">{titulo}</h1>
        {sub ? <p className="page-sub">{sub}</p> : null}
      </div>
      {acoes ? <div className="row">{acoes}</div> : null}
    </div>
  );
}

export function Kpi({
  rotulo,
  valor,
  rodape,
  destaque,
}: {
  rotulo: string;
  valor: string;
  rodape?: ReactNode;
  destaque?: boolean;
}) {
  return (
    <div className="kpi">
      <span className="kpi__label">{rotulo}</span>
      <span className={`kpi__value${destaque ? " kpi__value--gold" : ""}`}>{valor}</span>
      {rodape ? <span className="kpi__foot">{rodape}</span> : null}
    </div>
  );
}

export function Barra({
  rotulo,
  quantidade,
  valor,
  max,
  suave,
}: {
  rotulo: string;
  quantidade: number;
  valor?: string;
  max: number;
  suave?: boolean;
}) {
  const pct = max > 0 ? Math.max(2, Math.round((quantidade / max) * 100)) : 0;
  return (
    <div>
      <div className="bar__top">
        <span>{rotulo}</span>
        <span>
          {valor ? <b>{valor}</b> : null} <span className="dim">· {quantidade}</span>
        </span>
      </div>
      <div className="bar__track">
        <div className={`bar__fill${suave ? " bar__fill--dim" : ""}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function EtapaTag({ etapa }: { etapa: string }) {
  const mapa: Record<string, { rotulo: string; classe: string }> = {
    novo: { rotulo: "Novo", classe: "tag--dim" },
    qualificado: { rotulo: "Qualificado", classe: "" },
    reuniao: { rotulo: "Reunião", classe: "" },
    proposta: { rotulo: "Proposta", classe: "tag--gold" },
    negociacao: { rotulo: "Negociação", classe: "tag--gold" },
    ganho: { rotulo: "Ganho", classe: "tag--solid" },
    perdido: { rotulo: "Perdido", classe: "tag--danger" },
  };
  const t = mapa[etapa] ?? { rotulo: etapa, classe: "" };
  return <span className={`tag ${t.classe}`}>{t.rotulo}</span>;
}

export function Temperatura({ valor }: { valor: "Quente" | "Morno" | "Frio" }) {
  const cor =
    valor === "Quente" ? "var(--accent)" : valor === "Morno" ? "var(--accent-4)" : "var(--muted-2)";
  return (
    <span className="tag tag--dim" style={{ color: cor, borderColor: "rgba(244,241,234,.1)" }}>
      <span className="dot" />
      {valor}
    </span>
  );
}

export function Painel({
  titulo,
  dica,
  acao,
  children,
  flat,
}: {
  titulo: string;
  dica?: string;
  acao?: ReactNode;
  children: ReactNode;
  flat?: boolean;
}) {
  return (
    <section className={`panel${flat ? " panel--flat" : ""}`}>
      <div className="panel__head">
        <h2 className="panel__title">{titulo}</h2>
        <div className="row">
          {dica ? <span className="panel__hint">{dica}</span> : null}
          {acao}
        </div>
      </div>
      {children}
    </section>
  );
}
