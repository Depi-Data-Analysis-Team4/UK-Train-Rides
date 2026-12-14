# RailPulse UK — End-to-End Motion Scrollytelling & Executive Intelligence (v5.1)

A production-grade, motion-led **Next.js + TypeScript + Tailwind CSS + GSAP ScrollTrigger + Framer Motion + Lenis** web experience telling the complete engineering and forensic story of **UK Train Rides Analytics (RailPulse UK — DEPI Data Analytics Track, Team 4)**, with the full interactive **v5.1 Live Dashboard** (`6 analytical pages + Landing + Station Deep-Dive + 5 custom numeric KPI ribbons + 49 Vector-SVG visuals`) embedded directly inside.

## Tech Stack
- **Framework:** Next.js 14 (App Router, Static Export ready for GitHub Pages & Vercel) + TypeScript
- **Styling:** Tailwind CSS + Midnight Liquid Glass semantic tokens (`src/styles/tokens.css`)
- **Motion & Scroll Choreography:**
  - **Lenis** smooth scroll inertia synced directly to `gsap.ticker`
  - **GSAP ScrollTrigger** pinned horizontal showcase gallery (auto-responsive vertical stack on mobile & `prefers-reduced-motion`), scrubbed railway progress track, and staggered reveals
  - **Framer Motion** spring-animated **Focus World / Science Inspector** modals & popups, magnetic CTAs, and `layoutId` filter pills

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to GitHub Pages (Automatic)
1. Push this repository to GitHub on the `main` branch.
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` automatically sets `NEXT_PUBLIC_BASE_PATH=/<your-repo-name>`, builds `out/`, and publishes your live URL.

## Deploy to Vercel (1-Click)
Import the GitHub repository in [Vercel](https://vercel.com) — zero configuration needed (`NEXT_PUBLIC_BASE_PATH` stays empty at root `/`).

## Repository Structure

```text
railpulse-uk-experience/
├── .github/workflows/deploy-pages.yml   # Automated GitHub Pages CI/CD
├── public/dashboard/index.html          # Embedded 1:1 Live v5.1 Interactive Dashboard
├── src/
│   ├── app/                             # Next.js App Router (layout, page, globals)
│   ├── components/
│   │   ├── motion/                      # SmoothScrollProvider, TextReveal, Magnetic, RailScrollTrack
│   │   ├── sections/                    # 7 Full Project Chapters (Hero -> Live Dashboard)
│   │   └── ui/                          # Universal Focus World ScienceModal & Glass Header
│   ├── data/projectData.ts              # Single source of truth for all v5.1 metrics, SQL, DAX & pages
│   └── styles/tokens.css                # Midnight Liquid Glass design tokens
```

<!-- TEAM_ROLES_SECTION_TO_BE_ADDED_LATER -->
