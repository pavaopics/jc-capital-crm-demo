"use client";

import { useEffect, useRef, useState } from "react";
import { moneyInput, parseMoney } from "@/lib/formato";

/**
 * Campo monetário único do sistema: mostra R$, exibe "11.000,00", aceita
 * digitação livre e devolve o valor em centavos.
 */
export default function CampoValor({
  id,
  valor,
  onChange,
  placeholder = "0,00",
}: {
  id?: string;
  valor: number;
  onChange: (centavos: number) => void;
  placeholder?: string;
}) {
  const [texto, setTexto] = useState(moneyInput(valor));
  const focado = useRef(false);

  useEffect(() => {
    if (!focado.current) setTexto(moneyInput(valor));
  }, [valor]);

  return (
    <div className="campo-mascarado">
      <span className="campo-mascarado__prefixo">R$</span>
      <input
        id={id}
        inputMode="decimal"
        value={texto}
        placeholder={placeholder}
        onFocus={() => {
          focado.current = true;
        }}
        onChange={(e) => {
          const t = e.target.value;
          setTexto(t);
          onChange(parseMoney(t));
        }}
        onBlur={() => {
          focado.current = false;
          const centavos = parseMoney(texto);
          setTexto(moneyInput(centavos));
          onChange(centavos);
        }}
      />
    </div>
  );
}
