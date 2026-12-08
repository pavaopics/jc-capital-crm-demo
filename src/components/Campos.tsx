"use client";

import { useState } from "react";
import {
  dataParaISO,
  dataParcial,
  documentoParcial,
  horaParcial,
  horaValida,
  isoParaInput,
  soDigitos,
  telefoneParcial,
} from "@/lib/formato";

/** Telefone com máscara. Guarda apenas dígitos. */
export function CampoTelefone({
  id,
  valor,
  onChange,
  placeholder = "(11) 99999-0000",
}: {
  id?: string;
  valor: string;
  onChange: (digitos: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      id={id}
      inputMode="tel"
      value={telefoneParcial(valor)}
      placeholder={placeholder}
      onChange={(e) => onChange(soDigitos(e.target.value).slice(0, 11))}
    />
  );
}

/** CPF ou CNPJ com máscara automática. Guarda apenas dígitos. */
export function CampoDocumento({
  id,
  valor,
  onChange,
  placeholder = "000.000.000-00 ou 00.000.000/0000-00",
}: {
  id?: string;
  valor: string;
  onChange: (digitos: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      id={id}
      inputMode="numeric"
      value={documentoParcial(valor)}
      placeholder={placeholder}
      onChange={(e) => onChange(soDigitos(e.target.value).slice(0, 14))}
    />
  );
}

/** Data dd/mm/aaaa. Recebe e devolve ISO; valida ao sair do campo. */
export function CampoData({
  id,
  valor,
  onChange,
  placeholder = "dd/mm/aaaa",
}: {
  id?: string;
  valor: string | null;
  onChange: (iso: string | null) => void;
  placeholder?: string;
}) {
  const [texto, setTexto] = useState(isoParaInput(valor));
  const [invalido, setInvalido] = useState(false);

  return (
    <div>
      <input
        id={id}
        inputMode="numeric"
        value={texto}
        placeholder={placeholder}
        aria-invalid={invalido}
        style={invalido ? { borderColor: "var(--danger)" } : undefined}
        onChange={(e) => {
          const t = dataParcial(e.target.value);
          setTexto(t);
          if (t.length === 10) {
            const iso = dataParaISO(t);
            setInvalido(!iso);
            if (iso) onChange(iso);
          } else {
            setInvalido(false);
            if (!t) onChange(null);
          }
        }}
        onBlur={() => {
          if (!texto) {
            setInvalido(false);
            onChange(null);
            return;
          }
          const iso = dataParaISO(texto);
          setInvalido(!iso);
        }}
      />
      {invalido ? (
        <span className="campo-erro">Data inválida. Use dd/mm/aaaa.</span>
      ) : null}
    </div>
  );
}

/** Hora 24h com máscara HH:MM. */
export function CampoHora({
  id,
  valor,
  onChange,
  placeholder = "hh:mm",
}: {
  id?: string;
  valor: string;
  onChange: (hora: string) => void;
  placeholder?: string;
}) {
  const [invalido, setInvalido] = useState(false);
  return (
    <div>
      <input
        id={id}
        inputMode="numeric"
        value={horaParcial(valor)}
        placeholder={placeholder}
        aria-invalid={invalido}
        style={invalido ? { borderColor: "var(--danger)" } : undefined}
        onChange={(e) => {
          const t = horaParcial(e.target.value);
          const ok = t.length === 5 ? horaValida(t) : !t;
          setInvalido(t.length === 5 && !ok);
          onChange(t);
        }}
        onBlur={() => setInvalido(valor.length > 0 && !horaValida(valor))}
      />
      {invalido ? <span className="campo-erro">Hora inválida. Use hh:mm.</span> : null}
    </div>
  );
}
