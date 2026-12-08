import Link from "next/link";
import { PageHead, Kpi, EtapaTag, Painel } from "@/components/ui";
import Funil from "@/components/Funil";
import {
  indicadores,
  proximasAcoes,
  atividadeRecente,
  money0,
  dataCurta,
  diasAte,
  propostas,
  buscaOportunidade,
  porEtapa,
} from "@/lib/dados";

function quando(iso: string | null) {
  const d = diasAte(iso);
  if (d === null) return { texto: "sem data", atraso: false };
  if (d < 0) return { texto: `${Math.abs(d)} d em atraso`, atraso: true };
  if (d === 0) return { texto: "hoje", atraso: false };
  if (d === 1) return { texto: "amanhã", atraso: false };
  return { texto: `em ${d} dias`, atraso: false };
}

export default function PainelPage() {
  const funil = indicadores.funil.filter((f) => f.chave !== "perdido");
  const emAtendimento = porEtapa("qualificado").length + porEtapa("reuniao").length;
  const abertas = propostas.filter((p) => p.status === "Rascunho" || p.status === "Enviada");
  const aguardando = propostas.filter((p) => p.status === "Enviada");

  return (
    <>
      <PageHead
        eyebrow="Painel · 07 de dezembro de 2026"
        titulo="Da entrada do lead à proposta enviada."
        sub="Visão do funil de atendimento, do que está parado e do que precisa de follow hoje."
        acoes={
          <>
            <Link href="/atendimentos/novo" className="btn btn--ghost btn--sm">
              Registrar atendimento
            </Link>
            <Link href="/leads" className="btn btn--primary btn--sm">
              Novo lead
            </Link>
          </>
        }
      />

      <div className="kpis">
        <Kpi
          rotulo="Leads no CRM"
          valor={String(indicadores.total)}
          rodape={
            <>
              <b>{indicadores.abertas}</b> em aberto
            </>
          }
        />
        <Kpi
          rotulo="Em atendimento"
          valor={String(emAtendimento)}
          rodape="qualificados e em reunião"
        />
        <Kpi
          rotulo="Propostas em aberto"
          valor={String(abertas.length)}
          destaque
          rodape={
            <>
              <b>{aguardando.length}</b> aguardando resposta
            </>
          }
        />
        <Kpi
          rotulo="Receita mensal"
          valor={money0(indicadores.receitaFechada)}
          rodape={
            <>
              <b>{indicadores.ganhas}</b> contratos assinados
            </>
          }
        />
      </div>

      <div className="grid grid--main">
        <div className="stack">
          <Painel
            titulo="Funil de atendimento"
            dica="cada faixa = leads parados naquela etapa hoje"
            acao={
              <Link href="/oportunidades" className="tag tag--gold">
                Abrir oportunidades
              </Link>
            }
          >
            <Funil dados={funil} />
          </Painel>

          <Painel
            titulo="Próximas ações"
            dica={`${proximasAcoes.length} agendadas`}
          >
            <ul className="list">
              {proximasAcoes.slice(0, 6).map((o) => {
                const q = quando(o.dataProximaAcao);
                return (
                  <li className="list__row" key={o.id}>
                    <div className="list__date">
                      <div className="list__day">{o.dataProximaAcao?.slice(8, 10)}</div>
                      <div className="list__month">dez</div>
                    </div>
                    <div className="list__body">
                      <Link href={`/oportunidades/${o.id}`} className="list__title">
                        {o.proximaAcao}
                      </Link>
                      <div className="list__meta">
                        {o.empresa} · {o.cliente} · {o.responsavel}
                      </div>
                    </div>
                    <div className="list__right">
                      <div className={`tiny ${q.atraso ? "overdue" : "dim"}`}>{q.texto}</div>
                      <div className="mt-8">
                        <EtapaTag etapa={o.etapa} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Painel>
        </div>

        <div className="stack">
          <Painel titulo="Movimento recente" dica="últimos contatos">
            <div className="timeline">
              {atividadeRecente.map((a) => {
                const op = buscaOportunidade(a.oportunidadeId);
                return (
                  <div className="tl-item tl-item--done" key={a.id}>
                    <div className="tl-head">
                      <span className="tl-title">{op?.empresa}</span>
                      <span className="tl-date">{dataCurta(a.data)}</span>
                    </div>
                    <div className="list__meta">
                      {a.tipo} · {a.autor}
                    </div>
                    <p className="tl-text">
                      {a.resumo.length > 120 ? a.resumo.slice(0, 120) + "…" : a.resumo}
                    </p>
                  </div>
                );
              })}
            </div>
            <Link href="/atendimentos" className="btn btn--ghost btn--sm mt-16">
              Ver todos
            </Link>
          </Painel>

          <Painel titulo="Propostas aguardando resposta" dica={`${aguardando.length} enviadas`}>
            <div className="list">
              {aguardando.slice(0, 5).map((p) => {
                const op = buscaOportunidade(p.oportunidadeId);
                const dias = Math.abs(diasAte(p.enviadaEm) ?? 0);
                return (
                  <div className="list__row" key={p.id}>
                    <div className="list__body">
                      <Link href={`/propostas/${p.id}`} className="list__title">
                        {op?.empresa}
                      </Link>
                      <div className="list__meta">
                        v{p.versao} · enviada {dataCurta(p.enviadaEm)}
                      </div>
                    </div>
                    <div className="list__right">
                      <div className="kcard__val">{money0(p.valorMensal)}</div>
                      <div className={`tiny ${dias > 7 ? "overdue" : "dim"}`}>{dias} dias</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Painel>
        </div>
      </div>
    </>
  );
}
