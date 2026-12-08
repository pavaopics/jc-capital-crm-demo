"use client";

export default function BotaoImprimir() {
  return (
    <button className="btn btn--primary btn--sm" onClick={() => window.print()}>
      Imprimir / PDF
    </button>
  );
}
