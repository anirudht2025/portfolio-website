import { useState, useRef, useEffect } from 'react';

const QUICK_COMMANDS = [
  'neofetch',
  'whoami',
  'ls -la projects/',
  'terraform plan',
  'kubectl get pods',
  'help',
  'clear',
];

const INITIAL_OUTPUT = [
  {
    type: 'cmd',
    text: 'neofetch',
  },
  {
    type: 'lines',
    lines: [
      { label: 'user', value: 'anirudh@cloud-dev' },
      { label: 'degree', value: 'B.Tech in Information Technology' },
      { label: 'os', value: 'Linux (RHEL 9 / Ubuntu) • zsh' },
      { label: 'dev', value: 'React • Next.js • Node.js • Express • MongoDB' },
      { label: 'devops', value: 'AWS • Docker • Kubernetes • Terraform • Jenkins' },
      { label: 'monitor', value: 'Prometheus • Grafana' },
      { label: 'status', value: 'Available for Full-Stack & DevOps roles', accent: true },
    ],
  },
];

function executeCommand(raw) {
  const cmd = raw.trim();
  const lower = cmd.toLowerCase();

  if (lower === 'neofetch') {
    return {
      type: 'lines',
      lines: [
        { label: 'user', value: 'anirudh@cloud-dev' },
        { label: 'degree', value: 'B.Tech in Information Technology' },
        { label: 'os', value: 'Linux (RHEL 9 / Ubuntu) • zsh' },
        { label: 'dev', value: 'React • Next.js • Node.js • Express • MongoDB' },
        { label: 'devops', value: 'AWS • Docker • Kubernetes • Terraform • Jenkins' },
        { label: 'monitor', value: 'Prometheus • Grafana' },
        { label: 'status', value: 'Available for Full-Stack & DevOps roles', accent: true },
      ],
    };
  }

  if (lower === 'whoami') {
    return {
      type: 'text',
      text: 'anirudh — B.Tech IT graduate building MERN applications and automating AWS & Kubernetes infrastructure.',
    };
  }

  if (lower === 'uname -a') {
    return {
      type: 'text',
      text: 'Linux anirudh-prod 6.8.0-aws #1 SMP x86_64 GNU/Linux',
    };
  }

  if (lower === 'ls -la projects/' || lower === 'ls' || lower === 'projects') {
    return {
      type: 'lines',
      lines: [
        { label: 'drwxr-xr-x', value: 'jobtrack/             [React, Node, MongoDB] -> live', accent: true },
        { label: 'drwxr-xr-x', value: 'bookbazaar/           [React, Node, MongoDB] -> live', accent: true },
        { label: 'drwxr-xr-x', value: 'terraform-aws-3tier/  [Terraform, AWS VPC, IaC]' },
        { label: 'drwxr-xr-x', value: 'cicd-k8s-pipeline/    [Jenkins, Docker, K8s, Grafana]' },
      ],
    };
  }

  if (lower === 'terraform plan') {
    return {
      type: 'lines',
      lines: [
        { label: '+', value: 'aws_vpc.main                  10.0.0.0/16' },
        { label: '+', value: 'aws_subnet.public_az1         10.0.1.0/24' },
        { label: '+', value: 'aws_subnet.private_az1        10.0.2.0/24' },
        { label: 'Plan:', value: '3 to add, 0 to change, 0 to destroy.', accent: true },
      ],
    };
  }

  if (lower === 'kubectl get pods') {
    return {
      type: 'lines',
      lines: [
        { label: 'jobtrack-api-7d9c', value: '1/1   Running   0 restarts', accent: true },
        { label: 'bookbazaar-web-4f2a', value: '1/1   Running   0 restarts', accent: true },
        { label: 'prometheus-server-0', value: '1/1   Running   0 restarts', accent: true },
        { label: 'grafana-dash-6b8d', value: '1/1   Running   0 restarts', accent: true },
      ],
    };
  }

  if (lower === 'contact') {
    return {
      type: 'text',
      text: 'email: iamanirudh2902@gmail.com | portfolio: https://anirudht.vercel.app',
    };
  }

  if (lower === 'help') {
    return {
      type: 'text',
      text: 'Available commands: neofetch, whoami, uname -a, ls -la projects/, terraform plan, kubectl get pods, contact, clear',
    };
  }

  return {
    type: 'error',
    text: `zsh: command not found: ${cmd}. Type "help" for available commands.`,
  };
}

export default function DevTerminal() {
  const [history, setHistory] = useState(INITIAL_OUTPUT);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      setCmdHistory((prev) => [trimmed, ...prev]);
      setHistoryIdx(-1);
      return;
    }

    const result = executeCommand(trimmed);
    setHistory((prev) => [...prev, { type: 'cmd', text: trimmed }, result]);
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <section
      id="terminal"
      className="scroll-mt-8 py-16 sm:py-24 border-b border-[var(--border)] theme-transition"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2">
              Interactive Shell
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              Click a command or type directly below to inspect my Dev, Linux &amp;
              DevOps environment.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-secondary)]">
            anirudh@cloud-dev ~ zsh
          </span>
        </div>

        {/* Terminal Window */}
        <div
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Top Bar + Quick Command Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border)] bg-[var(--canvas)]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full border border-[var(--border-hover)] bg-[var(--surface)]"></span>
              <span className="w-2.5 h-2.5 rounded-full border border-[var(--border-hover)] bg-[var(--surface)]"></span>
              <span className="w-2.5 h-2.5 rounded-full border border-emerald-500/60 bg-emerald-500/20"></span>
              <span className="ml-2 text-[11px] font-mono text-[var(--text-secondary)]">
                ~/anirudh/workspace
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand(cmd);
                  }}
                  className="px-2 py-1 rounded text-[11px] font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-emerald-500/50 transition-colors"
                >
                  $ {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div
            ref={scrollRef}
            className="p-4 sm:p-6 font-mono text-xs sm:text-sm space-y-3 h-72 sm:h-80 overflow-y-auto"
          >
            {history.map((entry, idx) => {
              if (entry.type === 'cmd') {
                return (
                  <div key={idx} className="flex items-center gap-2 text-[var(--text-primary)]">
                    <span className="text-emerald-500 flex-shrink-0">anirudh@cloud:~$</span>
                    <span>{entry.text}</span>
                  </div>
                );
              }

              if (entry.type === 'lines') {
                return (
                  <div key={idx} className="pl-2 border-l border-[var(--border)] space-y-1">
                    {entry.lines.map((line, lIdx) => (
                      <div key={lIdx} className="flex flex-wrap gap-x-3 gap-y-0.5">
                        <span className="text-[var(--text-secondary)] min-w-[7.5rem]">
                          {line.label}
                        </span>
                        <span
                          className={
                            line.accent
                              ? 'text-emerald-500 font-medium'
                              : 'text-[var(--text-primary)]'
                          }
                        >
                          {line.value}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }

              if (entry.type === 'error') {
                return (
                  <div key={idx} className="text-amber-500">
                    {entry.text}
                  </div>
                );
              }

              return (
                <div key={idx} className="text-[var(--text-secondary)] leading-relaxed">
                  {entry.text}
                </div>
              );
            })}

            {/* Live Prompt Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <span className="text-emerald-500 flex-shrink-0">anirudh@cloud:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (e.g. help)"
                aria-label="Terminal command input"
                className="w-full bg-transparent text-[var(--text-primary)] placeholder-[var(--text-secondary)]/60 focus:outline-none"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
