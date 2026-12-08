import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ padding: "80px 0", textAlign: "center" }}>
      <span className="eyebrow" style={{ justifyContent: "center" }}>
        Erro 404
      </span>
      <h1 className="page-title" style={{ marginTop: 18 }}>
        Esse registro não existe.
      </h1>
      <p className="page-sub" style={{ margin: "14px auto 0" }}>
        A oportunidade ou proposta que você tentou abrir não está na base de demonstração.
      </p>
      <Link href="/" className="btn btn--primary mt-32">
        Voltar ao painel
      </Link>
    </div>
  );
}
