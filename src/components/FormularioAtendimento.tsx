"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { oportunidades, ETAPAS, dataLonga } from "@/lib/dados";
import { IconeUpload } from "@/components/ui";
import { CampoData, CampoHora } from "@/components/Campos";

const SINAIS = [
  "Interesse alto",
  "Decisor presente",
  "Decisor ausente",
  "Orçamento aprovado",
  "Urgência alta",
  "Fechamento próximo",
  "Precisa de prova",
  "Concorrente na mesa",
  "Indicação forte",
  "Sem verba no curto prazo",
];

const TIPOS = ["Reunião", "Ligação", "Visita", "E-mail", "Evento"] as const;

export default function FormularioAtendimento() {
  const params = useSearchParams();
  const inicial = params.get("oportunidade") ?? oportunidades[0].id;

  const [form, setForm] = useState({
    oportunidadeId: inicial,
    tipo: "Reunião" as (typeof TIPOS)[number],
    data: "2026-12-07",
    hora: "10:00",
    duracao: "45",
    participantes: "",
    pauta: "",
    resumo: "",
    objecoes: "",
    proximosPassos: "",
    proximaData: "",
    temperatura: "Quente",
    etapa: "reuniao",
    autor: "Jenne Soares",
  });
  const [sinais, setSinais] = useState<string[]>([]);
  const [erro, setErro] = useState("");
  const [salvo, setSalvo] = useState(false);

  const op = oportunidades.find((o) => o.id === form.oportunidadeId)!;

  function atualizar(campo: string, valor: string) {
    setForm((f) => ({ ...f, [campo]: valor }));
  }

  function alternarSinal(s: string) {
    setSinais((lista) =>
      lista.includes(s) ? lista.filter((x) => x !== s) : [...lista, s],
    );
  }

  function salvar() {
    if (!form.resumo.trim()) {
      setErro("O resumo do que foi falado é obrigatório.");
      return;
    }
    if (!form.proximosPassos.trim()) {
      setErro("Registre o próximo passo: é ele que vira a próxima ação no funil.");
      return;
    }
    setErro("");
    setSalvo(true);
  }

  if (salvo) {
    return (
      <div className="stack">
        <div className="alert">
          Atendimento registrado no histórico da oportunidade. Etapa, temperatura e próxima ação
          foram atualizadas.
        </div>

        <section className="panel">
          <div className="panel__head">
            <h2 className="panel__title">Registro de atendimento</h2>
            <span className="tag tag--success">registrado</span>
          </div>

          <div className="facts">
            <div className="fact">
              <div className="fact__k">Empresa</div>
              <div className="fact__v">{op.empresa}</div>
            </div>
            <div className="fact">
              <div className="fact__k">Contato</div>
              <div className="fact__v">{op.cliente}</div>
            </div>
            <div className="fact">
              <div className="fact__k">Quando</div>
              <div className="fact__v">
                {dataLonga(form.data)} · {form.hora} · {form.duracao} min
              </div>
            </div>
            <div className="fact">
              <div className="fact__k">Tipo</div>
              <div className="fact__v">{form.tipo}</div>
            </div>
            <div className="fact">
              <div className="fact__k">Etapa</div>
              <div className="fact__v">
                {op.etapa} → {form.etapa}
              </div>
            </div>
            <div className="fact">
              <div className="fact__k">Próxima ação</div>
              <div className="fact__v">
                {form.proximosPassos} · {form.proximaData ? dataLonga(form.proximaData) : "sem data"}
              </div>
            </div>
          </div>

          <div className="micro mt-24">O que foi falado</div>
          <p className="tl-text" style={{ maxWidth: "none" }}>
            {form.resumo}
          </p>

          {sinais.length ? (
            <>
              <div className="micro mt-16">Sinais</div>
              <div className="row mt-8">
                {sinais.map((s) => (
                  <span className="tag tag--gold" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </>
          ) : null}

          {form.objecoes ? (
            <>
              <div className="micro mt-16">Objeções</div>
              <p className="tl-text" style={{ maxWidth: "none" }}>
                {form.objecoes}
              </p>
            </>
          ) : null}

          <div className="row mt-24">
            <Link href={`/oportunidades/${op.id}`} className="btn btn--primary btn--sm">
              Ver na oportunidade
            </Link>
            <button className="btn btn--ghost btn--sm" onClick={() => setSalvo(false)}>
              Editar registro
            </button>
            <button
              className="btn btn--ghost btn--sm"
              onClick={() => {
                setSalvo(false);
                setForm((f) => ({ ...f, resumo: "", objecoes: "", proximosPassos: "", pauta: "" }));
                setSinais([]);
              }}
            >
              Novo registro
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        salvar();
      }}
    >
      <div className="grid grid--main">
        <div className="stack">
          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Contexto</h2>
              <span className="panel__hint">quem, quando e como</span>
            </div>

            <div className="form-grid">
              <div className="field field--full">
                <label htmlFor="op">Oportunidade</label>
                <select
                  id="op"
                  value={form.oportunidadeId}
                  onChange={(e) => atualizar("oportunidadeId", e.target.value)}
                >
                  {oportunidades.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.empresa} — {o.cliente}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Tipo de contato</label>
                <div className="chips">
                  {TIPOS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      className={`chip${form.tipo === t ? " is-on" : ""}`}
                      onClick={() => atualizar("tipo", t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="data">Data</label>
                <CampoData
                  id="data"
                  valor={form.data}
                  onChange={(iso) => atualizar("data", iso ?? "")}
                />
              </div>

              <div className="field">
                <label htmlFor="hora">Hora</label>
                <CampoHora
                  id="hora"
                  valor={form.hora}
                  onChange={(hora) => atualizar("hora", hora)}
                />
              </div>

              <div className="field">
                <label htmlFor="dur">Duração (min)</label>
                <input
                  id="dur"
                  type="number"
                  min="5"
                  value={form.duracao}
                  onChange={(e) => atualizar("duracao", e.target.value)}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="part">Participantes</label>
                <input
                  id="part"
                  value={form.participantes}
                  onChange={(e) => atualizar("participantes", e.target.value)}
                  placeholder={`${op.cliente}, ${op.responsavel}`}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="pauta">Pauta da conversa</label>
                <input
                  id="pauta"
                  value={form.pauta}
                  onChange={(e) => atualizar("pauta", e.target.value)}
                  placeholder="Ex.: apresentar escopo de representação"
                />
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">O que foi falado</h2>
              <span className="panel__hint">texto livre, sem formulário engessado</span>
            </div>

            <div className="field">
              <label htmlFor="resumo">Registro da conversa</label>
              <textarea
                id="resumo"
                value={form.resumo}
                onChange={(e) => atualizar("resumo", e.target.value)}
                rows={8}
                placeholder="Quem falou o quê, o que o cliente valorizou, o que travou, qual é o contexto do negócio…"
              />
            </div>

            <div className="field mt-24">
              <label>Sinais percebidos</label>
              <div className="chips">
                {SINAIS.map((s) => (
                  <button
                    type="button"
                    key={s}
                    className={`chip${sinais.includes(s) ? " is-on" : ""}`}
                    onClick={() => alternarSinal(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="field mt-24">
              <label htmlFor="obj">Objeções</label>
              <textarea
                id="obj"
                rows={2}
                value={form.objecoes}
                onChange={(e) => atualizar("objecoes", e.target.value)}
                placeholder="Preço, prazo, concorrência, decisor ausente…"
              />
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Próximo passo</h2>
            </div>

            <div className="field">
              <label htmlFor="pp">Ação combinada</label>
              <textarea
                id="pp"
                rows={3}
                value={form.proximosPassos}
                onChange={(e) => atualizar("proximosPassos", e.target.value)}
                placeholder="Ex.: enviar proposta até sexta e agendar call com o sócio"
              />
            </div>

            <div className="field mt-16">
              <label htmlFor="pd">Data</label>
              <CampoData
                id="pd"
                valor={form.proximaData || null}
                onChange={(iso) => atualizar("proximaData", iso ?? "")}
              />
            </div>

            <div className="field mt-16">
              <label htmlFor="temp">Temperatura</label>
              <select
                id="temp"
                value={form.temperatura}
                onChange={(e) => atualizar("temperatura", e.target.value)}
              >
                <option>Quente</option>
                <option>Morno</option>
                <option>Frio</option>
              </select>
            </div>

            <div className="field mt-16">
              <label htmlFor="etapa">Mover etapa para</label>
              <select
                id="etapa"
                value={form.etapa}
                onChange={(e) => atualizar("etapa", e.target.value)}
              >
                {ETAPAS.map((e) => (
                  <option key={e.chave} value={e.chave}>
                    {e.rotulo}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Anexos</h2>
            </div>
            <div className="reserved" style={{ padding: 22 }}>
              <div className="reserved__icon"><IconeUpload /></div>
              <div className="tiny dim">
                Áudio, ata ou transcrição da reunião.
              </div>
            </div>
          </section>

          {erro ? <div className="alert" style={{ borderColor: "rgba(194,102,79,.5)", color: "#d18570" }}>{erro}</div> : null}

          <button type="submit" className="btn btn--primary full">
            Salvar atendimento
          </button>
        </div>
      </div>
    </form>
  );
}
