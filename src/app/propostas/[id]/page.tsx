import Link from "next/link";
import { notFound } from "next/navigation";
import { propostas, buscaOportunidade, planos, money, dataLonga, documento } from "@/lib/dados";
import { acharModelo } from "@/lib/modelos";
import BotaoImprimir from "@/components/BotaoImprimir";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const JC = {
  razaoSocial: "JC Intermediação de Negócios LTDA",
  cnpj: "17931035000147",
  banco: "Banco BTG Pactual (208)",
  agencia: "0050",
  conta: "227989-5",
};

const PAGAMENTO_PADRAO =
  "A primeira parcela na assinatura da proposta e as demais até o 5º dia útil de cada mês subsequente, em moeda corrente nacional, por transferência bancária.";

function substituir(texto: string, dados: Record<string, string>) {
  return texto.replace(/\{\{(\w+)\}\}/g, (_, chave: string) => dados[chave] ?? "");
}

export function generateStaticParams() {
  return propostas.map((p) => ({ id: p.id }));
}

export default async function PropostaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const proposta = propostas.find((p) => p.id === id);
  if (!proposta) notFound();

  const op = buscaOportunidade(proposta.oportunidadeId);
  if (!op) notFound();

  const modelo = acharModelo(proposta.modeloId);
  const plano = planos.find((p) => p.modeloId === modelo.id) ?? planos[0];

  const ehRepresentacao = modelo.id === "representacao";
  const contratante = op.razaoSocial ?? op.empresa;

  const dados: Record<string, string> = {
    cliente: op.cliente,
    empresa: op.empresa,
    contratante,
    sede: op.endereco ? `, com sede em ${op.endereco}` : "",
    cnpj: op.cnpj ? `, CNPJ ${op.cnpj}` : "",
    valor: money(proposta.valorMensal),
    consultoria: money(
      ehRepresentacao ? Math.max(proposta.valorMensal - plano.clube, 0) : proposta.valorMensal,
    ),
    clube: money(ehRepresentacao ? plano.clube : 0),
    comissao: String(proposta.comissao),
    prazo: String(proposta.prazoMeses),
    reunioes: String(ehRepresentacao ? plano.reunioes : 4),
    pagamento: PAGAMENTO_PADRAO,
    banco: `${JC.razaoSocial}, CNPJ ${documento(JC.cnpj)}. Conta corrente ${JC.conta}, agência ${JC.agencia}, no ${JC.banco}, de titularidade da JC Capital.`,
  };

  const [ano, mes] = proposta.criadoEm.split("-");
  const referencia = `PCA${100 + (Number(op.codigo) || 0)}.${mes}.${ano}`;

  let numero = 0;

  return (
    <>
      <div className="row row--between mb-24 no-print">
        <div className="row">
          <Link href="/propostas" className="tiny dim">
            ← Propostas
          </Link>
          <span className="tag tag--gold">{modelo.nome}</span>
          <span className="tag tag--dim">v{proposta.versao}</span>
          <span className="tag tag--dim">{proposta.status}</span>
        </div>
        <div className="row">
          <Link href="/modelos" className="btn btn--ghost btn--sm">
            Trocar modelo
          </Link>
          <BotaoImprimir />
        </div>
      </div>

      <article className="doc">
        <div className="doc__cover">
          <div className="row row--between" style={{ alignItems: "flex-start" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BASE}/images/logo.png`} alt="JC Capital" className="doc__logo logo-dark" />
            <div style={{ textAlign: "right" }}>
              <div className="doc__cover-eyebrow">Proposta comercial</div>
              <div className="tiny dim mt-8">REF. {referencia}</div>
            </div>
          </div>

          <div>
            <div className="doc__cover-eyebrow">{modelo.linha}</div>
            <h2 className="doc__cover-title">
              Mais do que ampliar contatos, transformar relacionamentos estratégicos em
              oportunidades de negócio.
            </h2>
          </div>

          <div className="doc__cover-meta">
            <div>
              <span>Cliente</span>
              <strong>{op.cliente}</strong>
            </div>
            <div>
              <span>Empresa</span>
              <strong>{op.empresa}</strong>
            </div>
            <div>
              <span>Consultoria</span>
              <strong>JC Capital</strong>
            </div>
            <div>
              <span>Data</span>
              <strong>{dataLonga(proposta.criadoEm)}</strong>
            </div>
          </div>
        </div>

        <div className="doc__body">
          {modelo.secoes.map((bloco, i) => {
            if (bloco.tipo === "citacao") {
              return (
                <blockquote className="doc__citacao" key={i}>
                  {substituir(bloco.texto, dados)}
                </blockquote>
              );
            }

            numero += 1;
            const n = String(numero).padStart(2, "0");

            if (bloco.tipo === "texto") {
              return (
                <section key={i}>
                  <span className="eyebrow" style={{ marginTop: numero === 1 ? 0 : 32, display: "inline-flex" }}>
                    {n}
                  </span>
                  <h3>{bloco.titulo}</h3>
                  {bloco.paragrafos.map((p, j) => (
                    <p key={j}>{substituir(p, dados)}</p>
                  ))}
                </section>
              );
            }

            if (bloco.tipo === "lista") {
              return (
                <section key={i}>
                  <span className="eyebrow" style={{ marginTop: 32, display: "inline-flex" }}>
                    {n}
                  </span>
                  <h3>{bloco.titulo}</h3>
                  <ul className="doc-list">
                    {bloco.itens.map((item) => (
                      <li key={item.rotulo}>
                        <b>{item.rotulo}</b>
                        <span>{substituir(item.texto, dados)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            }

            if (bloco.tipo === "investimento") {
              return (
                <section key={i}>
                  <span className="eyebrow" style={{ marginTop: 32, display: "inline-flex" }}>
                    {n}
                  </span>
                  <h3>{substituir(bloco.destaque, dados)}</h3>
                  <ul className="doc-list">
                    {bloco.itens.map((item) => (
                      <li key={item.rotulo}>
                        <b>{item.rotulo}</b>
                        <span>{substituir(item.texto, dados)}</span>
                      </li>
                    ))}
                  </ul>
                  {bloco.pagamento ? <p className="mt-16">{substituir(bloco.pagamento, dados)}</p> : null}
                  {bloco.nota ? <p className="form-note">{substituir(bloco.nota, dados)}</p> : null}
                </section>
              );
            }

            if (bloco.tipo === "clausulas") {
              return (
                <section key={i}>
                  <span className="eyebrow" style={{ marginTop: 32, display: "inline-flex" }}>
                    {n}
                  </span>
                  <h3>{bloco.titulo}</h3>
                  {bloco.itens.map((item) => (
                    <div className="doc-clause" key={item.rotulo}>
                      <h4>{item.rotulo}</h4>
                      <p>{substituir(item.texto, dados)}</p>
                    </div>
                  ))}
                </section>
              );
            }

            if (bloco.tipo === "prazo") {
              return (
                <section key={i}>
                  <span className="eyebrow" style={{ marginTop: 32, display: "inline-flex" }}>
                    {n}
                  </span>
                  <h3>{bloco.titulo}</h3>
                  {bloco.paragrafos.map((p, j) => (
                    <p key={j}>{substituir(p, dados)}</p>
                  ))}
                </section>
              );
            }

            return (
              <section key={i}>
                <span className="eyebrow" style={{ marginTop: 32, display: "inline-flex" }}>
                  {n}
                </span>
                <h3>{bloco.titulo}</h3>
                {bloco.paragrafos.map((p, j) => (
                  <p key={j}>{substituir(p, dados)}</p>
                ))}

                <div className="doc__assinaturas">
                  <div className="doc__assinatura">
                    <b>JC CAPITAL</b>
                    <span>Jennifer Chen · Diretora</span>
                  </div>
                  <div className="doc__assinatura">
                    <b>JC CAPITAL</b>
                    <span>Jenne Soares · Associada</span>
                  </div>
                  <div className="doc__assinatura">
                    <b>{op.empresa}</b>
                    <span>Representante legal</span>
                  </div>
                  <div className="doc__assinatura">
                    <b>CPF</b>
                    <span>_____________________</span>
                  </div>
                </div>

                <p className="doc__rodape">
                  Data do aceite: ____ / ____ / ______ &nbsp;·&nbsp; JC Capital — Conectando
                  oportunidades. Desenvolvendo negócios.
                </p>
              </section>
            );
          })}
        </div>
      </article>
    </>
  );
}
