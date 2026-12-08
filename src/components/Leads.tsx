"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EtapaTag, Temperatura } from "@/components/ui";
import CampoValor from "@/components/CampoValor";
import { CampoData, CampoDocumento, CampoTelefone } from "@/components/Campos";
import { equipe, fontes, segmentos } from "@/lib/cadastros";
import { ETAPAS, money0, emailValido, type Etapa, type Oportunidade } from "@/lib/dados";

type Lead = {
  id: string;
  empresa: string;
  contato: string;
  email: string;
  telefone: string;
  cnpj: string;
  segmento: string;
  funil: "Representação" | "Consultoria";
  fonte: string;
  temperatura: "Quente" | "Morno" | "Frio";
  etapa: Etapa;
  responsavel: string;
  originador: string;
  valorMensal: number;
  proximaAcao: string;
  dataProximaAcao: string;
  observacoes: string;
};

function deOportunidade(o: Oportunidade): Lead {
  return {
    id: o.id,
    empresa: o.empresa,
    contato: o.cliente,
    email: o.email,
    telefone: o.telefone,
    cnpj: o.cnpj ?? "",
    segmento: o.segmento,
    funil: o.funil,
    fonte: o.fonte,
    temperatura: o.temperatura,
    etapa: o.etapa,
    responsavel: o.responsavel,
    originador: o.originador,
    valorMensal: o.valorMensal,
    proximaAcao: o.proximaAcao,
    dataProximaAcao: o.dataProximaAcao ?? "",
    observacoes: o.observacoes,
  };
}

function vazio(modelo: Lead | null): Lead {
  return {
    id: "",
    empresa: "",
    contato: "",
    email: "",
    telefone: "",
    cnpj: "",
    segmento: segmentos[0],
    funil: modelo?.funil ?? "Representação",
    fonte: modelo?.fonte ?? fontes[0],
    temperatura: "Quente",
    etapa: "novo",
    responsavel: modelo?.responsavel ?? equipe[0].nome,
    originador: modelo?.originador ?? equipe[0].nome,
    valorMensal: 0,
    proximaAcao: "",
    dataProximaAcao: "",
    observacoes: "",
  };
}

const TEMPERATURAS = ["Quente", "Morno", "Frio"] as const;

export default function Leads({ iniciais }: { iniciais: Oportunidade[] }) {
  const [lista, setLista] = useState<Lead[]>(iniciais.map(deOportunidade));
  const [busca, setBusca] = useState("");
  const [etapa, setEtapa] = useState("todas");
  const [temperatura, setTemperatura] = useState("todas");
  const [funil, setFunil] = useState("todos");
  const [form, setForm] = useState<Lead>(vazio(null));
  const [editando, setEditando] = useState(false);
  const [confirmando, setConfirmando] = useState<string | null>(null);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return lista.filter((l) => {
      const casaBusca =
        !q ||
        `${l.empresa} ${l.contato} ${l.email} ${l.segmento} ${l.fonte}`
          .toLowerCase()
          .includes(q);
      return (
        casaBusca &&
        (etapa === "todas" || l.etapa === etapa) &&
        (temperatura === "todas" || l.temperatura === temperatura) &&
        (funil === "todos" || l.funil === funil)
      );
    });
  }, [lista, busca, etapa, temperatura, funil]);

  const atualizar = <K extends keyof Lead>(campo: K, valor: Lead[K]) =>
    setForm((f) => ({ ...f, [campo]: valor }));

  const novo = () => {
    setConfirmando(null);
    setForm(vazio(null));
    setEditando(true);
    setErro("");
    setAviso("");
  };

  const editar = (l: Lead) => {
    setConfirmando(null);
    setForm({ ...l });
    setEditando(true);
    setErro("");
    setAviso("");
  };

  const salvar = () => {
    if (!form.empresa.trim() || !form.contato.trim()) {
      setErro("Empresa e contato são obrigatórios.");
      return;
    }
    if (form.email && !emailValido(form.email)) {
      setErro("E-mail inválido. Confira o endereço.");
      return;
    }
    if (form.id) {
      setLista((l) => l.map((x) => (x.id === form.id ? form : x)));
      setAviso("Lead atualizado.");
    } else {
      setLista((l) => [...l, { ...form, id: `lead-${Date.now()}` }]);
      setAviso("Lead cadastrado.");
    }
    setEditando(false);
    setErro("");
  };

  const excluir = (id: string) => {
    setLista((l) => l.filter((x) => x.id !== id));
    setConfirmando(null);
    if (form.id === id) {
      setForm(vazio(null));
      setEditando(false);
    }
    setAviso("Lead excluído.");
  };

  return (
    <>
      <div className="filters">
        <div className="search">
          <span className="dim">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por empresa, contato, e-mail, segmento ou origem…"
            aria-label="Buscar leads"
          />
        </div>
        <select className="select" value={etapa} onChange={(e) => setEtapa(e.target.value)}>
          <option value="todas">Todas as etapas</option>
          {ETAPAS.map((e) => (
            <option key={e.chave} value={e.chave}>
              {e.rotulo}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={temperatura}
          onChange={(e) => setTemperatura(e.target.value)}
        >
          <option value="todas">Todas as temperaturas</option>
          {TEMPERATURAS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select className="select" value={funil} onChange={(e) => setFunil(e.target.value)}>
          <option value="todos">Todos os funis</option>
          <option value="Representação">Representação</option>
          <option value="Consultoria">Consultoria</option>
        </select>
        <button className="btn btn--primary btn--sm" onClick={novo}>
          Novo lead
        </button>
      </div>

      <div className="row row--between mb-16">
        <span className="tiny dim">
          {filtrados.length} de {lista.length} leads ·{" "}
          {money0(filtrados.reduce((t, l) => t + l.valorMensal, 0))} por mês
        </span>
      </div>

      {aviso ? <div className="alert mb-16">{aviso}</div> : null}

      <div className="grid grid--main">
        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">Base de leads</h2>
            <span className="panel__hint">clique em editar para abrir o cadastro</span>
          </div>

          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Empresa / Contato</th>
                  <th>Etapa</th>
                  <th>Origem</th>
                  <th>Temperatura</th>
                  <th>Responsável</th>
                  <th className="right">Valor mensal</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((l) => (
                  <tr key={l.id}>
                    <td>
                      {l.id.startsWith("op-") ? (
                        <Link href={`/oportunidades/${l.id}`} className="rowlink">
                          <span className="cell-company">{l.empresa}</span>
                          <span className="cell-sub">
                            {l.contato} · {l.segmento}
                          </span>
                        </Link>
                      ) : (
                        <>
                          <span className="cell-company">{l.empresa}</span>
                          <span className="cell-sub">
                            {l.contato} · {l.segmento}
                          </span>
                        </>
                      )}
                    </td>
                    <td>
                      <EtapaTag etapa={l.etapa} />
                    </td>
                    <td className="tiny">{l.fonte}</td>
                    <td>
                      <Temperatura valor={l.temperatura} />
                    </td>
                    <td className="tiny">{l.responsavel}</td>
                    <td className="right gold">{money0(l.valorMensal)}</td>
                    <td>
                      <div className="acoes">
                        <button className="link-acao" onClick={() => editar(l)}>
                          Editar
                        </button>
                        {confirmando === l.id ? (
                          <button
                            className="link-acao link-acao--danger"
                            onClick={() => excluir(l.id)}
                          >
                            Confirmar
                          </button>
                        ) : (
                          <button
                            className="link-acao link-acao--danger"
                            onClick={() => setConfirmando(l.id)}
                            aria-label={`Excluir ${l.empresa}`}
                          >
                            Excluir
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtrados.length === 0 ? (
              <div className="empty">Nenhum lead com esse filtro.</div>
            ) : null}
          </div>
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">{editando ? (form.id ? "Editar lead" : "Novo lead") : "Cadastro"}</h2>
            <span className="panel__hint">
              {editando ? form.empresa || "sem nome" : "selecione um lead"}
            </span>
          </div>

          {!editando ? (
            <>
              <p className="small muted" style={{ lineHeight: 1.6 }}>
                Escolha um lead na tabela para editar, ou crie um novo. O cadastro guarda empresa,
                contato, origem, temperatura, etapa e valor mensal.
              </p>
              <button className="btn btn--primary btn--sm mt-16" onClick={novo}>
                Cadastrar lead
              </button>
            </>
          ) : (
            <div className="stack--sm stack">
              <div className="field">
                <label htmlFor="empresa">Empresa *</label>
                <input
                  id="empresa"
                  value={form.empresa}
                  onChange={(e) => atualizar("empresa", e.target.value)}
                  placeholder="Ex.: Costa Feitosa Construtora"
                />
              </div>

              <div className="field">
                <label htmlFor="contato">Contato *</label>
                <input
                  id="contato"
                  value={form.contato}
                  onChange={(e) => atualizar("contato", e.target.value)}
                  placeholder="Nome de quem atende"
                />
              </div>

              <div className="form-grid" style={{ gap: 12 }}>
                <div className="field">
                  <label htmlFor="email">E-mail</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => atualizar("email", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="telefone">Telefone</label>
                  <CampoTelefone
                    id="telefone"
                    valor={form.telefone}
                    onChange={(digitos) => atualizar("telefone", digitos)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="cnpj">CNPJ ou CPF</label>
                <CampoDocumento
                  id="cnpj"
                  valor={form.cnpj}
                  onChange={(digitos) => atualizar("cnpj", digitos)}
                />
              </div>

              <div className="form-grid" style={{ gap: 12 }}>
                <div className="field">
                  <label htmlFor="segmento">Segmento</label>
                  <select
                    id="segmento"
                    value={form.segmento}
                    onChange={(e) => atualizar("segmento", e.target.value)}
                  >
                    {segmentos.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="funil">Funil</label>
                  <select
                    id="funil"
                    value={form.funil}
                    onChange={(e) =>
                      atualizar("funil", e.target.value as Lead["funil"])
                    }
                  >
                    <option>Representação</option>
                    <option>Consultoria</option>
                  </select>
                </div>
              </div>

              <div className="form-grid" style={{ gap: 12 }}>
                <div className="field">
                  <label htmlFor="fonte">De onde veio</label>
                  <select
                    id="fonte"
                    value={form.fonte}
                    onChange={(e) => atualizar("fonte", e.target.value)}
                  >
                    {fontes.map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="etapa">Etapa</label>
                  <select
                    id="etapa"
                    value={form.etapa}
                    onChange={(e) => atualizar("etapa", e.target.value as Etapa)}
                  >
                    {ETAPAS.map((e) => (
                      <option key={e.chave} value={e.chave}>
                        {e.rotulo}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label>Temperatura</label>
                <div className="chips">
                  {TEMPERATURAS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      className={`chip${form.temperatura === t ? " is-on" : ""}`}
                      onClick={() => atualizar("temperatura", t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-grid" style={{ gap: 12 }}>
                <div className="field">
                  <label htmlFor="resp">Responsável</label>
                  <select
                    id="resp"
                    value={form.responsavel}
                    onChange={(e) => atualizar("responsavel", e.target.value)}
                  >
                    {equipe.map((m) => (
                      <option key={m.id}>{m.nome}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="orig">Originador</label>
                  <select
                    id="orig"
                    value={form.originador}
                    onChange={(e) => atualizar("originador", e.target.value)}
                  >
                    {equipe.map((m) => (
                      <option key={m.id}>{m.nome}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid" style={{ gap: 12 }}>
                <div className="field">
                  <label htmlFor="valor">Valor mensal</label>
                  <CampoValor
                    id="valor"
                    valor={form.valorMensal}
                    onChange={(centavos) => atualizar("valorMensal", centavos)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="data">Próxima ação em</label>
                  <CampoData
                    id="data"
                    valor={form.dataProximaAcao || null}
                    onChange={(iso) => atualizar("dataProximaAcao", iso ?? "")}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="pa">Próxima ação</label>
                <input
                  id="pa"
                  value={form.proximaAcao}
                  onChange={(e) => atualizar("proximaAcao", e.target.value)}
                  placeholder="Ex.: enviar proposta de representação"
                />
              </div>

              <div className="field">
                <label htmlFor="obs">Observações</label>
                <textarea
                  id="obs"
                  rows={3}
                  value={form.observacoes}
                  onChange={(e) => atualizar("observacoes", e.target.value)}
                />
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

              <div className="row mt-8">
                <button className="btn btn--primary btn--sm" onClick={salvar}>
                  {form.id ? "Salvar alterações" : "Cadastrar lead"}
                </button>
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={() => {
                    setEditando(false);
                    setErro("");
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
