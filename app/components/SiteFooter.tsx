import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer page-shell">
      <Link className="logo" href="/">
        <span className="logo-mark">GQ</span>
        <span>GitHub Quest</span>
      </Link>
      <p>Aprenda o processo. Construa algo útil. Compartilhe o caminho.</p>
      <span>Open source · Brasil</span>
    </footer>
  );
}
