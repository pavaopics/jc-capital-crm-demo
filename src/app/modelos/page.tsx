import Link from "next/link";
import { PageHead, Painel } from "@/components/ui";
import { MODELOS } from "@/lib/modelos";
import { propostas, buscaOportunidade } from "@/lib/dados";

export default function ModelosPage() {
  return (
    <>
      <PageHead
        eyebrow="Cadastros · Modelos"
        titulo="Modelos de proposta"
        sub="Cada frente da JC Capital tem estrutura, cláusulas e forma de cobrança próprias. O modelo define o documento; o cadastro define os valores."
        acoes={
          <Link href="/propostas" className="btn btn--ghost btn--sm">
            Ver propostas
          </Link>
        }
      />

      <div className="grid grid--3 mb-24">
        {MODELOS.map((m) => {
          const exemplo = propostas.find((p) => p.modeloId === m.id);
          const op = exemplo ? buscaOportunidade(exemplo.oportunidadeId) : undefined;
          const secoes = m.secoes.filter((s) => s.tipo !== "citacao").length;

          return (
            <section className="panel" key={m.id} style={{ display: "flex", flexDirection: "column" }}>
              <div className="micro">{m.linha.split("·")[0].trim()}</div>
              <h2 className="panel__title mt-8" style={{ fontSize: "1.15rem" }}>
                {m.nome}
              </h2>
              <p className="small muted mt-16" style={{ lineHeight: 1.6 }}>
                {m.resumo}
              </p>

              <div className="micro mt-16">Ideal para</div>
              <p className="tiny dim" style={{ lineHeight: 1.55 }}>
                {m.ideal}
              </p>

              <div
                className="row row--between mt-16"
                style={{ borderTop: "1px solid var(--line-soft)", paddingTop: 12 }}
              >
                <span className="tiny dim">{secoes} seções</span>
                <span className="tag tag--gold">{m.cobranca}</span>
              </div>

              <div className="mt-16">
                {exemplo ? (
                  <Link href={`/propostas/${exemplo.id}`} className="btn btn--ghost btn--sm">
                    Ver exemplo
                  </Link>
                ) : (
                  <span className="tiny dim">Sem exemplo gerado</span>
                )}
              </div>
              {op ? (
                <div className="tiny dim mt-8">
                  Exemplo: {op.empresa} · v{exemplo?.versao}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <div className="grid grid--2">
        <Painel titulo="Estrutura por modelo" dica="seções que entram no documento">
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Seções</th>
                  <th>Cobrança</th>
                  <th>Exemplo</th>
                </tr>
              </thead>
              <tbody>
                {MODELOS.map((m) => {
                  const exemplo = propostas.find((p) => p.modeloId === m.id);
                  return (
                    <tr key={m.id} className={exemplo ? "linha-clicavel" : ""}>
                      <td>
                        {exemplo ? (
                          <Link href={`/propostas/${exemplo.id}`} className="rowlink cobre-linha">
                            <span className="cell-company">{m.nome}</span>
                            <span className="cell-sub">{m.linha}</span>
                          </Link>
                        ) : (
                          <>
                            <span className="cell-company">{m.nome}</span>
                            <span className="cell-sub">{m.linha}</span>
                          </>
                        )}
                      </td>
                      <td>{m.secoes.filter((s) => s.tipo !== "citacao").length}</td>
                      <td className="tiny">{m.cobranca}</td>
                      <td className="tiny dim">{exemplo ? `v${exemplo.versao}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Painel>

        <Painel titulo="Como o modelo muda o documento" dica="mesma base, recortes diferentes">
          <ul className="list">
            <li className="list__row">
              <span className="tag tag--gold">Seções</span>
              <div className="list__body">
                <div className="list__title">Escopo e entregas mudam por completo</div>
                <div className="list__meta">
                  Representação fala de reuniões e pipeline. Branded fala de curadoria de marca e
                  licenciamento. Captação fala de material e roadshow.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Cobrança</span>
              <div className="list__body">
                <div className="list__title">Mensalidade, projeto, comissão ou adesão</div>
                <div className="list__meta">
                  O bloco de investimento é montado a partir da forma de cobrança do modelo, não de
                  texto fixo.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Cláusulas</span>
              <div className="list__body">
                <div className="list__title">Cada modelo traz as condições que fazem sentido</div>
                <div className="list__meta">
                  Exclusividade e preservação de comissão na captação; confidencialidade de marca no
                  branded; conduta e cancelamento no clube.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Assinatura</span>
              <div className="list__body">
                <div className="list__title">Mesmo aceite para todos</div>
                <div className="list__meta">
                  Identificação, assinaturas e data, para o documento valer como instrumento de
                  contratação.
                </div>
              </div>
            </li>
          </ul>
        </Painel>
      </div>
    </>
  );
}
