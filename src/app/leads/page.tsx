import { PageHead } from "@/components/ui";
import Leads from "@/components/Leads";
import { oportunidades } from "@/lib/dados";

export default function LeadsPage() {
  return (
    <>
      <PageHead
        eyebrow="Operação · Base comercial"
        titulo="Leads"
        sub="Busque, cadastre e atualize a base. É daqui que o funil e as propostas se alimentam."
      />
      <Leads iniciais={oportunidades} />
    </>
  );
}
