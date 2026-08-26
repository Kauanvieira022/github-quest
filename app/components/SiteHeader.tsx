"use client";

import Link from "next/link";
import { useState } from "react";

type SiteHeaderProps = {
  current: "inicio" | "laboratorio" | "projeto";
  journeyLabel?: string;
};

export function SiteHeader({ current, journeyLabel = "01/08" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Link className="logo" href="/" aria-label="GitHub Quest — início">
        <span className="logo-mark">GQ</span>
        <span>GitHub Quest</span>
      </Link>
      <button
        className="mobile-menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Fechar" : "Menu"}
      </button>
      <nav id="site-navigation" className={menuOpen ? "open" : ""} aria-label="Navegação principal">
        <Link onClick={closeMenu} className={current === "inicio" ? "active" : ""} href="/#curso">
          Curso
        </Link>
        <Link
          onClick={closeMenu}
          className={current === "laboratorio" ? "active" : ""}
          href="/laboratorio"
        >
          Laboratório
        </Link>
        <Link onClick={closeMenu} className={current === "projeto" ? "active" : ""} href="/projeto">
          Projeto real
        </Link>
      </nav>
      <Link
        className="header-progress"
        href={current === "inicio" ? "/#curso" : current === "laboratorio" ? "/laboratorio" : "/projeto"}
        aria-label={
          current === "inicio"
            ? `Continuar no módulo ${journeyLabel}`
            : current === "laboratorio"
              ? "Página atual: laboratório"
              : "Página atual: projeto real"
        }
      >
        <span>{journeyLabel}</span>
        <span>{current === "inicio" ? "continuar jornada" : "página atual"}</span>
      </Link>
    </header>
  );
}
