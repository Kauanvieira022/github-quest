"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { useCourseProgress } from "../components/CourseProgressProvider";

type TerminalState = {
  initialized: boolean;
  fileCreated: boolean;
  staged: boolean;
  committed: boolean;
};

type TerminalEntry = {
  command?: string;
  output: string[];
  tone?: "default" | "success" | "warning";
};

const missionSteps = [
  { key: "initialized", label: "Inicialize o repositório", command: "git init" },
  { key: "fileCreated", label: "Crie o primeiro arquivo", command: "touch README.md" },
  { key: "status", label: "Inspecione as mudanças", command: "git status" },
  { key: "staged", label: "Prepare o arquivo", command: "git add README.md" },
  {
    key: "committed",
    label: "Registre o primeiro commit",
    command: 'git commit -m "start project"',
  },
] as const;

const initialTerminalState: TerminalState = {
  initialized: false,
  fileCreated: false,
  staged: false,
  committed: false,
};

const initialEntries: TerminalEntry[] = [
  {
    output: [
      "Git Quest Terminal v1.0",
      'Digite "help" para ver os comandos disponíveis.',
    ],
  },
];

export default function LaboratoryPage() {
  const { completeMission, updateMissionStep } = useCourseProgress();
  const [terminalState, setTerminalState] =
    useState<TerminalState>(initialTerminalState);
  const [entries, setEntries] = useState<TerminalEntry[]>(initialEntries);
  const [command, setCommand] = useState("");
  const [statusChecked, setStatusChecked] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [hintVisible, setHintVisible] = useState(false);
  const terminalBody = useRef<HTMLDivElement>(null);
  const terminalInput = useRef<HTMLInputElement>(null);
  const terminalMounted = useRef(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("github-quest-lab");
    let savedState = initialTerminalState;
    let savedStatusChecked = false;

    if (saved) {
      try {
        const parsed = JSON.parse(saved) as {
          state: TerminalState;
          statusChecked: boolean;
        };
        savedState = parsed.state;
        savedStatusChecked = parsed.statusChecked;
      } catch {
        // Progresso inválido volta ao estado inicial.
      }
    }

    queueMicrotask(() => {
      setTerminalState(savedState);
      setStatusChecked(savedStatusChecked);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      "github-quest-lab",
      JSON.stringify({ state: terminalState, statusChecked }),
    );
  }, [hydrated, statusChecked, terminalState]);

  useEffect(() => {
    if (!terminalMounted.current) {
      terminalMounted.current = true;
      return;
    }
    const body = terminalBody.current;
    if (!body) return;
    body.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
  }, [entries]);

  const completedSteps = useMemo(
    () =>
      [
        terminalState.initialized,
        terminalState.fileCreated,
        statusChecked,
        terminalState.staged,
        terminalState.committed,
      ].filter(Boolean).length,
    [statusChecked, terminalState],
  );

  const lessonProgress = Math.round((completedSteps / missionSteps.length) * 100);

  function addEntry(entry: TerminalEntry) {
    setEntries((current) => [...current, entry]);
  }

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = command.trim();
    const normalized = raw.replace(/\s+/g, " ");
    setCommand("");

    if (!raw) return;

    if (normalized === "clear") {
      setEntries([]);
      return;
    }

    if (normalized === "help") {
      addEntry({
        command: raw,
        output: [
          "git init",
          "touch README.md",
          "git status",
          "git add README.md",
          'git commit -m "sua mensagem"',
          "git log --oneline",
          "reset",
          "clear",
        ],
      });
      return;
    }

    if (normalized === "reset") {
      setTerminalState(initialTerminalState);
      setStatusChecked(false);
      setAttempts(0);
      setHintVisible(false);
      updateMissionStep("01", 0, missionSteps.length);
      addEntry({
        command: raw,
        output: ["Laboratório reiniciado. A pasta voltou ao estado inicial."],
        tone: "warning",
      });
      return;
    }

    setAttempts((current) => current + 1);

    if (normalized === "git init") {
      setTerminalState((current) => ({ ...current, initialized: true }));
      updateMissionStep("01", 1, missionSteps.length);
      addEntry({
        command: raw,
        output: terminalState.initialized
          ? ["Reinitialized existing Git repository in /home/quest/.git/"]
          : ["Initialized empty Git repository in /home/quest/.git/"],
        tone: "success",
      });
      return;
    }

    if (normalized === "touch README.md") {
      if (!terminalState.initialized) {
        addEntry({
          command: raw,
          output: ['Primeiro transforme a pasta em um repositório com "git init".'],
          tone: "warning",
        });
        return;
      }
      setTerminalState((current) => ({ ...current, fileCreated: true }));
      updateMissionStep("01", 2, missionSteps.length);
      addEntry({ command: raw, output: ["Arquivo README.md criado."], tone: "success" });
      return;
    }

    if (normalized === "git status") {
      if (!terminalState.initialized) {
        addEntry({ command: raw, output: ["fatal: not a git repository"], tone: "warning" });
        return;
      }

      setStatusChecked(true);
      updateMissionStep("01", 3, missionSteps.length);
      const statusOutput = terminalState.committed
        ? ["On branch main", "nothing to commit, working tree clean"]
        : terminalState.staged
          ? ["On branch main", "Changes to be committed:", "  new file:   README.md"]
          : terminalState.fileCreated
            ? ["On branch main", "Untracked files:", "  README.md", 'use "git add" to track']
            : ["On branch main", "No commits yet", "nothing to commit"];

      addEntry({ command: raw, output: statusOutput });
      return;
    }

    if (normalized === "git add README.md" || normalized === "git add .") {
      if (!terminalState.fileCreated) {
        addEntry({
          command: raw,
          output: ["fatal: pathspec 'README.md' did not match any files"],
          tone: "warning",
        });
        return;
      }
      setTerminalState((current) => ({ ...current, staged: true }));
      updateMissionStep("01", 4, missionSteps.length);
      addEntry({
        command: raw,
        output: ["README.md foi adicionado à staging area."],
        tone: "success",
      });
      return;
    }

    if (/^git commit -m (["']).+\1$/.test(normalized)) {
      if (!terminalState.staged) {
        addEntry({
          command: raw,
          output: ["nothing added to commit", 'use "git add README.md" before committing'],
          tone: "warning",
        });
        return;
      }
      const message = normalized.match(/^git commit -m ["'](.+)["']$/)?.[1];
      setTerminalState((current) => ({ ...current, committed: true }));
      completeMission("01", missionSteps.length);
      addEntry({
        command: raw,
        output: [
          `[main (root-commit) a1b2c3d] ${message}`,
          "1 file changed, 0 insertions(+), 0 deletions(-)",
          "create mode 100644 README.md",
        ],
        tone: "success",
      });
      return;
    }

    if (normalized === "git log --oneline") {
      addEntry({
        command: raw,
        output: terminalState.committed
          ? ["a1b2c3d start project"]
          : ["fatal: your current branch 'main' does not have any commits yet"],
        tone: terminalState.committed ? "success" : "warning",
      });
      return;
    }

    addEntry({
      command: raw,
      output: [`quest: comando não reconhecido: ${raw}`, 'Digite "help".'],
      tone: "warning",
    });
  }

  function resetMission() {
    setTerminalState(initialTerminalState);
    setStatusChecked(false);
    setEntries(initialEntries);
    setCommand("");
    setAttempts(0);
    setHintVisible(false);
    updateMissionStep("01", 0, missionSteps.length);
  }

  async function copyCommand(value: string) {
    await navigator.clipboard.writeText(value);
    setCopiedCommand(value);
    window.setTimeout(() => setCopiedCommand(null), 1300);
  }

  return (
    <main className="route-page route-page-dark">
      <a className="skip-link" href="#laboratorio-principal">
        Pular para o laboratório
      </a>
      <SiteHeader current="laboratorio" journeyLabel={`${lessonProgress}%`} />

      <section className="route-hero route-hero-lab">
        <div className="route-hero-grid" aria-hidden="true" />
        <div className="page-shell route-hero-content">
          <span className="overline"><span /> PRÁTICA SEGURA</span>
          <h1>Aprenda comandos<br />vendo o Git <em>responder.</em></h1>
          <p>
            Um terminal simulado para praticar o fluxo básico sem alterar nenhum
            arquivo do seu computador.
          </p>
        </div>
      </section>

      <section className="lab-section route-content" id="laboratorio-principal">
        <div className="page-shell">
          <div className="section-intro lab-heading">
            <div>
              <span className="section-number">LABORATÓRIO / MISSÃO 01</span>
              <h2>Seu primeiro repositório</h2>
            </div>
            <p>
              Siga a missão e observe como cada comando altera o estado do
              repositório.
            </p>
          </div>

          <div className="lab-layout">
            <aside className="mission-panel">
              <div className="mission-progress-head">
                <div><span>MISSÃO 01</span><strong>Criar um histórico</strong></div>
                <span>{lessonProgress}%</span>
              </div>
              <div className="progress-track"><span style={{ width: `${lessonProgress}%` }} /></div>
              <div className="step-list">
                {missionSteps.map((step, index) => {
                  const done = [
                    terminalState.initialized,
                    terminalState.fileCreated,
                    statusChecked,
                    terminalState.staged,
                    terminalState.committed,
                  ][index];
                  return (
                    <div className={`mission-step ${done ? "done" : ""}`} key={step.key}>
                      <span className="step-check">{done ? "✓" : index + 1}</span>
                      <div><strong>{step.label}</strong><code>{step.command}</code></div>
                      <button onClick={() => copyCommand(step.command)} aria-label={`Copiar comando ${step.command}`}>
                        {copiedCommand === step.command ? "copiado" : "copiar"}
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className={`mission-result ${terminalState.committed ? "unlocked" : ""}`}>
                <span>{terminalState.committed ? "✓" : "◇"}</span>
                <div>
                  <strong>{terminalState.committed ? "Missão concluída" : "Checkpoint bloqueado"}</strong>
                  <p>{terminalState.committed ? "Você criou um repositório e registrou seu primeiro estado." : "Complete os cinco passos no terminal."}</p>
                </div>
              </div>
              {terminalState.committed && (
                <div className="mission-next-module">
                  <span>PRÓXIMO MÓDULO</span>
                  <strong>Commits: escreva checkpoints úteis</strong>
                  <p>Agora que você criou seu primeiro commit, aprenda a construir um histórico que outras pessoas conseguem entender.</p>
                  <Link href="/?modulo=02#curso">Continuar para o módulo 02 <span>→</span></Link>
                </div>
              )}
              <div className="mission-done-box">
                <strong>Definição de pronto</strong>
                <p>A missão está concluída quando os cinco passos aparecem como feitos e o primeiro commit existe no histórico.</p>
              </div>
              <div className="mission-actions">
                {attempts >= 2 && !terminalState.committed && (
                  <button className="hint-button" onClick={() => setHintVisible((visible) => !visible)}>
                    {hintVisible ? "Ocultar dica" : "Ver uma dica"}
                  </button>
                )}
                <button className="reset-button" onClick={resetMission}>Reiniciar missão</button>
              </div>
              {hintVisible && <p className="mission-hint">Dica: siga a ordem da lista. Primeiro inicialize o repositório, depois crie e prepare o arquivo antes de registrar o commit.</p>}
            </aside>

            <div className="interactive-terminal" onClick={() => terminalInput.current?.focus()}>
              <div className="window-bar">
                <div><span /><span /><span /></div>
                <p>quest@lab:~/meu-projeto</p>
                <button onClick={(event) => { event.stopPropagation(); setEntries([]); }}>limpar</button>
              </div>
              <div ref={terminalBody} className="terminal-body" aria-live="polite">
                {entries.map((entry, index) => (
                  <div className={`terminal-entry ${entry.tone ?? ""}`} key={`${index}-${entry.command}`}>
                    {entry.command && <p><span className="prompt">$</span> {entry.command}</p>}
                    {entry.output.map((line, lineIndex) => (
                      <p className="output" key={`${lineIndex}-${line}`}>{line || " "}</p>
                    ))}
                  </div>
                ))}
                <form className="terminal-form" onSubmit={runCommand}>
                  <label htmlFor="terminal-command">$</label>
                  <input
                    ref={terminalInput}
                    id="terminal-command"
                    value={command}
                    onChange={(event) => setCommand(event.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    aria-label="Digite um comando Git"
                  />
                  <button type="submit" aria-label="Executar comando">Executar</button>
                </form>
              </div>
              <div className="terminal-footer">
                <span>Simulação local — nenhum arquivo do seu computador será alterado.</span>
                <span>ENTER para executar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="route-next route-next-dark">
        <div className="page-shell">
          <span>PRÓXIMA PARADA</span>
          <h2>Veja esse fluxo acontecendo no projeto real.</h2>
          <Link className="primary-button" href="/projeto">Explorar o projeto <span>→</span></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
