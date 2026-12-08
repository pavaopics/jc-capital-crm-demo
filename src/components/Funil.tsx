import { money0 } from "@/lib/formato";

type EtapaFunil = {
  rotulo: string;
  quantidade: number;
  valor: number;
};

/**
 * Funil horizontal curvo: a altura de cada etapa é proporcional à quantidade
 * de leads, e as curvas fazem cada faixa influenciar a vizinha. Nome, quantidade
 * e valor ficam dentro do próprio segmento.
 */
export default function Funil({ dados }: { dados: EtapaFunil[] }) {
  const LARGURA = 1000;
  const ROTULO = 46;
  const BANDA = 190;
  const ALTURA = ROTULO + BANDA + 14;
  const MIN = 76;
  const MAX = BANDA;
  const centro = ROTULO + BANDA / 2;
  const faixa = LARGURA / dados.length;
  const maximo = Math.max(...dados.map((d) => d.quantidade), 1);

  const alturaDe = (q: number) => MIN + (q / maximo) * (MAX - MIN);

  const alturas = dados.map((d) => alturaDe(d.quantidade));

  const segmentos = dados.map((d, i) => {
    const x1 = i * faixa;
    const x2 = (i + 1) * faixa;
    const dx = x2 - x1;
    const hL = alturas[i];
    const hR = alturas[Math.min(i + 1, alturas.length - 1)];
    const c1 = x1 + dx * 0.45;
    const c2 = x2 - dx * 0.45;

    const path = [
      `M ${x1} ${centro - hL / 2}`,
      `C ${c1} ${centro - hL / 2}, ${c2} ${centro - hR / 2}, ${x2} ${centro - hR / 2}`,
      `L ${x2} ${centro + hR / 2}`,
      `C ${c2} ${centro + hR / 2}, ${c1} ${centro + hL / 2}, ${x1} ${centro + hL / 2}`,
      "Z",
    ].join(" ");

    return { ...d, x1, x2, hL, path, i };
  });

  return (
    <svg
      className="funnel"
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      role="img"
      aria-label={`Funil de atendimento. ${dados
        .map((d) => `${d.rotulo}: ${d.quantidade} leads`)}`}
      style={{ marginTop: 4 }}
    >
      {segmentos.map((s) => {
        const cx = s.x1 + (s.x2 - s.x1) / 2;
        return (
          <g key={s.rotulo}>
            <path
              d={s.path}
              fill="var(--accent)"
              fillOpacity={0.14 + (s.i / Math.max(dados.length - 1, 1)) * 0.22}
              stroke="var(--accent-2)"
              strokeOpacity="0.22"
              strokeWidth="0.6"
            />

            <text
              x={cx}
              y={14}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="1.5"
              fill="var(--ink-soft)"
            >
              {s.rotulo.toUpperCase()}
            </text>

            <text
              x={cx}
              y={31}
              textAnchor="middle"
              fontSize="10"
              fill="var(--muted)"
            >
              {money0(s.valor)}
            </text>

            <text
              x={cx}
              y={centro}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="21"
              fontWeight="600"
              fill="var(--accent-3)"
            >
              {s.quantidade}
            </text>
          </g>
        );
      })}

      {Array.from({ length: dados.length + 1 }).map((_, i) => (
        <line
          key={`div-${i}`}
          x1={i * faixa}
          y1={2}
          x2={i * faixa}
          y2={ALTURA - 2}
          stroke="var(--accent-4)"
          strokeOpacity="0.34"
          strokeWidth="0.7"
        />
      ))}
    </svg>
  );
}
