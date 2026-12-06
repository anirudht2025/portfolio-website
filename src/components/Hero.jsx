import { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

const HEADLINE_TEXT = "Hi, I'm Anirudh.";
const BIO_TEXT =
  "Hi! I’m an IT graduate with a B.Tech in Information Technology. I’m currently focused on learning the MERN Stack to build modern full-stack web applications, while also expanding my knowledge in Cloud & DevOps. I enjoy working with technologies like MongoDB, Express.js, React, Node.js, AWS, Docker, Kubernetes, and Terraform. I’m actively seeking opportunities to apply my skills, gain real-world experience, and grow as a software developer.";

export default function Hero() {
  const [headlineChars, setHeadlineChars] = useState(0);
  const [bioChars, setBioChars] = useState(0);
  const [headlineDone, setHeadlineDone] = useState(false);
  const [bioDone, setBioDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolioData.socials.email}`;
    }
  };

  // 1. Slow Typing for Display Headline (Hi, I'm Anirudh.)
  useEffect(() => {
    if (headlineChars < HEADLINE_TEXT.length) {
      const timer = setTimeout(() => {
        setHeadlineChars((prev) => prev + 1);
      }, 75); // Slow, deliberate, editorial pace
      return () => clearTimeout(timer);
    } else {
      const pauseTimer = setTimeout(() => {
        setHeadlineDone(true);
      }, 350); // Natural pause between headline and paragraph
      return () => clearTimeout(pauseTimer);
    }
  }, [headlineChars]);

  // 2. Fast Typing for Bio Paragraph (Streams in with high energy)
  useEffect(() => {
    if (!headlineDone) return;

    if (bioChars < BIO_TEXT.length) {
      const timer = setTimeout(() => {
        // Fast streaming: 2 characters per 18ms for fluid terminal feel
        setBioChars((prev) => Math.min(prev + 2, BIO_TEXT.length));
      }, 16);
      return () => clearTimeout(timer);
    } else {
      setBioDone(true);
    }
  }, [headlineDone, bioChars]);

  // Real-time keyword highlighter for MERN Stack and Cloud & DevOps
  const renderBioContent = (text) => {
    const parts = text.split(/(MERN Stack|Cloud & DevOps)/g);
    return parts.map((part, index) => {
      if (part === 'MERN Stack' || part === 'Cloud & DevOps') {
        return (
          <span key={index} className="text-[var(--text-primary)] font-semibold">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const displayedHeadline = HEADLINE_TEXT.slice(0, headlineChars);
  const displayedBio = BIO_TEXT.slice(0, bioChars);

  return (
    <section className="relative border-b border-[var(--border)] overflow-hidden pt-14 pb-14 sm:pt-20 sm:pb-20 theme-transition">
      {/* Architectural Dot Grid Background */}
      <div className="absolute inset-0 bg-grid-dots mask-radial pointer-events-none"></div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            {/* Monospace Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {portfolioData.tagline}
              </span>
            </div>

        {/* Display Headline with Smooth Cursor */}
        <div className="min-h-[3.25rem] sm:min-h-[4.5rem] lg:min-h-[5.25rem] mb-5 flex items-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]">
            {displayedHeadline}
            {!headlineDone && (
              <span className="inline-block w-[3px] h-[0.9em] bg-emerald-500 ml-1.5 translate-y-[2px] animate-pulse"></span>
            )}
          </h1>
        </div>

        {/* Preserved Bio Paragraph with Fast Typing Stream & Zero Layout Shift */}
        <div className="min-h-[8.5rem] sm:min-h-[6.5rem] lg:min-h-[5.5rem] mb-8">
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl text-balance">
            {renderBioContent(displayedBio)}
            {headlineDone && !bioDone && (
              <span className="inline-block w-[2px] h-[1em] bg-emerald-400 ml-1 translate-y-[2px] animate-pulse"></span>
            )}
            {bioDone && (
              <span className="inline-block w-[2px] h-[1em] bg-[var(--text-secondary)] ml-1 translate-y-[2px] opacity-60 animate-pulse"></span>
            )}
          </p>
        </div>

        {/* Vercel Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-vercel-primary">
            <span>View Projects</span>
            <svg
              className="w-4 h-4 stroke-current fill-none transition-transform group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>

          <a href="#skills" className="btn-vercel-secondary">
            <svg
              className="w-4 h-4 stroke-current fill-none text-[var(--text-secondary)]"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            <span>Skills</span>
          </a>

          <a href="#contact" className="btn-vercel-secondary">
            <svg
              className="w-4 h-4 stroke-current fill-none text-[var(--text-secondary)]"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
              <span>Contact</span>
            </a>
          </div>
          </div>

          {/* Right: Architectural System Spec Card (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="hairline-card rounded-xl p-5 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border)]">
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  SYSTEM // PROFILE
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Online
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--text-secondary)]">Degree</span>
                  <span className="text-[var(--text-primary)] font-medium">B.Tech IT</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--text-secondary)]">Primary Stack</span>
                  <span className="text-[var(--text-primary)] font-medium">MERN • AWS • K8s</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--text-secondary)]">Availability</span>
                  <span className="text-[var(--text-primary)] font-medium">Open to Roles</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
                <span className="text-[11px] text-[var(--text-secondary)] truncate">
                  {portfolioData.socials.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-vercel-secondary !py-1 !px-2.5 !text-[11px] flex-shrink-0"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
