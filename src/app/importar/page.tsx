import Link from "next/link";
import { PageHead, Painel, IconeUpload } from "@/components/ui";

export default function ImportarPage() {
  return (
    <>
      <PageHead
        eyebrow="Atendimentos · Transcrição"
        titulo="Importar transcrição"
        sub="Envie o áudio, a ata ou o texto da reunião para preencher o atendimento sem digitar tudo de novo."
        acoes={<span className="tag tag--dim">em breve</span>}
      />

      <div className="reserved mb-24">
        <div className="reserved__icon">
          <IconeUpload />
        </div>
        <div className="reserved__title">Arraste o áudio, a ata ou o texto da reunião</div>
        <p className="reserved__text">
          Formatos aceitos: .txt, .docx, .pdf, .mp3 e .m4a. O arquivo original fica guardado no
          histórico do atendimento, junto com a transcrição.
        </p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button className="btn btn--ghost btn--sm" disabled>
            Escolher arquivo
          </button>
          <button className="btn btn--primary btn--sm" disabled>
            Processar
          </button>
        </div>
      </div>

      <div className="steps mb-24">
        <div className="step">
          <div className="step__n">01</div>
          <div className="step__t">Enviar</div>
          <p className="step__d">
            O arquivo entra como anexo do atendimento, preservado sem edição.
          </p>
        </div>
        <div className="step">
          <div className="step__n">02</div>
          <div className="step__t">Extrair</div>
          <p className="step__d">
            Participantes, pauta, o que foi falado, sinais, objeções e próximos passos são
            identificados na conversa.
          </p>
        </div>
        <div className="step">
          <div className="step__n">03</div>
          <div className="step__t">Conferir e salvar</div>
          <p className="step__d">
            O texto chega no formulário de atendimento já preenchido. Você revisa, ajusta e
            confirma.
          </p>
        </div>
      </div>

      <div className="grid grid--2">
        <Painel titulo="O que é preenchido automaticamente" dica="destino no CRM">
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Extraído da conversa</th>
                  <th>Vai para</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Participantes</td>
                  <td className="dim">atendimento · participantes</td>
                </tr>
                <tr>
                  <td>Pauta</td>
                  <td className="dim">atendimento · pauta</td>
                </tr>
                <tr>
                  <td>O que foi falado</td>
                  <td className="dim">atendimento · resumo</td>
                </tr>
                <tr>
                  <td>Sinais e objeções</td>
                  <td className="dim">atendimento · sinais</td>
                </tr>
                <tr>
                  <td>Próximos passos e data</td>
                  <td className="dim">oportunidade · próxima ação</td>
                </tr>
                <tr>
                  <td>Etapa e temperatura</td>
                  <td className="dim">oportunidade · funil</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Painel>

        <Painel titulo="Como funciona a revisão" dica="nada entra sem confirmação">
          <ul className="list">
            <li className="list__row">
              <span className="tag tag--gold">01</span>
              <div className="list__body">
                <div className="list__title">O texto é uma sugestão</div>
                <div className="list__meta">
                  A transcrição preenche os campos, mas não altera nenhum registro sozinha.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">02</span>
              <div className="list__body">
                <div className="list__title">Você ajusta em cima do rascunho</div>
                <div className="list__meta">
                  Corrige nomes, corta o que não interessa e completa o que faltou.
                </div>
              </div>
            </li>
            <li className="list__row">
              <span className="tag tag--gold">03</span>
              <div className="list__body">
                <div className="list__title">O atendimento vira histórico</div>
                <div className="list__meta">
                  Só depois de salvar o registro entra na ficha da oportunidade.
                </div>
              </div>
            </li>
          </ul>
          <Link href="/atendimentos/novo" className="btn btn--ghost btn--sm mt-16">
            Ver o formulário de atendimento
          </Link>
        </Painel>
      </div>
    </>
  );
}
