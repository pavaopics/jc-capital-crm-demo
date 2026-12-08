import Link from "next/link";
import { PageHead, Painel } from "@/components/ui";
import ListaAtendimentos from "@/components/ListaAtendimentos";
import { atendimentos } from "@/lib/dados";

export default function AtendimentosPage() {
  return (
    <>
      <PageHead
        eyebrow="Operação · Relacionamento"
        titulo="Atendimentos"
        sub="O que foi falado, com quem, o que ficou combinado e qual é o próximo passo. É daqui que saem as propostas."
        acoes={
          <Link href="/atendimentos/novo" className="btn btn--primary btn--sm">
            Registrar atendimento
          </Link>
        }
      />

      <div className="grid grid--4 mb-24">
        <div className="kpi" style={{ minHeight: 96 }}>
          <span className="kpi__label">Registros</span>
          <span className="kpi__value">{atendimentos.length}</span>
        </div>
        <div className="kpi" style={{ minHeight: 96 }}>
          <span className="kpi__label">Reuniões</span>
          <span className="kpi__value">
            {atendimentos.filter((a) => a.tipo === "Reunião").length}
          </span>
        </div>
        <div className="kpi" style={{ minHeight: 96 }}>
          <span className="kpi__label">Duração média</span>
          <span className="kpi__value">
            {Math.round(
              atendimentos.reduce((t, a) => t + a.duracao, 0) / atendimentos.length,
            )}{" "}
            <span className="tiny dim">min</span>
          </span>
        </div>
        <div className="kpi" style={{ minHeight: 96 }}>
          <span className="kpi__label">Com próximo passo</span>
          <span className="kpi__value">
            {atendimentos.filter((a) => a.proximosPassos).length}
          </span>
        </div>
      </div>

      <Painel titulo="Histórico" dica="mais recentes primeiro">
        <ListaAtendimentos lista={atendimentos} />
      </Painel>
    </>
  );
}
