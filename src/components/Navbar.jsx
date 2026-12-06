import { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDark, onToggleTheme, onOpenPalette }) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md theme-transition">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand / Status */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="text-base sm:text-lg font-semibold tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-opacity"
          >
            {portfolioData.name}
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for roles
          </span>
        </div>

        {/* Right: Navigation, Command Palette, Socials, Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Text Links with Active Section Indicator */}
          <nav className="hidden md:flex items-center gap-5 text-xs font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`inline-flex items-center gap-1.5 transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open Command Palette"
            title="Command Palette (Cmd/Ctrl + K)"
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-emerald-500/40 transition-colors"
          >
            <span>⌘K</span>
          </button>

          {/* Divider */}
          <div className="hidden md:block h-4 w-px bg-[var(--border)] theme-transition"></div>

          {/* Social Icon Links */}
          <div className="flex items-center gap-1">
            {/* GitHub - Green on hover */}
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub (anirudht2025)"
              className="p-2 rounded-md text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-[var(--surface-hover)] transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            {/* LinkedIn - Blue on hover */}
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[#0A66C2] hover:bg-[var(--surface-hover)] transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            {/* LeetCode - Yellow on hover */}
            <a
              href={portfolioData.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              title="LeetCode (iamanirudh)"
              className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[#FFA116] hover:bg-[var(--surface-hover)] transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.607 2.6 2.6 0 0 1 .614-.472A2.814 2.814 0 0 1 7.2 9.066l3.819-4.094 4.41-4.205c.552-.526.56-1.407.019-1.944A1.376 1.376 0 0 0 13.483 0zm-2.88 5.9c-.358 0-.706.14-1.01.41L5.18 10.42c-.596.568-.616 1.503-.048 2.1.568.597 1.503.617 2.1.049l4.413-4.11a1.49 1.49 0 0 0 .048-2.1 1.47 1.47 0 0 0-1.088-.459zm7.608 4.77a1.376 1.376 0 0 0-1.378 1.374v.006a1.376 1.376 0 0 0 1.378 1.374h4.133c.76 0 1.376-.615 1.376-1.374a1.376 1.376 0 0 0-1.376-1.38h-4.133z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${portfolioData.socials.email}`}
              aria-label="Send Email"
              title={`Email (${portfolioData.socials.email})`}
              className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-all"
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </a>
          </div>

          {/* Divider */}
          <div className="h-4 w-px bg-[var(--border)] theme-transition"></div>

          {/* Precision Sun/Moon Theme Toggle Switch */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={onToggleTheme}
            className="relative inline-flex items-center justify-between h-8 w-[58px] rounded-full border border-[var(--border)] bg-[var(--surface)] p-[3px] cursor-pointer transition-colors focus:outline-none"
            aria-label="Toggle Dark and Light Mode"
            aria-checked={isDark ? "true" : "false"}
          >
            {/* Sliding Indicator Circle */}
            <span
              className={`absolute top-[3px] left-[3px] w-6 h-6 rounded-full bg-[var(--btn-primary-bg)] shadow-sm transition-transform duration-200 ease-out pointer-events-none ${
                isDark ? 'translate-x-[26px]' : 'translate-x-0'
              }`}
            ></span>

            {/* Sun Slot (Active in Light Mode) */}
            <span
              className={`relative z-10 w-6 h-6 flex items-center justify-center transition-colors pointer-events-none ${
                isDark ? 'text-[var(--text-secondary)]' : 'text-amber-400'
              }`}
            >
              <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2"></path>
                <path d="M12 20v2"></path>
                <path d="m4.93 4.93 1.41 1.41"></path>
                <path d="m17.66 17.66 1.41 1.41"></path>
                <path d="M2 12h2"></path>
                <path d="M20 12h2"></path>
                <path d="m6.34 17.66-1.41 1.41"></path>
                <path d="m19.07 4.93-1.41 1.41"></path>
              </svg>
            </span>

            {/* Moon Slot (Active in Dark Mode) */}
            <span
              className={`relative z-10 w-6 h-6 flex items-center justify-center transition-colors pointer-events-none ${
                isDark ? 'text-black' : 'text-[var(--text-secondary)]'
              }`}
            >
              <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
