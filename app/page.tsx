"use client";

import Link from "next/link";
import { KeyboardEvent, useEffect } from "react";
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
import { useCourseProgress } from "./components/CourseProgressProvider";
import { courseModules } from "./lib/course";

const modules = courseModules;

const GitGraphScene = dynamic(
  () =>
    import("./components/GitGraphScene").then((module) => module.GitGraphScene),
  { ssr: false },
);

export default function Home() {
  const {
    activeModule,
    completedModules,
    completionPercent,
    setActiveModule,
    modules: progressModules,
  } = useCourseProgress();
  const hasProgress = completedModules > 0 || activeModule !== "01";

  useEffect(() => {
    const requestedModule = new URLSearchParams(window.location.search).get("modulo");
    if (requestedModule && modules.some((module) => module.id === requestedModule)) {
      setActiveModule(requestedModule);
      window.requestAnimationFrame(() => document.querySelector("#curso")?.scrollIntoView({ behavior: "smooth" }));
    }
  }, [setActiveModule]);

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
    setActiveModule(nextModule.id);
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(
        `#module-tab-${nextModule.id}`,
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
              Aprenda Git
              <br />
              fazendo <em>Git.</em>
            </h1>
            <p>
              GitHub Quest ensina Git e GitHub através de pequenas missões,
              um terminal seguro e exemplos retirados do desenvolvimento real
              do próprio projeto.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={scrollToCourse}>
                {hasProgress ? "Continuar jornada" : "Começar jornada"} <span>→</span>
              </button>
              <Link className="text-link" href="/laboratorio">
                Experimentar laboratório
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

      <section className="journey-status page-shell" aria-labelledby="journey-status-title">
        <div className="journey-status-copy">
          <span className="section-number">SUA JORNADA</span>
          <h2 id="journey-status-title">
            {hasProgress ? "Continue de onde parou" : "Sua jornada começa aqui"}
          </h2>
          <p>
            {hasProgress
              ? `Módulo ${activeModule} em foco. Você concluiu ${completedModules} de ${modules.length} módulos.`
              : "Comece entendendo como um repositório observa e registra mudanças."}
          </p>
        </div>
        <div className="journey-status-progress">
          <div className="journey-status-head">
            <strong>{completionPercent}% concluído</strong>
            <span>{completedModules}/{modules.length} módulos</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Progresso educacional"
            aria-valuenow={completionPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${completionPercent}%` }} />
          </div>
          <small>Progresso educacional — não representa achievements oficiais do GitHub.</small>
        </div>
      </section>

      <section className="how-it-works page-shell" aria-labelledby="how-it-works-title">
        <div className="section-intro">
          <div>
            <span className="section-number">02 / COMO FUNCIONA</span>
            <h2 id="how-it-works-title">Aprenda, pratique, aplique</h2>
          </div>
          <p>O GitHub Quest conecta cada conceito a uma ação concreta no projeto.</p>
        </div>
        <div className="how-it-works-grid">
          <article><span>01</span><h3>Entenda o conceito</h3><p>Uma explicação curta mostra o que está acontecendo por trás do comando.</p></article>
          <article><span>02</span><h3>Pratique sem medo</h3><p>O laboratório simula o terminal e dá feedback imediato a cada tentativa.</p></article>
          <article><span>03</span><h3>Aplique no projeto</h3><p>Veja o mesmo fluxo no repositório real e avance com autonomia.</p></article>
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
                  className={`module-row ${activeModule === module.id ? "active" : ""} ${progressModules[module.id]?.completed ? "completed" : ""}`}
                  id={`module-tab-${module.id}`}
                  key={module.id}
                  role="tab"
                  aria-selected={activeModule === module.id}
                  aria-controls="module-panel"
                  tabIndex={activeModule === module.id ? 0 : -1}
                  title={module.description}
                  disabled={module.available === false}
                  onClick={() => setActiveModule(module.id)}
                  onKeyDown={(event) => navigateModules(event, index)}
                >
                  <span className="module-icon">{module.icon}</span>
                  <span className="module-copy">
                    <small>MÓDULO {module.id}</small>
                    <strong>{module.title}</strong>
                    <span className="module-detail">
                      {module.concepts} conceitos · 1 missão · {module.estimatedTime}
                    </span>
                  </span>
                  <span className="module-meta">
                    {progressModules[module.id]?.completed
                      ? "CONCLUÍDO"
                      : activeModule === module.id
                      ? "ABERTO"
                      : module.available !== false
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
