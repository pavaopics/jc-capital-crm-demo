"use client";

import { useState } from "react";
import { emailValido } from "@/lib/dados";
import {
  equipe,
  parceiros,
  fontes,
  papeis,
  tiposParceiro,
  type MembroEquipe,
  type Parceiro,
} from "@/lib/cadastros";

export default function Cadastros() {
  const [listaEquipe, setListaEquipe] = useState<MembroEquipe[]>(equipe);
  const [listaParceiros, setListaParceiros] = useState<Parceiro[]>(parceiros);
  const [listaFontes, setListaFontes] = useState<string[]>(fontes);

  const [membro, setMembro] = useState<{
    nome: string;
    email: string;
    papel: string;
    area: string;
  }>({
    nome: "",
    email: "",
    papel: papeis[0],
    area: "",
  });
  const [parceiro, setParceiro] = useState({
    nome: "",
    tipo: tiposParceiro[0] as (typeof tiposParceiro)[number],
    area: "",
    contato: "",
    email: "",
    site: "",
  });
  const [novaFonte, setNovaFonte] = useState("");
  const [aviso, setAviso] = useState("");

  function adicionarMembro() {
    if (!membro.nome.trim() || !membro.email.trim()) return;
    if (!emailValido(membro.email)) {
      setAviso("E-mail inválido. Confira o endereço.");
      return;
    }
    setListaEquipe((l) => [
      ...l,
      {
        id: `u-local-${l.length + 1}`,
        nome: membro.nome,
        email: membro.email,
        papel: membro.papel,
        area: membro.area,
        ativo: true,
      },
    ]);
    setMembro({ nome: "", email: "", papel: papeis[0], area: "" });
    setAviso("Membro adicionado à equipe.");
  }

  function adicionarParceiro() {
    if (!parceiro.nome.trim()) return;
    setListaParceiros((l) => [
      ...l,
      {
        id: `pc-local-${l.length + 1}`,
        nome: parceiro.nome,
        tipo: parceiro.tipo,
        area: parceiro.area,
        contato: parceiro.contato,
        email: parceiro.email,
        site: parceiro.site,
        ativo: true,
      },
    ]);
    setParceiro({ nome: "", tipo: tiposParceiro[0], area: "", contato: "", email: "", site: "" });
    setAviso("Parceiro adicionado.");
  }

  function adicionarFonte() {
    const f = novaFonte.trim();
    if (!f || listaFontes.includes(f)) return;
    setListaFontes((l) => [...l, f]);
    setNovaFonte("");
    setAviso("Origem adicionada.");
  }

  return (
    <>
      {aviso ? <div className="alert mb-16">{aviso}</div> : null}

      <div className="grid grid--2">
        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">Equipe</h2>
            <span className="panel__hint">alimenta responsável e originador</span>
          </div>

          <div className="table-wrap mb-16">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Papel</th>
                  <th>Área</th>
                  <th>Situação</th>
                </tr>
              </thead>
              <tbody>
                {listaEquipe.map((m) => (
                  <tr key={m.id}>
                    <td>
                      <span className="cell-strong">{m.nome}</span>
                      <span className="cell-sub">{m.email}</span>
                    </td>
                    <td>{m.papel}</td>
                    <td>{m.area}</td>
                    <td>
                      <span className={m.ativo ? "tag tag--success" : "tag tag--dim"}>
                        {m.ativo ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="mn">Nome</label>
              <input
                id="mn"
                value={membro.nome}
                onChange={(e) => setMembro({ ...membro, nome: e.target.value })}
                placeholder="Nome completo"
              />
            </div>
            <div className="field">
              <label htmlFor="me">E-mail</label>
              <input
                id="me"
                type="email"
                value={membro.email}
                onChange={(e) => setMembro({ ...membro, email: e.target.value })}
                placeholder="nome@jccapital.com.br"
              />
            </div>
            <div className="field">
              <label htmlFor="mp">Papel</label>
              <select
                id="mp"
                value={membro.papel}
                onChange={(e) => setMembro({ ...membro, papel: e.target.value })}
              >
                {papeis.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="ma">Área</label>
              <input
                id="ma"
                value={membro.area}
                onChange={(e) => setMembro({ ...membro, area: e.target.value })}
                placeholder="Ex.: relacionamento"
              />
            </div>
          </div>
          <button className="btn btn--ghost btn--sm mt-16" onClick={adicionarMembro}>
            Adicionar membro
          </button>
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">Parceiros e fornecedores</h2>
            <span className="panel__hint">alimenta o campo Indicado por</span>
          </div>

          <div className="table-wrap mb-16">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Tipo</th>
                  <th>Área</th>
                  <th>Situação</th>
                </tr>
              </thead>
              <tbody>
                {listaParceiros.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="cell-strong">{p.nome}</span>
                      <span className="cell-sub">{p.site || p.email || p.contato}</span>
                    </td>
                    <td>{p.tipo}</td>
                    <td className="tiny">{p.area}</td>
                    <td>
                      <span className={p.ativo ? "tag tag--success" : "tag tag--dim"}>
                        {p.ativo ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="pn">Nome</label>
              <input
                id="pn"
                value={parceiro.nome}
                onChange={(e) => setParceiro({ ...parceiro, nome: e.target.value })}
                placeholder="Empresa ou pessoa"
              />
            </div>
            <div className="field">
              <label htmlFor="pt">Tipo</label>
              <select
                id="pt"
                value={parceiro.tipo}
                onChange={(e) =>
                  setParceiro({
                    ...parceiro,
                    tipo: e.target.value as (typeof tiposParceiro)[number],
                  })
                }
              >
                {tiposParceiro.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="par">Área de atuação</label>
              <input
                id="par"
                value={parceiro.area}
                onChange={(e) => setParceiro({ ...parceiro, area: e.target.value })}
                placeholder="Ex.: incorporação"
              />
            </div>
            <div className="field">
              <label htmlFor="pc">Contato</label>
              <input
                id="pc"
                value={parceiro.contato}
                onChange={(e) => setParceiro({ ...parceiro, contato: e.target.value })}
                placeholder="Nome de quem atende"
              />
            </div>
          </div>
          <button className="btn btn--ghost btn--sm mt-16" onClick={adicionarParceiro}>
            Adicionar parceiro
          </button>
        </section>
      </div>

      <section className="panel mt-24">
        <div className="panel__head">
          <h2 className="panel__title">Origens do lead</h2>
          <span className="panel__hint">alimenta o campo De onde veio</span>
        </div>

        <div className="row mb-16">
          {listaFontes.map((f) => (
            <span className="tag tag--gold" key={f}>
              {f}
            </span>
          ))}
        </div>

        <div className="row">
          <div className="search" style={{ maxWidth: 340 }}>
            <input
              value={novaFonte}
              onChange={(e) => setNovaFonte(e.target.value)}
              placeholder="Nova origem, ex.: Feira do setor"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  adicionarFonte();
                }
              }}
            />
          </div>
          <button className="btn btn--ghost btn--sm" onClick={adicionarFonte}>
            Adicionar
          </button>
        </div>
        <p className="form-note mt-16">
          Padronizar a origem é o que permite comparar canais com segurança.
        </p>
      </section>
    </>
  );
}
