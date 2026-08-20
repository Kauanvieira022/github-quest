"use client";

import Link from "next/link";
import { KeyboardEvent, useState } from "react";
import dynamic from "next/dynamic";
import { BranchLesson } from "./components/BranchLesson";
import { CommitLesson } from "./components/CommitLesson";
import { AutomationLesson } from "./components/AutomationLesson";
import { OpenSourceLesson } from "./components/OpenSourceLesson";
import { PullRequestLesson } from "./components/PullRequestLesson";
import { RemoteLesson } from "./components/RemoteLesson";
import { TeamLesson } from "./components/TeamLesson";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

const GitGraphScene = dynamic(
  () =>
    import("./components/GitGraphScene").then((module) => module.GitGraphScene),
  { ssr: false },
);

type Module = {
  number: string;
  title: string;
  description: string;
  lessons: number;
  icon: string;
  available: boolean;
};

const modules: Module[] = [
  {
    number: "01",
    title: "Fundamentos",
    description: "Entenda repositórios, arquivos e o ciclo básico do Git.",
    lessons: 4,
    icon: "⌁",
    available: true,
  },
  {
    number: "02",
    title: "Commits",
    description: "Registre mudanças pequenas, claras e fáceis de revisar.",
    lessons: 5,
    icon: "●",
    available: true,
  },
  {
    number: "03",
    title: "Branches",
    description: "Trabalhe em novas ideias sem interromper a versão principal.",
    lessons: 5,
    icon: "⑂",
    available: true,
  },
  {
    number: "04",
    title: "Pull Requests",
    description: "Proponha mudanças, receba feedback e faça merges seguros.",
    lessons: 6,
    icon: "⇄",
    available: true,
  },
  {
    number: "05",
    title: "Repositórios remotos",
    description: "Conecte o trabalho local ao GitHub com push, pull e fetch.",
    lessons: 6,
    icon: "↥",
    available: true,
  },
  {
    number: "06",
    title: "Trabalho em equipe",
    description: "Resolva conflitos, revise código e registre coautoria.",
    lessons: 5,
    icon: "∞",
    available: true,
  },
  {
    number: "07",
    title: "Automação",
    description: "Use Actions para testar, revisar e publicar com confiança.",
    lessons: 5,
    icon: "⚙",
    available: true,
  },
  {
    number: "08",
    title: "Open source",
    description: "Organize releases, comunidade, segurança e contribuições.",
    lessons: 6,
    icon: "✦",
    available: true,
  },
];

export default function Home() {
  const [activeModule, setActiveModule] = useState("01");

  function scrollToCourse() {
    document.querySelector("#curso")?.scrollIntoView({ behavior: "smooth" });
  }

  function navigateModules(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % modules.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + modules.length) % modules.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = modules.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextModule = modules[nextIndex];
    setActiveModule(nextModule.number);
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(
        `#module-tab-${nextModule.number}`,
      )?.focus();
    });
  }

  return (
    <main>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <SiteHeader
        current="inicio"
        journeyLabel={`${activeModule}/${modules.length.toString().padStart(2, "0")}`}
      />

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-scene" aria-hidden="true">
          <GitGraphScene />
        </div>
        <div
          className="hero-content page-shell"
          id="conteudo-principal"
          tabIndex={-1}
        >
          <div className="hero-copy">
            <span className="overline">
              <span />
              APRENDA FAZENDO
            </span>
            <h1 id="hero-title">
              Git não precisa
              <br />
              parecer <em>difícil.</em>
            </h1>
            <p>
              Aprenda Git e GitHub em pequenas missões. Teste comandos com
              segurança, entenda o que acontece e leve cada conceito para um
              projeto de verdade.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={scrollToCourse}>
                Começar o curso <span>→</span>
              </button>
              <Link className="text-link" href="/projeto">
                Como o projeto evolui
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <strong>8</strong> módulos
              </span>
              <span>
                <strong>42</strong> pequenas aulas
              </span>
              <span>
                <strong>1</strong> projeto real
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-label">
              <span>GRAFO AO VIVO</span>
              <strong>main + 2 branches</strong>
            </div>
            <div className="hero-terminal" aria-label="Exemplo de terminal Git">
              <div className="window-bar">
                <div>
                  <span />
                  <span />
                  <span />
                </div>
                <p>quest — ~/primeiro-repo</p>
                <span>⌘</span>
              </div>
              <div className="terminal-preview">
                <p className="comment"># transforme uma pasta em repositório</p>
                <p>
                  <span className="prompt">$</span> git init
                </p>
                <p className="terminal-success">
                  Initialized empty Git repository
                </p>
                <p>
                  <span className="prompt">$</span> git add README.md
                </p>
                <p>
                  <span className="prompt">$</span> git commit -m{" "}
                  <span className="string">&quot;start project&quot;</span>
                </p>
                <p className="terminal-success">
                  [main a1b2c3d] start project
                </p>
                <p className="cursor-line">
                  <span className="prompt">$</span> <span className="cursor" />
                </p>
              </div>
              <div className="preview-card">
                <span className="preview-icon">✓</span>
                <div>
                  <strong>Primeiro checkpoint</strong>
                  <span>Você acabou de criar um histórico.</span>
                </div>
                <small>+120 XP</small>
              </div>
            </div>
            <div className="hero-branch-chip">
              <span>⑂</span>
              <div>
                <small>HEAD</small>
                <strong>feat/primeira-missão</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="principles-strip">
        <div className="page-shell">
          <p>NÃO DECORE COMANDOS. ENTENDA O FLUXO.</p>
          <span>Conceito</span>
          <i>→</i>
          <span>Comando</span>
          <i>→</i>
          <span>Missão segura</span>
          <i>→</i>
          <span>Projeto real</span>
        </div>
      </section>

      <section
        className="course-section page-shell"
        id="curso"
        aria-labelledby="course-title"
      >
        <div className="section-intro">
          <div>
            <span className="section-number">01 / A JORNADA</span>
            <h2 id="course-title">Do primeiro commit ao open source</h2>
          </div>
          <p>
            Cada módulo explica uma parte do fluxo e termina com uma missão
            curta. Você aprende o motivo antes de usar o comando.
          </p>
        </div>

        <div className="course-layout">
          <aside className="module-list" aria-label="Módulos do curso">
            <div className="module-list-head">
              <span>TRILHA COMPLETA</span>
              <strong>Módulo {activeModule} de {modules.length.toString().padStart(2, "0")}</strong>
            </div>
            <div className="module-track" role="tablist" aria-label="Trilha do curso">
              {modules.map((module, index) => (
                <button
                  className={`module-row ${activeModule === module.number ? "active" : ""}`}
                  id={`module-tab-${module.number}`}
                  key={module.number}
                  role="tab"
                  aria-selected={activeModule === module.number}
                  aria-controls="module-panel"
                  tabIndex={activeModule === module.number ? 0 : -1}
                  title={module.description}
                  disabled={!module.available}
                  onClick={() => setActiveModule(module.number)}
                  onKeyDown={(event) => navigateModules(event, index)}
                >
                  <span className="module-icon">{module.icon}</span>
                  <span className="module-copy">
                    <small>MÓDULO {module.number}</small>
                    <strong>{module.title}</strong>
                  </span>
                  <span className="module-meta">
                    {activeModule === module.number
                      ? "ABERTO"
                      : module.available
                        ? `${module.lessons} AULAS`
                        : "EM BREVE"}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div
            className="module-panel"
            id="module-panel"
            role="tabpanel"
            aria-labelledby={`module-tab-${activeModule}`}
            tabIndex={0}
          >
          {activeModule === "01" ? (
          <article className="current-lesson">
            <div className="lesson-topline">
              <span>FUNDAMENTOS · AULA 1 DE 4</span>
              <span className="available-pill">DISPONÍVEL</span>
            </div>
            <h3>O que o Git realmente observa?</h3>
            <p className="lesson-lede">
              Git é um sistema de controle de versão. Ele compara estados dos
              seus arquivos e permite registrar checkpoints que você pode
              consultar, compartilhar ou recuperar depois.
            </p>

            <div className="concept-flow">
              <div>
                <span>01</span>
                <strong>Working directory</strong>
                <p>Onde você cria e altera arquivos.</p>
              </div>
              <i>→</i>
              <div>
                <span>02</span>
                <strong>Staging area</strong>
                <p>O que entrará no próximo registro.</p>
              </div>
              <i>→</i>
              <div>
                <span>03</span>
                <strong>Repository</strong>
                <p>O histórico de checkpoints salvos.</p>
              </div>
            </div>

            <div className="lesson-callout">
              <span>!</span>
              <p>
                <strong>Git e GitHub não são a mesma coisa.</strong> Git
                controla versões no seu computador. GitHub hospeda
                repositórios e adiciona colaboração, Pull Requests, Issues e
                automações.
              </p>
            </div>

            <Link className="lesson-cta" href="/laboratorio">
              Praticar no laboratório <span>→</span>
            </Link>
          </article>
          ) : activeModule === "02" ? (
            <CommitLesson />
          ) : activeModule === "03" ? (
            <BranchLesson />
          ) : activeModule === "04" ? (
            <PullRequestLesson />
          ) : activeModule === "05" ? (
            <RemoteLesson />
          ) : activeModule === "06" ? (
            <TeamLesson />
          ) : activeModule === "07" ? (
            <AutomationLesson />
          ) : (
            <OpenSourceLesson />
          )}
          </div>
        </div>
      </section>

      <section className="next-step">
        <div className="page-shell">
          <span className="overline">
            <span />
            SUA VEZ
          </span>
          <h2>Todo projeto começa com um primeiro estado.</h2>
          <p>Complete a missão do terminal. O próximo módulo começa no commit.</p>
          <Link className="primary-button" href="/laboratorio">
            Abrir laboratório <span>→</span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
