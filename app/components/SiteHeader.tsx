import Link from "next/link";

type SiteHeaderProps = {
  current: "inicio" | "laboratorio" | "projeto";
  journeyLabel?: string;
};

export function SiteHeader({ current, journeyLabel = "01/08" }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link className="logo" href="/" aria-label="GitHub Quest — início">
        <span className="logo-mark">GQ</span>
        <span>GitHub Quest</span>
      </Link>
      <nav aria-label="Navegação principal">
        <Link className={current === "inicio" ? "active" : ""} href="/#curso">
          Curso
        </Link>
        <Link
          className={current === "laboratorio" ? "active" : ""}
          href="/laboratorio"
        >
          Laboratório
        </Link>
        <Link className={current === "projeto" ? "active" : ""} href="/projeto">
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
