import Link from "next/link";
import { PageHead } from "@/components/ui";
import Quadro from "@/components/Quadro";
import { oportunidades } from "@/lib/dados";

export default function OportunidadesPage() {
  return (
    <>
      <PageHead
        eyebrow="Operação · Funil comercial"
        titulo="Oportunidades"
        sub="Cada lead tem dono, origem, temperatura e etapa. A altura de cada faixa no funil do painel sai daqui."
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
      <Quadro lista={oportunidades} />
    </>
  );
}
