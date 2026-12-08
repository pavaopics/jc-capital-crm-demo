"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ETAPAS, money0, dataCurta, type Oportunidade } from "@/lib/dados";
import { EtapaTag, Temperatura, IconeBusca } from "@/components/ui";

type Modo = "funil" | "tabela";

export default function Quadro({ lista }: { lista: Oportunidade[] }) {
  const [busca, setBusca] = useState("");
  const [funil, setFunil] = useState("todos");
  const [responsavel, setResponsavel] = useState("todos");
  const [modo, setModo] = useState<Modo>("funil");

  const responsaveis = useMemo(
    () => [...new Set(lista.map((o) => o.responsavel))].sort(),
    [lista],
  );

  const filtradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return lista.filter((o) => {
      const casaBusca =
        !q ||
        `${o.empresa} ${o.cliente} ${o.segmento} ${o.fonte} ${o.observacoes}`
          .toLowerCase()
          .includes(q);
      const casaFunil = funil === "todos" || o.funil === funil;
      const casaResp = responsavel === "todos" || o.responsavel === responsavel;
      return casaBusca && casaFunil && casaResp;
    });
  }, [lista, busca, funil, responsavel]);

  const abertas = filtradas.filter((o) => o.etapa !== "ganho" && o.etapa !== "perdido");
  const colunas = ETAPAS.filter((e) => !["ganho", "perdido"].includes(e.chave));

  return (
    <>
      <div className="filters">
        <div className="search">
          <span className="dim"><IconeBusca /></span>
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar empresa, contato, segmento, origem…"
            aria-label="Buscar oportunidades"
          />
        </div>
        <select className="select" value={funil} onChange={(e) => setFunil(e.target.value)}>
          <option value="todos">Todos os funis</option>
          <option value="Representação">Representação</option>
          <option value="Consultoria">Consultoria</option>
        </select>
        <select
          className="select"
          value={responsavel}
          onChange={(e) => setResponsavel(e.target.value)}
        >
          <option value="todos">Todos os responsáveis</option>
          {responsaveis.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <div className="row">
          <button
            className={`btn btn--sm ${modo === "funil" ? "btn--primary" : "btn--ghost"}`}
            onClick={() => setModo("funil")}
          >
            Funil
          </button>
          <button
            className={`btn btn--sm ${modo === "tabela" ? "btn--primary" : "btn--ghost"}`}
            onClick={() => setModo("tabela")}
          >
            Tabela
          </button>
        </div>
      </div>

      <div className="row row--between mb-16">
        <span className="tiny dim">
          {filtradas.length} de {lista.length} oportunidades ·{" "}
          {money0(filtradas.reduce((t, o) => t + o.valorMensal, 0))} em jogo por mês
        </span>
        <span className="tiny dim">{abertas.length} em aberto</span>
      </div>

      {modo === "funil" ? (
        <div className="kanban">
          {colunas.map((col) => {
            const itens = filtradas.filter((o) => o.etapa === col.chave);
            const total = itens.reduce((t, o) => t + o.valorMensal, 0);
            return (
              <div className="kanban__col" key={col.chave}>
                <div className="kanban__head">
                  <span className="kanban__title">{col.rotulo}</span>
                  <span className="kanban__count">{itens.length}</span>
                </div>
                <div className="kanban__body">
                  {itens.map((o) => (
                    <Link href={`/oportunidades/${o.id}`} className="kcard" key={o.id}>
                      <div className="kcard__company">{o.empresa}</div>
                      <div className="kcard__client">{o.cliente}</div>
                      <div className="row mt-8">
                        <Temperatura valor={o.temperatura} />
                      </div>
                      <div className="kcard__foot">
                        <span>{dataCurta(o.dataProximaAcao)}</span>
                        <span className="kcard__val">{money0(o.valorMensal)}</span>
                      </div>
                    </Link>
                  ))}
                  {itens.length === 0 ? <div className="empty tiny">Nada aqui</div> : null}
                </div>
                <div
                  className="kanban__head"
                  style={{
                    marginTop: "auto",
                    borderTop: "1px solid var(--line-soft)",
                    borderBottom: 0,
                  }}
                >
                  <span className="tiny dim">total</span>
                  <span className="kcard__val tiny">{money0(total)}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Empresa / Contato</th>
                <th>Etapa</th>
                <th>Funil</th>
                <th>Origem</th>
                <th>Responsável</th>
                <th>Próxima ação</th>
                <th className="right">Valor mensal</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((o) => (
                <tr key={o.id} className="linha-clicavel">
                  <td>
                    <Link href={`/oportunidades/${o.id}`} className="rowlink cobre-linha">
                      <span className="cell-company">{o.empresa}</span>
                      <span className="cell-sub">
                        {o.cliente} · {o.segmento}
                      </span>
                    </Link>
                  </td>
                  <td>
                    <EtapaTag etapa={o.etapa} />
                  </td>
                  <td>{o.funil}</td>
                  <td>{o.fonte}</td>
                  <td>{o.responsavel}</td>
                  <td>
                    <span className="tiny">{o.proximaAcao}</span>
                    <span className="cell-sub"> {dataCurta(o.dataProximaAcao)}</span>
                  </td>
                  <td className="right gold">{money0(o.valorMensal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtradas.length === 0 ? <div className="empty">Nenhum resultado para esse filtro.</div> : null}
        </div>
      )}
    </>
  );
}
