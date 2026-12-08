"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { emAberto, atendimentos, oportunidades } from "@/lib/dados";
import { equipe } from "@/lib/cadastros";
import Icone, { type NomeIcone } from "@/components/Icone";

type Item = {
  href: string;
  rotulo: string;
  icone: NomeIcone;
  badge?: string;
};

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const grupos: { titulo: string; itens: Item[] }[] = [
  {
    titulo: "Operação",
    itens: [
      { href: "/", rotulo: "Painel", icone: "painel" },
      {
        href: "/leads",
        rotulo: "Leads",
        icone: "leads",
        badge: String(oportunidades.length),
      },
      {
        href: "/oportunidades",
        rotulo: "Oportunidades",
        icone: "oportunidades",
        badge: String(emAberto().length),
      },
      {
        href: "/atendimentos",
        rotulo: "Atendimentos",
        icone: "atendimentos",
        badge: String(atendimentos.length),
      },
      { href: "/propostas", rotulo: "Propostas", icone: "propostas" },
    ],
  },
  {
    titulo: "Análise",
    itens: [{ href: "/indicadores", rotulo: "Indicadores", icone: "indicadores" }],
  },
  {
    titulo: "Cadastros",
    itens: [
      { href: "/equipe", rotulo: "Equipe e parceiros", icone: "equipe" },
      { href: "/modelos", rotulo: "Modelos de proposta", icone: "modelos" },
      { href: "/planos", rotulo: "Parâmetros comerciais", icone: "parametros" },
      { href: "/importar", rotulo: "Importar transcrição", icone: "transcricao" },
    ],
  },
];

export default function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const [recolhido, setRecolhido] = useState(false);

  useEffect(() => {
    setAberto(false);
  }, [pathname]);

  useEffect(() => {
    try {
      setRecolhido(window.localStorage.getItem("jc-menu-recolhido") === "1");
    } catch {
      /* sem acesso ao storage */
    }
  }, []);

  function alternarMenu() {
    setRecolhido((v) => {
      const novo = !v;
      try {
        window.localStorage.setItem("jc-menu-recolhido", novo ? "1" : "0");
      } catch {
        /* sem acesso ao storage */
      }
      return novo;
    });
  }

  const ativo = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const jenne = equipe.find((p) => p.nome === "Jenne Soares") ?? equipe[0];

  return (
    <div className={`shell${recolhido ? " is-collapsed" : ""}`}>
      <aside className={`sidebar${aberto ? " is-open" : ""}${recolhido ? " is-collapsed" : ""}`}>
        <div className="sidebar__top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/images/logo.png`}
            alt="JC Capital"
            className="sidebar__logo logo-dark"
          />
          <span className="sidebar__monograma" aria-hidden="true">
            JC
          </span>
          <button
            className="collapse-btn"
            onClick={alternarMenu}
            aria-label={recolhido ? "Expandir menu" : "Recolher menu"}
            aria-expanded={!recolhido}
            title={recolhido ? "Expandir menu" : "Recolher menu"}
          >
            <Icone nome="seta" />
          </button>
        </div>
        <span className="sidebar__tag">CRM · Propostas</span>

        <nav className="nav">
          {grupos.map((g) => (
            <div className="nav__group" key={g.titulo}>
              <span className="nav__label">{g.titulo}</span>
              {g.itens.map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  title={recolhido ? i.rotulo : undefined}
                  aria-label={i.rotulo}
                  className={`nav__link${ativo(i.href) ? " is-active" : ""}`}
                >
                  <Icone nome={i.icone} />
                  <span className="nav__texto">{i.rotulo}</span>
                  {i.badge ? <span className="nav__badge">{i.badge}</span> : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="row">
            <button className="menu-btn" onClick={() => setAberto((v) => !v)}>
              {aberto ? "Fechar" : "Menu"}
            </button>
            <span className="topbar__crumbs">
              JC Capital <span>/</span> Desenvolvimento comercial
            </span>
          </div>
          <div className="topbar__actions">
            <span className="tag tag--dim">Ambiente de teste</span>
            <div className="who">
              <span className="who__dot">
                {jenne.nome
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              {jenne.nome}
            </div>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
