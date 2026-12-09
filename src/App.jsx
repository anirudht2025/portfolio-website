import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DevTerminal from './components/DevTerminal';
import Skills from './components/Skills';
import Projects from './components/Projects';
// import PixelRunner from './components/PixelRunner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import PixelGridBackground from './components/PixelGridBackground';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light') return false;
    if (stored === 'dark') return true;
    return true; // Default to Dark Mode as requested
  });
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen flex flex-col font-mono theme-transition bg-[var(--canvas)] text-[var(--text-primary)]">
      <PixelGridBackground />
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setIsPaletteOpen(true)}
      />
      <main className="relative z-10 flex-grow">
        <Hero />
        <DevTerminal />
        <Skills />
        <Projects />
        {/* <PixelRunner /> */}
        <Contact />
      </main>
      <Footer />
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
