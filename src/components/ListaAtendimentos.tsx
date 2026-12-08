"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buscaOportunidade, dataCurta, type Atendimento } from "@/lib/dados";
import { IconeBusca } from "@/components/ui";

const tipos = ["Todos", "Reunião", "Ligação", "Visita", "E-mail", "Evento"] as const;

export default function ListaAtendimentos({ lista }: { lista: Atendimento[] }) {
  const [tipo, setTipo] = useState<(typeof tipos)[number]>("Todos");
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return [...lista]
      .filter((a) => tipo === "Todos" || a.tipo === tipo)
      .filter((a) => {
        if (!q) return true;
        const op = buscaOportunidade(a.oportunidadeId);
        return `${a.resumo} ${a.participantes} ${a.pauta} ${op?.empresa ?? ""} ${op?.cliente ?? ""}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => (a.data < b.data ? 1 : -1));
  }, [lista, tipo, busca]);

  return (
    <>
      <div className="filters">
        <div className="search">
          <span className="dim"><IconeBusca /></span>
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar no que foi falado, participantes, empresa…"
            aria-label="Buscar atendimentos"
          />
        </div>
        <div className="row">
          {tipos.map((t) => (
            <button
              key={t}
              className={`chip${tipo === t ? " is-on" : ""}`}
              onClick={() => setTipo(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="stack--sm stack">
        {filtrados.map((a) => {
          const op = buscaOportunidade(a.oportunidadeId);
          return (
            <article className="panel" key={a.id} style={{ padding: 20 }}>
              <div className="row row--between">
                <div className="row">
                  <span className="tag tag--gold">{a.tipo}</span>
                  <Link href={`/oportunidades/${a.oportunidadeId}`} className="serif" style={{ fontSize: "1.15rem", color: "var(--ink)" }}>
                    {op?.empresa}
                  </Link>
                  <span className="tiny dim">{op?.cliente}</span>
                </div>
                <div className="row tiny dim">
                  <span>{dataCurta(a.data)}</span>
                  <span>·</span>
                  <span>{a.duracao} min</span>
                  <span>·</span>
                  <span>{a.autor}</span>
                </div>
              </div>

              <div className="micro mt-16">Pauta</div>
              <div className="small" style={{ color: "var(--ink-soft)" }}>
                {a.pauta}
              </div>

              <div className="micro mt-16">O que foi falado</div>
              <p className="tl-text" style={{ maxWidth: "none" }}>
                {a.resumo}
              </p>

              <div className="row mt-16 row--between">
                <div className="row">
                  {a.sinais.map((s) => (
                    <span className="tag tag--dim" key={s}>
                      {s}
                    </span>
                  ))}
                  {a.objecoes ? (
                    <span className="tag tag--danger">Objeção: {a.objecoes}</span>
                  ) : null}
                </div>
                <div className="tiny dim">
                  Entrou em {a.etapaAnterior} → saiu em {a.etapaNova}
                </div>
              </div>

              <div className="row row--between mt-16" style={{ borderTop: "1px solid var(--line-soft)", paddingTop: 12 }}>
                <span className="tiny">
                  <span className="dim">Próximo passo: </span>
                  {a.proximosPassos}
                </span>
                <span className="tiny gold">{dataCurta(a.proximaData)}</span>
              </div>
            </article>
          );
        })}
        {filtrados.length === 0 ? <div className="empty">Nenhum atendimento com esse filtro.</div> : null}
      </div>
    </>
  );
}
