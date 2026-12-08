import type { ReactNode } from "react";

export type NomeIcone =
  | "painel"
  | "leads"
  | "oportunidades"
  | "atendimentos"
  | "propostas"
  | "indicadores"
  | "equipe"
  | "modelos"
  | "parametros"
  | "transcricao"
  | "seta";

const TRAÇOS: Record<NomeIcone, ReactNode> = {
  painel: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
    </>
  ),
  leads: (
    <>
      <circle cx="10" cy="8" r="3.4" />
      <path d="M3.5 20c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6" />
      <path d="M18.5 8.5v5M16 11h5" />
    </>
  ),
  oportunidades: (
    <>
      <path d="M3 4.5h18l-7 8.2V19l-4 1.8v-8.1z" />
    </>
  ),
  atendimentos: (
    <>
      <path d="M4 5.5h16v10.5H9.5L4 20z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </>
  ),
  propostas: (
    <>
      <path d="M6 3.5h7.5L18 8v12.5H6z" />
      <path d="M13.5 3.5V8H18" />
      <path d="M9 12h6M9 15.5h6" />
    </>
  ),
  indicadores: (
    <>
      <path d="M4 20h16" />
      <path d="M7 20v-6M12 20V8M17 20v-9" />
    </>
  ),
  equipe: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 5.6a3 3 0 010 5.3M17.5 14.8c2 .6 3.5 2.3 3.5 4.7" />
    </>
  ),
  modelos: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.2" />
      <path d="M3.5 9h17M9 9v10.5" />
    </>
  ),
  parametros: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <circle cx="9" cy="7" r="1.8" />
      <circle cx="15" cy="12" r="1.8" />
      <circle cx="7.5" cy="17" r="1.8" />
    </>
  ),
  transcricao: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0012 0" />
      <path d="M12 17v4M9 21h6" />
    </>
  ),
  seta: (
    <>
      <path d="M14.5 6L8.5 12l6 6" />
    </>
  ),
};

export default function Icone({
  nome,
  tamanho = 17,
}: {
  nome: NomeIcone;
  tamanho?: number;
}) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ flex: "0 0 auto" }}
    >
      {TRAÇOS[nome]}
    </svg>
  );
}
