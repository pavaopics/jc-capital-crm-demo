import Link from "next/link";
import { PageHead } from "@/components/ui";
import Parametros from "@/components/Parametros";
import { planos } from "@/lib/dados";

export default function PlanosPage() {
  return (
    <>
      <PageHead
        eyebrow="Cadastros · Parâmetros comerciais"
        titulo="Valores que alimentam as propostas."
        sub="Cada parâmetro pertence a um modelo de proposta. Valores, comissão, prazo e reuniões ficam aqui, não dentro do documento."
        acoes={
          <Link href="/modelos" className="btn btn--ghost btn--sm">
            Ver modelos
          </Link>
        }
      />
      <Parametros iniciais={planos} />
    </>
  );
}
