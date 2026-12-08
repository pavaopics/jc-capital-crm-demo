import { PageHead, Kpi, Barra, Painel } from "@/components/ui";
import { indicadores, money0, atendimentos, propostas, buscaOportunidade } from "@/lib/dados";

const CORES = ["var(--accent)", "var(--accent-2)", "var(--accent-4)", "var(--muted-2)"];

export default function IndicadoresPage() {
  const maiorFunil = Math.max(...indicadores.funil.map((f) => f.quantidade));
  const maiorFonte = Math.max(...indicadores.porFonte.map((f) => f.quantidade));
  const maiorSegmento = Math.max(...indicadores.porSegmento.map((f) => f.quantidade));
  const maiorOrigem = Math.max(...indicadores.porOriginador.map((f) => f.quantidade));

  const totalTemp = indicadores.porTemperatura.reduce((t, x) => t + x.quantidade, 0);
  let acumulado = 0;
  const fatias = indicadores.porTemperatura.map((t, i) => {
    const inicio = (acumulado / totalTemp) * 100;
    acumulado += t.quantidade;
    const fim = (acumulado / totalTemp) * 100;
    return { ...t, inicio, fim, cor: CORES[i % CORES.length] };
  });

  const gradiente = fatias
    .map((f) => `${f.cor} ${f.inicio}% ${f.fim}%`)
    .join(", ");

  return (
    <>
      <PageHead
        eyebrow="Análise · Inteligência comercial"
        titulo="O que os dados do CRM já dizem."
        sub="Tudo aqui sai das colunas que existem no Excel: origem, funil, temperatura, segmento, responsável, etapa, data e próxima ação."
      />

      <div className="kpis">
        <Kpi rotulo="Pipeline mensal" valor={money0(indicadores.pipeline)} destaque rodape={<><b>{indicadores.abertas}</b> em aberto</>} />
        <Kpi rotulo="Ticket médio mensal" valor={money0(indicadores.ticketMedio)} rodape="por oportunidade aberta" />
        <Kpi rotulo="Conversão em ganho" valor={`${indicadores.taxaConversao}%`} rodape="sobre qualificadas" />
        <Kpi rotulo="Ciclo médio" valor="34 d" rodape="da qualificação ao ganho" />
      </div>

      <div className="grid grid--2 mb-16">
        <Painel titulo="Funil por etapa" dica="quantidade e valor">
          <div className="bars">
            {indicadores.funil.map((f) => (
              <Barra
                key={f.chave}
                rotulo={f.rotulo}
                quantidade={f.quantidade}
                valor={money0(f.valor)}
                max={maiorFunil}
                suave={f.chave === "perdido"}
              />
            ))}
          </div>
        </Painel>

        <Painel titulo="De onde vêm as oportunidades" dica="por origem">
          <div className="bars">
            {indicadores.porFonte.map((f) => (
              <Barra
                key={f.rotulo}
                rotulo={f.rotulo}
                quantidade={f.quantidade}
                valor={money0(f.valor)}
                max={maiorFonte}
              />
            ))}
          </div>
        </Painel>
      </div>

      <div className="grid grid--3 mb-16">
        <Painel titulo="Segmentos" dica="por segmento">
          <div className="bars">
            {indicadores.porSegmento.slice(0, 7).map((s) => (
              <Barra
                key={s.rotulo}
                rotulo={s.rotulo}
                quantidade={s.quantidade}
                max={maiorSegmento}
                suave
              />
            ))}
          </div>
        </Painel>

        <Painel titulo="Temperatura" dica="por temperatura">
          <div className="row" style={{ gap: 26 }}>
            <div
              style={{
                width: 138,
                height: 138,
                borderRadius: "50%",
                background: `conic-gradient(${gradiente})`,
                display: "grid",
                placeItems: "center",
                flex: "0 0 auto",
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  background: "var(--surface)",
                  display: "grid",
                  placeItems: "center",
                  textAlign: "center",
                }}
              >
                <div>
                  <div className="kpi__value" style={{ fontSize: "1.6rem" }}>
                    {totalTemp}
                  </div>
                  <div className="tiny dim">leads</div>
                </div>
              </div>
            </div>
            <div className="stack--sm stack">
              {fatias.map((f) => (
                <div className="row" key={f.rotulo}>
                  <span style={{ width: 8, height: 8, background: f.cor, display: "inline-block" }} />
                  <span className="small">{f.rotulo}</span>
                  <span className="tiny dim">{f.quantidade}</span>
                </div>
              ))}
            </div>
          </div>
        </Painel>

        <Painel titulo="Propostas por status" dica="versão atual">
          <div className="bars">
            {indicadores.propostasPorStatus.map((p) => (
              <Barra
                key={p.rotulo}
                rotulo={p.rotulo}
                quantidade={p.quantidade}
                max={Math.max(...indicadores.propostasPorStatus.map((x) => x.quantidade))}
                suave={p.rotulo === "Recusada" || p.rotulo === "Rascunho"}
              />
            ))}
          </div>
        </Painel>
      </div>

      <div className="grid grid--2">
        <Painel titulo="Desempenho por originador" dica="quem gera o quê">
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Originador</th>
                  <th>Oportunidades</th>
                  <th>Pipeline</th>
                  <th>Ganhas</th>
                  <th>Reuniões</th>
                </tr>
              </thead>
              <tbody>
                {indicadores.porOriginador.map((o) => {
                  const ganhas = propostas.filter(
                    (p) =>
                      p.status === "Aceita" &&
                      buscaOportunidade(p.oportunidadeId)?.originador === o.rotulo,
                  ).length;
                  const reunioes = atendimentos.filter(
                    (a) =>
                      a.tipo === "Reunião" &&
                      buscaOportunidade(a.oportunidadeId)?.originador === o.rotulo,
                  ).length;
                  return (
                    <tr key={o.rotulo}>
                      <td className="cell-strong">{o.rotulo}</td>
                      <td>
                        <div className="row" style={{ gap: 8 }}>
                          <span>{o.quantidade}</span>
                          <div className="bar__track" style={{ width: 60 }}>
                            <div
                              className="bar__fill"
                              style={{ width: `${(o.quantidade / maiorOrigem) * 100}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="gold">{money0(o.valor)}</td>
                      <td>{ganhas}</td>
                      <td>{reunioes}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Painel>

        <Painel titulo="O que cada coluna permite medir" dica="o que cada uma responde">
          <ul className="list">
            <li className="list__row">
              <span className="tag tag--gold">Fonte</span>
              <div className="list__body">
                <div className="list__title">Qual canal traz negócio que fecha</div>
                <div className="list__meta">Indicação, LinkedIn, evento, prospecção — com taxa por origem.</div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Funil</span>
              <div className="list__body">
                <div className="list__title">Representação versus consultoria</div>
                <div className="list__meta">Ticket, ciclo e conversão separados por linha de serviço.</div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Temperatura</span>
              <div className="list__body">
                <div className="list__title">Se o esforço está no lugar certo</div>
                <div className="list__meta">Quentes sem proposta indicam gargalo de execução.</div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Data</span>
              <div className="list__body">
                <div className="list__title">Follow em atraso e ciclo de venda</div>
                <div className="list__meta">Aging por etapa e tempo parado em cada fase do funil.</div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">Segmento</span>
              <div className="list__body">
                <div className="list__title">Onde a rede da JC rende mais</div>
                <div className="list__meta">Concentração de portfólio e espaço para diversificar.</div>
              </div>
            </li>
          </ul>
        </Painel>
      </div>
    </>
  );
}
