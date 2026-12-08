"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { money0, dataCurta, pct, meses } from "@/lib/dados";

export type LinhaProposta = {
  id: string;
  empresa: string;
  cliente: string;
  modeloId: string;
  modeloNome: string;
  versao: number;
  status: "Rascunho" | "Enviada" | "Aceita" | "Recusada";
  valorMensal: number;
  comissao: number;
  prazoMeses: number;
  criadoEm: string;
  enviadaEm: string | null;
};

const STATUS = ["Rascunho", "Enviada", "Aceita", "Recusada"] as const;

const ORDENS = [
  { valor: "recentes", rotulo: "Mais recentes" },
  { valor: "antigas", rotulo: "Mais antigas" },
  { valor: "valor", rotulo: "Maior valor" },
  { valor: "empresa", rotulo: "Empresa (A–Z)" },
] as const;

export default function Propostas({ linhas }: { linhas: LinhaProposta[] }) {
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState<string>("todos");
  const [modelo, setModelo] = useState<string>("todos");
  const [ordem, setOrdem] = useState<string>("recentes");

  const modelos = useMemo(() => {
    const mapa = new Map<string, string>();
    linhas.forEach((l) => mapa.set(l.modeloId, l.modeloNome));
    return [...mapa.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [linhas]);

  const filtradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const resultado = linhas.filter((l) => {
      const casaBusca =
        !q ||
        `${l.empresa} ${l.cliente} ${l.modeloNome} ${l.id}`
          .toLowerCase()
          .includes(q);
      return (
        casaBusca &&
        (status === "todos" || l.status === status) &&
        (modelo === "todos" || l.modeloId === modelo)
      );
    });

    return resultado.sort((a, b) => {
      if (ordem === "valor") return b.valorMensal - a.valorMensal;
      if (ordem === "empresa") return a.empresa.localeCompare(b.empresa);
      if (ordem === "antigas") return a.criadoEm < b.criadoEm ? -1 : 1;
      return a.criadoEm < b.criadoEm ? 1 : -1;
    });
  }, [linhas, busca, status, modelo, ordem]);

  const total = (s: string) => linhas.filter((l) => l.status === s).length;
  const filtrando = busca.trim() !== "" || status !== "todos" || modelo !== "todos";

  function limpar() {
    setBusca("");
    setStatus("todos");
    setModelo("todos");
  }

  return (
    <>
      <div className="kpis kpis--5 mb-16">
        <button
          className={`kpi kpi--botao${status === "todos" ? " is-on" : ""}`}
          onClick={() => setStatus("todos")}
          aria-pressed={status === "todos"}
        >
          <span className="kpi__label">Todas</span>
          <span className="kpi__value">{linhas.length}</span>
          <span className="kpi__foot">documentos emitidos</span>
        </button>
        {STATUS.map((s) => (
          <button
            key={s}
            className={`kpi kpi--botao${status === s ? " is-on" : ""}`}
            onClick={() => setStatus(s)}
            aria-pressed={status === s}
          >
            <span className="kpi__label">
              {s === "Rascunho" ? "Rascunhos" : s === "Enviada" ? "Enviadas" : s === "Aceita" ? "Aceitas" : "Recusadas"}
            </span>
            <span className={`kpi__value${s === "Aceita" ? " kpi__value--gold" : ""}`}>
              {total(s)}
            </span>
            <span className="kpi__foot">
              {s === "Rascunho"
                ? "aguardando revisão"
                : s === "Enviada"
                  ? "em follow com o cliente"
                  : s === "Aceita"
                    ? "contratos fechados"
                    : "sem avanço"}
            </span>
          </button>
        ))}
      </div>

      <div className="filters">
        <div className="search">
          <span className="dim">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por empresa, contato, modelo ou referência…"
            aria-label="Buscar propostas"
          />
          {busca ? (
            <button className="limpar-campo" onClick={() => setBusca("")} aria-label="Limpar busca">
              ×
            </button>
          ) : null}
        </div>

        <select className="select" value={modelo} onChange={(e) => setModelo(e.target.value)}>
          <option value="todos">Todos os modelos</option>
          {modelos.map(([id, nome]) => (
            <option key={id} value={id}>
              {nome}
            </option>
          ))}
        </select>

        <select className="select" value={ordem} onChange={(e) => setOrdem(e.target.value)}>
          {ORDENS.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.rotulo}
            </option>
          ))}
        </select>

        {filtrando ? (
          <button className="link-acao" onClick={limpar}>
            Limpar filtros
          </button>
        ) : null}
      </div>

      <div className="row row--between mb-16">
        <span className="tiny dim">
          {filtradas.length} de {linhas.length} propostas
          {status !== "todos" ? ` · status ${status.toLowerCase()}` : ""}
          {modelo !== "todos" ? ` · ${modelos.find((m) => m[0] === modelo)?.[1]}` : ""}
        </span>
      </div>

      <section className="panel">
        <div className="panel__head">
          <h2 className="panel__title">Propostas</h2>
          <span className="panel__hint">clique na linha para abrir o documento</span>
        </div>

        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Empresa / Contato</th>
                <th>Modelo</th>
                <th>Versão</th>
                <th>Status</th>
                <th>Valor</th>
                <th>Comissão</th>
                <th>Prazo</th>
                <th>Criada</th>
                <th>Enviada</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((p) => (
                <tr key={p.id} className="linha-clicavel">
                  <td>
                    <Link href={`/propostas/${p.id}`} className="rowlink cobre-linha">
                      <span className="cell-company">{p.empresa}</span>
                      <span className="cell-sub">{p.cliente}</span>
                    </Link>
                  </td>
                  <td className="tiny">{p.modeloNome}</td>
                  <td className="cell-strong">v{p.versao}</td>
                  <td>
                    <span
                      className={`tag ${
                        p.status === "Aceita"
                          ? "tag--solid"
                          : p.status === "Enviada"
                            ? "tag--gold"
                            : p.status === "Recusada"
                              ? "tag--danger"
                              : "tag--dim"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="gold">{p.valorMensal ? money0(p.valorMensal) : "—"}</td>
                  <td>{p.comissao ? pct(p.comissao) : "—"}</td>
                  <td>{meses(p.prazoMeses)}</td>
                  <td>{dataCurta(p.criadoEm)}</td>
                  <td>{dataCurta(p.enviadaEm)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtradas.length === 0 ? (
            <div className="empty">
              Nenhuma proposta com esses filtros.{" "}
              <button className="link-acao" onClick={limpar}>
                Limpar e ver todas
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
