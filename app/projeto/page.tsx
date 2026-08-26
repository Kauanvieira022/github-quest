import Link from "next/link";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const achievements = [
  {
    icon: "🦈",
    title: "Pull Shark",
    description: "Dois Pull Requests aceitos.",
    projectAction: "Construir os próximos módulos por PR.",
  },
  {
    icon: "🤝",
    title: "Pair Extraordinaire",
    description: "Um commit coautorado mesclado.",
    projectAction: "Criar uma aula em pair programming.",
  },
  {
    icon: "🧠",
    title: "Galaxy Brain",
    description: "Respostas aceitas em Discussions.",
    projectAction: "Responder dúvidas da comunidade.",
  },
  {
    icon: "⭐",
    title: "Starstruck",
    description: "Um projeto reconhecido pela comunidade.",
    projectAction: "Ensinar bem o bastante para merecer estrelas.",
  },
];

const projectSteps = [
  ["01", "Issue", "Definir uma melhoria pequena"],
  ["02", "Branch", "Isolar o novo trabalho"],
  ["03", "Commits", "Registrar passos compreensíveis"],
  ["04", "Pull Request", "Explicar e revisar a mudança"],
  ["05", "Merge", "Entregar uma nova versão"],
];

export default function ProjectPage() {
  return (
    <main className="route-page">
      <a className="skip-link" href="#projeto-principal">
        Pular para o projeto
      </a>
      <SiteHeader current="projeto" journeyLabel="REAL" />

      <section className="route-hero route-hero-project">
        <div className="route-hero-grid" aria-hidden="true" />
        <div className="page-shell route-hero-content">
          <span className="overline"><span /> APRENDER EM PÚBLICO</span>
          <h1>O curso pratica<br />o que ele <em>ensina.</em></h1>
          <p>
            Issues, branches, commits e Pull Requests deste repositório formam
            o laboratório real do GitHub Quest.
          </p>
        </div>
      </section>

      <section className="real-project-section page-shell route-content" id="projeto-principal">
        <div className="section-intro">
          <div>
            <span className="section-number">PROJETO REAL / FLUXO</span>
            <h2>Da ideia pequena até uma nova versão</h2>
          </div>
          <p>
            Cada evolução passa pelo mesmo processo apresentado nas aulas. O
            histórico do repositório mostra como o produto foi construído.
          </p>
        </div>

        <div className="project-flow">
          {projectSteps.map(([number, title, description], index) => (
            <div className="project-step" key={number}>
              <span>{number}</span>
              <strong>{title}</strong>
              <p>{description}</p>
              {index < projectSteps.length - 1 && <i>→</i>}
            </div>
          ))}
        </div>

        <div className="achievements-block">
          <div className="achievements-copy">
            <span className="section-number">TRILHA PARALELA</span>
            <h3>Achievements como consequência</h3>
            <p>
              As medalhas aparecem no perfil quando o GitHub reconhece ações
              reais. Essas ações acontecem naturalmente enquanto a plataforma
              evolui e recebe colaboração.
            </p>
          </div>
          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article key={achievement.title}>
                <span>{achievement.icon}</span>
                <div>
                  <strong>{achievement.title}</strong>
                  <p>{achievement.description}</p>
                  <small>{achievement.projectAction}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="next-step">
        <div className="page-shell">
          <span className="overline"><span /> SUA VEZ</span>
          <h2>Antes do Pull Request, vem o primeiro comando.</h2>
          <p>Pratique o fluxo básico e volte para construir algo de verdade.</p>
          <Link className="primary-button" href="/laboratorio">
            Abrir laboratório <span>→</span>
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
