import Link from "next/link";
import { PageHead, Painel } from "@/components/ui";
import Propostas, { type LinhaProposta } from "@/components/Propostas";
import { propostas, buscaOportunidade, money0, emAberto } from "@/lib/dados";
import { acharModelo } from "@/lib/modelos";

export default function PropostasPage() {
  const linhas: LinhaProposta[] = propostas.map((p) => {
    const op = buscaOportunidade(p.oportunidadeId);
    return {
      id: p.id,
      empresa: op?.empresa ?? "—",
      cliente: op?.cliente ?? "—",
      modeloId: p.modeloId,
      modeloNome: acharModelo(p.modeloId).nome,
      versao: p.versao,
      status: p.status,
      valorMensal: p.valorMensal,
      comissao: p.comissao,
      prazoMeses: p.prazoMeses,
      criadoEm: p.criadoEm,
      enviadaEm: p.enviadaEm,
    };
  });

  const semProposta = emAberto().filter(
    (o) => !propostas.some((p) => p.oportunidadeId === o.id),
  );

  return (
    <>
      <PageHead
        eyebrow="Operação · Documentos"
        titulo="Propostas"
        sub="Cada proposta é uma fotografia do negócio no momento em que foi gerada. Mudar o CRM depois não altera o documento enviado."
        acoes={
          <Link href="/modelos" className="btn btn--ghost btn--sm">
            Modelos
          </Link>
        }
      />

      <Propostas linhas={linhas} />

      <div className="grid grid--2 mt-24">
        <Painel titulo="Como a proposta nasce" dica="fluxo">
          <ol className="list">
            <li className="list__row">
              <span className="kpi__value gold tiny">01</span>
              <div className="list__body">
                <div className="list__title">O atendimento é registrado</div>
                <div className="list__meta">
                  Resumo, sinais, objeções e próximo passo ficam no histórico da oportunidade.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="kpi__value gold tiny">02</span>
              <div className="list__body">
                <div className="list__title">O modelo é escolhido</div>
                <div className="list__meta">
                  O modelo define seções, escopo e cláusulas. O parâmetro define valor, comissão e
                  prazo.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="kpi__value gold tiny">03</span>
              <div className="list__body">
                <div className="list__title">O texto é revisado e gerado</div>
                <div className="list__meta">
                  Saída em PDF para envio ao cliente. Cada geração cria uma versão numerada.
                </div>
              </div>
            </li>
          </ol>
        </Painel>

        <Painel titulo="Prontas para gerar" dica={`${semProposta.length} sem proposta`}>
          {semProposta.length ? (
            <ul className="list">
              {semProposta.slice(0, 6).map((o) => (
                <li className="list__row" key={o.id}>
                  <div className="list__body">
                    <Link href={`/oportunidades/${o.id}`} className="list__title">
                      {o.empresa}
                    </Link>
                    <div className="list__meta">
                      {o.cliente} · etapa {o.etapa}
                    </div>
                  </div>
                  <span className="list__right gold">{money0(o.valorMensal)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">Todas as oportunidades abertas já têm proposta.</div>
          )}
        </Painel>
      </div>
    </>
  );
}
