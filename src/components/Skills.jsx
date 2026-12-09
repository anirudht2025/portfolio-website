import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

// Authentic AWS Vector with dynamic theme contrast
function AwsIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
      <path
        className="fill-[var(--text-primary)]"
        d="M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Zm0 0"
      />
      <path
        fill="#FF9900"
        d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z"
      />
    </svg>
  );
}

function RenderIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0 fill-[var(--text-primary)]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.263.007c-3.121-.147-5.744 2.109-6.192 5.082-.018.138-.045.272-.067.405-.696 3.703-3.936 6.506-7.828 6.506a7.9 7.9 0 0 1-3.83-.986.235.235 0 0 0-.345.207V24h12v-7.953a4.045 4.045 0 0 1 4.045-4.047h2.144c3.33 0 5.993-2.838 5.808-6.205C23.82 2.662 21.397.154 18.263.007Z" />
    </svg>
  );
}

const CUSTOM_ICONS = {
  aws: AwsIcon,
  render: RenderIcon,
};

const SKILL_NOTES = {
  React: 'Component-driven SPAs, hooks, and interactive UI state (JobTrack, BookBazaar).',
  'Next.js': 'Server-rendered React apps, routing, and edge-ready web architecture.',
  TypeScript: 'Type-safe frontend & backend interfaces with predictable refactoring.',
  JavaScript: 'Modern ES6+ async workflows, DOM APIs, and full-stack application logic.',
  Tailwind: 'Utility-first design systems, responsive grids, and hairline UI tokens.',
  HTML5: 'Semantic markup, accessibility landmarks, and clean document structure.',
  CSS3: 'Custom properties, keyframe animations, and responsive layout precision.',
  Bootstrap: 'Rapid responsive prototyping and grid-based component layouts.',
  Angular: 'Structured TypeScript SPA modules, services, and reactive forms.',
  'Node.js': 'Event-driven backend services, REST APIs, and CLI automation.',
  'Express.js': 'Modular middleware, routing, and API controllers for MERN backends.',
  MongoDB: 'Schema modeling, aggregation queries, and Atlas cloud persistence.',
  Python: 'Automation scripts, backend tooling, and algorithmic problem solving.',
  Git: 'Clean branching workflows, rebasing, and collaborative version control.',
  Vercel: 'Zero-config frontend CI/CD previews and production edge deployments.',
  Render: 'Managed Node.js/Express API hosting paired with cloud databases.',
  AWS: 'EC2, S3, VPC networking, IAM, and scalable cloud infrastructure.',
  Linux: 'RHEL 9 & Ubuntu server administration, shell scripting, and permissions.',
  Docker: 'Multi-stage Dockerfiles, Compose stacks, and reproducible containers.',
  Kubernetes: 'Rolling deployments, service discovery, and pod health probes.',
  Terraform: 'Declarative 3-tier AWS VPC, subnet, and gateway provisioning.',
  Ansible: 'Idempotent server configuration, SELinux hardening, and playbooks.',
  Jenkins: 'Automated CI/CD pipelines for build, test, and container delivery.',
  Prometheus: 'Time-series metrics scraping and cluster health alerting.',
  Grafana: 'Real-time operational dashboards for workloads and node telemetry.',
};

function SkillIcon({ skill }) {
  const CustomIcon = skill.customIcon ? CUSTOM_ICONS[skill.customIcon] : null;
  if (CustomIcon) return <CustomIcon />;
  return (
    <img
      src={skill.icon}
      alt={`${skill.name} logo`}
      className={`w-5 h-5 object-contain flex-shrink-0 ${skill.invertDark ? 'dark:invert' : ''}`}
      loading="lazy"
    />
  );
}

export default function Skills() {
  const [expandedTag, setExpandedTag] = useState(null);

  const activeCategory = portfolioData.skillCategories.find(
    (cat) => cat.tag === expandedTag
  );

  const toggleCategory = (tag) => {
    setExpandedTag((prev) => (prev === tag ? null : tag));
  };

  return (
    <section
      id="skills"
      className="scroll-mt-8 py-16 sm:py-24 border-b border-[var(--border)] theme-transition"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
              Skills &amp; Technologies
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              Click any track below to inspect the full stack breakdown.
            </p>
          </div>
          {expandedTag && (
            <button
              type="button"
              onClick={() => setExpandedTag(null)}
              className="btn-vercel-secondary !py-1.5 !px-3 !text-xs self-start sm:self-auto"
            >
              Close Details ×
            </button>
          )}
        </div>

        {/* 3 Alternating Marquee Rows */}
        <div className="space-y-4">
          {portfolioData.skillCategories.map((cat, idx) => {
            const isOpen = expandedTag === cat.tag;
            const directionClass =
              idx % 2 === 0 ? 'animate-marquee-left' : 'animate-marquee-right';
            // Duplicate twice per half so -50% loops seamlessly on ultrawide monitors
            const trackItems = [
              ...cat.skills,
              ...cat.skills,
              ...cat.skills,
              ...cat.skills,
            ];

            return (
              <div
                key={cat.tag}
                onClick={() => toggleCategory(cat.tag)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCategory(cat.tag);
                  }
                }}
                aria-expanded={isOpen}
                className={`group rounded-xl border transition-colors cursor-pointer overflow-hidden ${
                  isOpen
                    ? 'border-emerald-500/60 bg-[var(--surface-hover)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500/40'
                }`}
              >
                {/* Row Header */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-500">
                      {cat.tag}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {cat.title}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                    {isOpen ? 'Hide ▴' : `Inspect (${cat.skills.length}) ▾`}
                  </span>
                </div>

                {/* Infinite Scrolling Track */}
                <div className="py-3 overflow-hidden mask-marquee">
                  <div className={directionClass}>
                    {trackItems.map((skill, sIdx) => (
                      <div
                        key={`${cat.tag}-${skill.name}-${sIdx}`}
                        className="mx-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--canvas)] flex-shrink-0"
                      >
                        <SkillIcon skill={skill} />
                        <span className="text-xs font-mono text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expanded Detailed Breakdown Panel */}
        {activeCategory && (
          <div className="mt-6 rounded-xl border border-emerald-500/40 bg-[var(--surface)] p-5 sm:p-6">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[var(--border)]">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-500">
                  {activeCategory.category} · {activeCategory.tag}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] tracking-tight mt-0.5">
                  {activeCategory.title}
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-secondary)]">
                {activeCategory.skills.length} technologies
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeCategory.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--canvas)] flex items-start gap-3"
                >
                  <div className="mt-0.5">
                    <SkillIcon skill={skill} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">
                      {skill.name}
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                      {SKILL_NOTES[skill.name] || 'Core engineering technology.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
