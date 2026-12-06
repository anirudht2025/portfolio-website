# AGENTS.md — Developer & AI Agent Guidelines

This repository contains the personal portfolio of **Anirudh** (Full-Stack Developer & Cloud/DevOps Engineer), built with **Vite + React + Tailwind CSS + ESLint**.

---

## 1. Core Design Philosophy & Guardrails

- **Aesthetic**: Architectural precision inspired by **Vercel** (`vercel.com`), **Geist UI**, and **Linear**.
- **Visual System**: Razor-thin `1px` hairline borders (`border-[var(--border)]`), elevated surfaces (`bg-[var(--surface)]`), generous whitespace, tight typography tracking (`tracking-tight`), and architectural dot-grid patterns.
- **Anti-AI Guardrails (Strict)**:
  - **NO** purple/indigo/cyan neon gradients, glowing orbs, or glassmorphism blur blobs.
  - **NO** generic SaaS 3D illustrations or cartoon icons.
  - **NO** emojis in headings or titles.
  - **NO** circular portrait headshots.
- **Typography Stack**: **Geist Sans**, **Geist Mono**, **Inter**, and **JetBrains Mono**.

---

## 2. Vercel Design System Tokens

Colors are defined via CSS custom properties in `src/index.css` and applied dynamically via the `dark` class on `<html>`:

| Token | Dark Mode (Default) | Light Mode |
|---|---|---|
| `--canvas` | `#000000` | `#FFFFFF` |
| `--surface` | `#0A0A0A` | `#FAFAFA` |
| `--surface-hover` | `#111111` | `#F4F4F5` |
| `--border` | `#222222` | `#EAEAEA` |
| `--border-hover` | `#444444` | `#999999` |
| `--text-primary` | `#EDEDED` | `#171717` |
| `--text-secondary` | `#888888` | `#666666` |
| `--btn-primary-bg` | `#EDEDED` | `#171717` |
| `--btn-primary-text` | `#000000` | `#FFFFFF` |

---

## 3. Project Structure & Source Code Map

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Sticky header, status dot, social icons & Sun/Moon switch
│   │   ├── Hero.jsx         # 2-phase typing effect, live keyword highlights & action CTAs
│   │   ├── Skills.jsx       # 3 Bento categories, Devicon CDN icons & theme-adaptive AWS SVG
│   │   ├── Projects.jsx     # 4 featured engineering projects with live repo links
│   │   ├── Contact.jsx      # Native mailto: engine, copy email button & feedback toast
│   │   └── Footer.jsx       # Minimalist footer with social links & back to top
│   ├── data/
│   │   └── portfolioData.js # Single source of truth for projects, skills & socials
│   ├── App.jsx              # Root component & Dark/Light theme state
│   ├── main.jsx             # React DOM entry point
│   └── index.css            # Tailwind directives, CSS variables & hairline card classes
├── index.html               # Vite HTML template with Google Fonts & anti-FOUC script
├── vite.config.js           # Vite + React plugin configuration
├── tailwind.config.js       # Tailwind configuration with Geist typography
├── eslint.config.js         # ESLint configuration
├── package.json
└── AGENTS.md                # This instruction file
```

---

## 4. Key Implementation Rules for Future Edits

### Data Edits
- When adding, editing, or reordering **Skills**, **Projects**, or **Social Links**, modify `src/data/portfolioData.js`. Do not hardcode project or skill data inside individual component files.

### Skill Icons
- Use official **Devicon CDN** SVG URLs:
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/<name>/<name>-original.svg`
- For icons with black marks (like **Next.js**, **Express.js**, **Vercel**), add `invertDark: true` in `portfolioData.js` so they render crisp white in dark mode.
- **AWS**: Rendered as an inline SVG with `fill-[var(--text-primary)]` and Amazon Orange `#FF9900` smile to prevent CDN 404s and contrast issues.

### Social Link Hover Colors
- **GitHub**: Green (`hover:text-emerald-500` / `hover:border-emerald-500`).
- **LinkedIn**: Blue (`hover:text-[#0A66C2]` / `hover:border-[#0A66C2]`).
- **LeetCode**: Yellow/Amber (`hover:text-[#FFA116]` / `hover:border-[#FFA116]`).

### Contact Form & Email Handling
- The contact form uses a **100% native `mailto:` engine**.
- Do not introduce third-party forms or APIs without explicit user consent. Native `mailto:` guarantees zero cost, zero data collection, and 100% privacy.

---

## 5. Development & Pre-Push Verification Routine

> [!IMPORTANT]
> **User Requirement**: Always run **`npm run lint`** and **`npm run build`** before committing or pushing changes.

```bash
# 1. Local Development
npm run dev

# 2. Automated Code Quality Check (must pass with 0 errors)
npm run lint

# 3. Production Build Compilation (must bundle without errors)
npm run build

# 4. Stage & Commit
git add .
git commit -m "feat/fix: describe your changes"
git push
```
