import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, EtapaTag, Temperatura, Painel } from "@/components/ui";
import {
  oportunidades,
  buscaOportunidade,
  atendimentosDe,
  propostasDe,
  ETAPAS,
  money0,
  pct,
  meses,
  dataCurta,
  dataLonga,
  telefone,
  site,
} from "@/lib/dados";

export function generateStaticParams() {
  return oportunidades.map((o) => ({ id: o.id }));
}

export default async function OportunidadePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const op = buscaOportunidade(id);
  if (!op) notFound();

  const historico = atendimentosDe(op.id);
  const props = propostasDe(op.id);
  const indiceEtapa = ETAPAS.findIndex((e) => e.chave === op.etapa);

  return (
    <>
      <div className="row mb-16">
        <Link href="/oportunidades" className="tiny dim">
          ← Oportunidades
        </Link>
      </div>

      <PageHead
        eyebrow={`${op.segmento} · ${op.funil}`}
        titulo={op.empresa}
        sub={`${op.cliente} · ${op.tipo} · Responsável ${op.responsavel}`}
        acoes={
          <>
            <Link
              href={`/atendimentos/novo?oportunidade=${op.id}`}
              className="btn btn--ghost btn--sm"
            >
              Registrar atendimento
            </Link>
            <Link href={`/propostas?oportunidade=${op.id}`} className="btn btn--primary btn--sm">
              Gerar proposta
            </Link>
          </>
        }
      />

      <div className="panel mb-24" style={{ padding: "18px 22px" }}>
        <div className="row row--between">
          <span className="micro">Etapa atual</span>
          <div className="row">
            <EtapaTag etapa={op.etapa} />
            <Temperatura valor={op.temperatura} />
            <span className="tag tag--dim">{op.fonte}</span>
          </div>
        </div>
        <div className="row mt-16" style={{ gap: 6 }}>
          {ETAPAS.filter((e) => !["ganho", "perdido"].includes(e.chave)).map((e, i) => (
            <div key={e.chave} style={{ flex: 1 }}>
              <div
                style={{
                  height: 2,
                  background:
                    i <= indiceEtapa && indiceEtapa < 5 ? "var(--accent)" : "var(--line-soft)",
                }}
              />
              <div
                className="tiny mt-8"
                style={{ color: i === indiceEtapa ? "var(--accent-2)" : "var(--muted-2)" }}
              >
                {e.rotulo}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid--main">
        <div className="stack">
          <Painel titulo="Ficha do relacionamento" dica={`criado em ${dataCurta(op.criadoEm)}`}>
            <div className="facts">
              <div className="fact">
                <div className="fact__k">Contato</div>
                <div className="fact__v">{op.cliente}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Segmento</div>
                <div className="fact__v">{op.segmento}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Telefone</div>
                <div className="fact__v">{telefone(op.telefone)}</div>
              </div>
              <div className="fact">
                <div className="fact__k">E-mail</div>
                <div className="fact__v">{op.email || "—"}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Site</div>
                <div className="fact__v">{site(op.site)}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Origem</div>
                <div className="fact__v">{op.fonte}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Originador</div>
                <div className="fact__v">{op.originador}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Valor mensal</div>
                <div className="fact__v gold">{money0(op.valorMensal)}</div>
              </div>
              <div className="fact">
                <div className="fact__k">Próxima ação</div>
                <div className="fact__v">
                  {op.proximaAcao} · {dataCurta(op.dataProximaAcao)}
                </div>
              </div>
              <div className="fact">
                <div className="fact__k">Momento</div>
                <div className="fact__v">{op.momento}</div>
              </div>
            </div>

            {op.observacoes ? (
              <p className="quote mt-24">{op.observacoes}</p>
            ) : null}
          </Painel>

          <Painel
            titulo="Propostas"
            dica={`${props.length} registros`}
            acao={<span className="tag tag--dim">versionadas</span>}
          >
            {props.length ? (
              <div className="table-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Versão</th>
                      <th>Status</th>
                      <th>Mensal</th>
                      <th>Comissão</th>
                      <th>Prazo</th>
                      <th>Criada</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <Link href={`/propostas/${p.id}`} className="rowlink cell-strong">
                            v{p.versao}
                          </Link>
                        </td>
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
                        <td className="gold">{money0(p.valorMensal)}</td>
                        <td>{pct(p.comissao)}</td>
                        <td>{meses(p.prazoMeses)}</td>
                        <td>{dataCurta(p.criadoEm)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty">
                Nenhuma proposta ainda.{" "}
                <Link href={`/propostas?oportunidade=${op.id}`} className="gold">
                  Gerar a primeira
                </Link>
                .
              </div>
            )}
          </Painel>
        </div>

        <div className="stack">
          <Painel titulo="Histórico de atendimento" dica={`${historico.length} registros`}>
            {historico.length ? (
              <div className="timeline">
                {historico.map((a) => (
                  <div className="tl-item tl-item--done" key={a.id}>
                    <div className="tl-head">
                      <span className="tl-title">
                        {a.tipo} · {a.duracao} min
                      </span>
                      <span className="tl-date">{dataLonga(a.data)}</span>
                    </div>
                    <div className="list__meta">{a.participantes}</div>
                    <p className="tl-text">{a.resumo}</p>
                    <div className="row mt-8">
                      {a.sinais.map((s) => (
                        <span className="tag tag--dim" key={s}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="tiny dim mt-8">
                      Próximo passo: {a.proximosPassos} · {dataCurta(a.proximaData)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty">
                Sem atendimentos registrados.{" "}
                <Link href={`/atendimentos/novo?oportunidade=${op.id}`} className="gold">
                  Registrar o primeiro
                </Link>
                .
              </div>
            )}
          </Painel>
        </div>
      </div>
    </>
  );
}
