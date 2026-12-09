import { useState, useEffect, useRef, useMemo } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, isDark, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: 'skills',
        group: 'Navigation',
        label: 'Go to Skills & Technologies',
        shortcut: '01',
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'projects',
        group: 'Navigation',
        label: 'Go to Featured Projects',
        shortcut: '02',
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'contact',
        group: 'Navigation',
        label: 'Go to Contact',
        shortcut: '03',
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'game',
        group: 'Navigation',
        label: 'Play Pixel Runner',
        shortcut: 'G',
        run: () => {
          document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email Copied to Clipboard!' : `Copy Email (${portfolioData.socials.email})`,
        shortcut: 'C',
        run: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.socials.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 700);
          } catch {
            window.location.href = `mailto:${portfolioData.socials.email}`;
            onClose();
          }
        },
      },
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        shortcut: 'T',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'github',
        group: 'Links',
        label: 'Open GitHub Profile',
        shortcut: '↗',
        run: () => {
          window.open(portfolioData.socials.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        shortcut: '↗',
        run: () => {
          window.open(portfolioData.socials.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'leetcode',
        group: 'Links',
        label: 'Open LeetCode Profile',
        shortcut: '↗',
        run: () => {
          window.open(portfolioData.socials.leetcode, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copiedEmail, isDark, onClose, onToggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[16vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
          <svg
            className="w-4 h-4 text-emerald-500 flex-shrink-0 stroke-current fill-none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-xs sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] rounded border border-[var(--border)] bg-[var(--canvas)] text-[var(--text-secondary)]">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--text-secondary)]">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.run}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-xs transition-colors ${
                    active
                      ? 'bg-[var(--surface-hover)] text-[var(--text-primary)] border border-emerald-500/40'
                      : 'text-[var(--text-secondary)] border border-transparent hover:text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-emerald-500 flex-shrink-0">
                      {item.group}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--canvas)] text-[var(--text-secondary)] flex-shrink-0">
                    {item.shortcut}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
