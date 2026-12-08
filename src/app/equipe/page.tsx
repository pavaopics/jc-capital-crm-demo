import { PageHead } from "@/components/ui";
import Cadastros from "@/components/Cadastros";

export default function EquipePage() {
  return (
    <>
      <PageHead
        eyebrow="Cadastros · Base do sistema"
        titulo="Equipe, parceiros e origens"
        sub="Tudo que aparece em dropdown no cadastro de leads nasce aqui. Sem nome duplicado e sem campo digitado à mão."
      />
      <Cadastros />
    </>
  );
}
