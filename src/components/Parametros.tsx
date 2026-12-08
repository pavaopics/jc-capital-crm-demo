"use client";

import { useMemo, useState } from "react";
import { MODELOS, acharModelo } from "@/lib/modelos";
import { money0, pct, meses, type Plano } from "@/lib/dados";
import CampoValor from "@/components/CampoValor";

type Formulario = {
  id: string | null;
  nome: string;
  modeloId: string;
  mensalidade: number;
  consultoria: number;
  clube: number;
  comissao: number;
  prazo: number;
  reunioes: number;
  ativo: boolean;
};

function dePlano(p: Plano): Formulario {
  return {
    id: p.id,
    nome: p.nome,
    modeloId: p.modeloId,
    mensalidade: p.mensalidade,
    consultoria: p.consultoria,
    clube: p.clube,
    comissao: p.comissao,
    prazo: p.prazo,
    reunioes: p.reunioes,
    ativo: p.ativo,
  };
}

function formVazio(modeloId = "representacao"): Formulario {
  return {
    id: null,
    nome: "",
    modeloId,
    mensalidade: 0,
    consultoria: 0,
    clube: 0,
    comissao: 0,
    prazo: 6,
    reunioes: 4,
    ativo: true,
  };
}

const rotuloValor: Record<string, string> = {
  representacao: "Mensalidade",
  consultoria: "Mensalidade",
  branded: "Honorários do projeto",
  captacao: "Sem valor fixo",
  clube: "Adesão mensal",
  forum: "Cota por edição",
};

export default function Parametros({ iniciais }: { iniciais: Plano[] }) {
  const [lista, setLista] = useState<Plano[]>(iniciais);
  const [filtro, setFiltro] = useState("todos");
  const [form, setForm] = useState<Formulario>(dePlano(iniciais[0]));
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  const modelo = acharModelo(form.modeloId);
  const mostraValor = form.modeloId !== "captacao";
  const mostraComposicao = form.modeloId === "representacao";
  const mostraReunioes = ["representacao", "consultoria"].includes(form.modeloId);

  const visiveis = useMemo(
    () => lista.filter((p) => filtro === "todos" || p.modeloId === filtro),
    [lista, filtro],
  );

  const editar = (p: Plano) => {
    setForm(dePlano(p));
    setErro("");
    setAviso("");
  };

  const novo = () => {
    setForm(formVazio(filtro === "todos" ? "representacao" : filtro));
    setErro("");
    setAviso("");
  };

  const duplicar = () => {
    setForm({ ...form, id: null, nome: `${form.nome} (cópia)` });
    setAviso("Cópia pronta para ajustar. Salve para adicionar.");
  };

  const trocarModelo = (modeloId: string) => {
    setForm((f) => ({
      ...f,
      modeloId,
      comissao: ["captacao", "branded"].includes(modeloId) ? f.comissao || 5 : 0,
      reunioes: ["representacao", "consultoria"].includes(modeloId) ? f.reunioes || 4 : 0,
    }));
  };

  const salvar = () => {
    if (!form.nome.trim()) {
      setErro("Dê um nome ao parâmetro.");
      return;
    }
    const prazo = form.prazo;
    if (!Number.isFinite(prazo) || prazo < 1) {
      setErro("O prazo precisa ser de pelo menos 1 mês.");
      return;
    }

    const registro: Plano = {
      id: form.id ?? `pl-${Date.now()}`,
      nome: form.nome.trim(),
      modeloId: form.modeloId,
      mensalidade: form.mensalidade,
      consultoria: form.consultoria,
      clube: form.clube,
      comissao: form.comissao,
      prazo,
      reunioes: form.reunioes,
      ativo: form.ativo,
    };

    setLista((l) => (form.id ? l.map((p) => (p.id === form.id ? registro : p)) : [...l, registro]));
    setForm(dePlano(registro));
    setErro("");
    setAviso(form.id ? "Parâmetro atualizado." : "Parâmetro criado.");
  };

  const alternarAtivo = (p: Plano) => {
    setLista((l) => l.map((x) => (x.id === p.id ? { ...x, ativo: !x.ativo } : x)));
    setForm((f) => (f.id === p.id ? { ...f, ativo: !f.ativo } : f));
  };

  return (
    <>
      <div className="filters">
        <div className="row">
          <button
            className={`chip${filtro === "todos" ? " is-on" : ""}`}
            onClick={() => setFiltro("todos")}
          >
            Todos ({lista.length})
          </button>
          {MODELOS.map((m) => {
            const total = lista.filter((p) => p.modeloId === m.id).length;
            return (
              <button
                key={m.id}
                className={`chip${filtro === m.id ? " is-on" : ""}`}
                onClick={() => setFiltro(m.id)}
              >
                {m.nome} ({total})
              </button>
            );
          })}
        </div>
        <div style={{ marginLeft: "auto" }}>
          <button className="btn btn--primary btn--sm" onClick={novo}>
            Novo parâmetro
          </button>
        </div>
      </div>

      <div className="grid grid--main">
        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">Parâmetros</h2>
            <span className="panel__hint">{visiveis.length} cadastrados</span>
          </div>

          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Parâmetro</th>
                  <th>Modelo</th>
                  <th>Valor</th>
                  <th>Prazo</th>
                  <th>Situação</th>
                </tr>
              </thead>
              <tbody>
                {visiveis.map((p) => {
                  const m = acharModelo(p.modeloId);
                  return (
                    <tr
                      key={p.id}
                      className="linha-clicavel"
                      tabIndex={0}
                      onClick={() => editar(p)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") editar(p);
                      }}
                    >
                      <td>
                        <span className="cell-company">{p.nome}</span>
                        <span className="cell-sub">
                          {p.comissao ? `${pct(p.comissao)} de comissão` : "sem comissão"}
                          {p.reunioes ? ` · ${p.reunioes} reuniões/mês` : ""}
                        </span>
                      </td>
                      <td className="tiny">{m.nome}</td>
                      <td className="gold">{p.mensalidade ? money0(p.mensalidade) : "—"}</td>
                      <td>{meses(p.prazo)}</td>
                      <td>
                        <span className={p.ativo ? "tag tag--success" : "tag tag--dim"}>
                          {p.ativo ? "Ativo" : "Inativo"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {visiveis.length === 0 ? (
              <div className="empty">Nenhum parâmetro nesse modelo. Crie o primeiro.</div>
            ) : null}
          </div>
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">{form.id ? "Editar parâmetro" : "Novo parâmetro"}</h2>
            <span className="panel__hint">{modelo.nome}</span>
          </div>

          <div className="stack--sm stack">
            <div className="field">
              <label htmlFor="modelo">Modelo de proposta</label>
              <select
                id="modelo"
                value={form.modeloId}
                onChange={(e) => trocarModelo(e.target.value)}
              >
                {MODELOS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="nome">Nome do parâmetro</label>
              <input
                id="nome"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                placeholder="Ex.: Representação Comercial"
              />
            </div>

            {mostraValor ? (
              <div className="field">
                <label htmlFor="valor">{rotuloValor[form.modeloId] ?? "Valor"}</label>
                <CampoValor
                  id="valor"
                  valor={form.mensalidade}
                  onChange={(centavos) => setForm({ ...form, mensalidade: centavos })}
                />
              </div>
            ) : null}

            {mostraComposicao ? (
              <div className="form-grid" style={{ gap: 12 }}>
                <div className="field">
                  <label htmlFor="consultoria">Consultoria (mensal)</label>
                  <CampoValor
                    id="consultoria"
                    valor={form.consultoria}
                    onChange={(centavos) => setForm({ ...form, consultoria: centavos })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="clube">JC Business Club (mensal)</label>
                  <CampoValor
                    id="clube"
                    valor={form.clube}
                    onChange={(centavos) => setForm({ ...form, clube: centavos })}
                  />
                </div>
              </div>
            ) : null}

            <div className="form-grid" style={{ gap: 12 }}>
              <div className="field">
                <label htmlFor="comissao">Comissão de sucesso</label>
                <div className="campo-mascarado">
                  <input
                    id="comissao"
                    type="number"
                    min="0"
                    step="0.5"
                    value={form.comissao}
                    onChange={(e) =>
                      setForm({ ...form, comissao: Number(e.target.value) || 0 })
                    }
                  />
                  <span className="campo-mascarado__sufixo">%</span>
                </div>
              </div>
              <div className="field">
                <label htmlFor="prazo">Prazo (meses)</label>
                <input
                  id="prazo"
                  type="number"
                  min="1"
                  value={form.prazo}
                  onChange={(e) => setForm({ ...form, prazo: Number(e.target.value) || 0 })}
                />
              </div>
            </div>

            {mostraReunioes ? (
              <div className="field">
                <label htmlFor="reunioes">Reuniões por mês</label>
                <input
                  id="reunioes"
                  type="number"
                  min="0"
                  value={form.reunioes}
                  onChange={(e) => setForm({ ...form, reunioes: Number(e.target.value) || 0 })}
                />
              </div>
            ) : null}

            <div className="field">
              <label>Situação</label>
              <div className="chips">
                <button
                  type="button"
                  className={`chip${form.ativo ? " is-on" : ""}`}
                  onClick={() => setForm({ ...form, ativo: true })}
                >
                  Ativo
                </button>
                <button
                  type="button"
                  className={`chip${!form.ativo ? " is-on" : ""}`}
                  onClick={() => setForm({ ...form, ativo: false })}
                >
                  Inativo
                </button>
              </div>
            </div>

            <div className="alert" style={{ fontSize: "0.75rem" }}>
              Cobrança deste modelo: {modelo.cobranca}.
            </div>

            {erro ? (
              <div
                className="alert"
                style={{
                  borderColor: "var(--danger)",
                  background: "var(--danger-tint)",
                  color: "var(--danger)",
                }}
              >
                {erro}
              </div>
            ) : null}

            {aviso ? <div className="alert">{aviso}</div> : null}

            <div className="row mt-8">
              <button className="btn btn--primary btn--sm" onClick={salvar}>
                {form.id ? "Salvar alterações" : "Criar parâmetro"}
              </button>
              {form.id ? (
                <>
                  <button className="btn btn--ghost btn--sm" onClick={duplicar}>
                    Duplicar
                  </button>
                  <button
                    className="btn btn--ghost btn--sm"
                    onClick={() => {
                      const p = lista.find((x) => x.id === form.id);
                      if (p) alternarAtivo(p);
                    }}
                  >
                    {form.ativo ? "Desativar" : "Ativar"}
                  </button>
                </>
              ) : (
                <button className="btn btn--ghost btn--sm" onClick={() => setForm(formVazio())}>
                  Limpar
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
