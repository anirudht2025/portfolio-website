import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolioData.socials.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setFeedback(`✓ Opening your email client to send message to ${portfolioData.socials.email}...`);

    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n---\nSender: ${formData.name}\nEmail: ${formData.email}`
    );
    const mailtoUri = `mailto:${portfolioData.socials.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoUri;
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFeedback(null), 6000);
    }, 400);
  };

  return (
    <section id="contact" className="scroll-mt-16 py-12 sm:py-16 theme-transition">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Editorial Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                SECTION // 03
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
                Contact me!
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                I’m always open to new opportunities, collaborations, or just a
                friendly chat. Whether you have a project in mind or simply want
                to connect, feel free to reach out — I’d love to hear from you.
              </p>
            </div>

            {/* Quick Info Cards */}
            <div className="space-y-3">
              {/* Email Card */}
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md border border-[var(--border)] bg-[var(--canvas)] flex items-center justify-center text-[var(--text-primary)]">
                    <svg
                      className="w-4 h-4 stroke-current fill-none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-[var(--text-secondary)]">
                      DIRECT EMAIL
                    </div>
                    <a
                      href={`mailto:${portfolioData.socials.email}`}
                      className="text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:underline"
                    >
                      {portfolioData.socials.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email to clipboard"
                  className={`p-2 rounded border border-[var(--border)] bg-[var(--canvas)] text-xs font-mono transition-colors ${
                    copied
                      ? 'text-emerald-500 border-emerald-500 font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              {/* Social Fast Links (GitHub, LinkedIn, LeetCode) */}
              <div className="grid grid-cols-3 gap-2.5">
                {/* GitHub - Green on hover */}
                <a
                  href={portfolioData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500 flex items-center justify-between transition-colors group"
                >
                  <span className="text-xs font-mono text-[var(--text-secondary)] group-hover:text-emerald-500 transition-colors">
                    GitHub
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] group-hover:text-emerald-500 transition-colors">↗</span>
                </a>

                {/* LinkedIn - Blue on hover */}
                <a
                  href={portfolioData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[#0A66C2] flex items-center justify-between transition-colors group"
                >
                  <span className="text-xs font-mono text-[var(--text-secondary)] group-hover:text-[#0A66C2] transition-colors">
                    LinkedIn
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] group-hover:text-[#0A66C2] transition-colors">↗</span>
                </a>

                {/* LeetCode - Yellow on hover */}
                <a
                  href={portfolioData.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[#FFA116] flex items-center justify-between transition-colors group"
                >
                  <span className="text-xs font-mono text-[var(--text-secondary)] group-hover:text-[#FFA116] transition-colors">
                    LeetCode
                  </span>
                  <span className="text-xs text-[var(--text-secondary)] group-hover:text-[#FFA116] transition-colors">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="hairline-card rounded-xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="form-input-vercel"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="form-input-vercel"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Let's build something scalable..."
                    className="form-input-vercel resize-y"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-vercel-primary w-full sm:w-auto"
                  >
                    <span>{isSubmitting ? 'Opening Mail...' : 'Send Message'}</span>
                    <svg
                      className="w-4 h-4 stroke-current fill-none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </button>
                </div>

                {/* Feedback status */}
                {feedback && (
                  <div className="p-3 rounded-md text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    {feedback}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
