import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-12 sm:py-16 border-b border-[var(--border)] theme-transition">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            SECTION // 02
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Full-stack web applications and cloud engineering solutions spanning
            the MERN stack, infrastructure as code, containers, and CI/CD
            pipelines.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.projects.map((project, idx) => (
            <div
              key={idx}
              className="hairline-card rounded-xl p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
                  <span className="text-[11px] font-mono font-medium tracking-wider text-[var(--text-secondary)] uppercase">
                    {project.index}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2.5 tracking-tight group-hover:text-[var(--text-primary)]">
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Monospace Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono border border-[var(--border)] bg-[var(--canvas)] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-vercel-primary w-full justify-between group/live"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        <span>Live Demo</span>
                      </span>
                      <span className="text-sm transition-transform duration-150 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5">
                        ↗
                      </span>
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-vercel-secondary w-full justify-between group/link"
                  >
                    <span>{project.liveUrl ? 'Repository' : 'View Project Repository'}</span>
                    <span className="text-sm transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
