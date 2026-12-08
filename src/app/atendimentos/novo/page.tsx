import { Suspense } from "react";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import FormularioAtendimento from "@/components/FormularioAtendimento";

export default function NovoAtendimentoPage() {
  return (
    <>
      <div className="row mb-16">
        <Link href="/atendimentos" className="tiny dim">
          ← Atendimentos
        </Link>
      </div>
      <PageHead
        eyebrow="Registrar · Atendimento"
        titulo="Registrar o que foi falado"
        sub="Um registro por conversa. O objetivo é sair da reunião com contexto, objeção e próximo passo — não com anotação solta."
      />
      <Suspense fallback={<div className="empty">Carregando formulário…</div>}>
        <FormularioAtendimento />
      </Suspense>
    </>
  );
}
