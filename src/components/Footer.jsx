import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-8 theme-transition">
      <div className="w-full px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-secondary)]">
        <div className="flex items-center gap-2">
          <span>© 2026 {portfolioData.name}. Built with precision.</span>
        </div>

        <div>
          <a
            href="#"
            className="hover:text-[var(--text-primary)] transition-colors flex items-center gap-1"
          >
            <span>Back to top</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
