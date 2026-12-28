# Atharav Prashant Gavhane — 3D Interactive Portfolio

A cinematic, dark-obsidian 3D portfolio website built for **Atharav Prashant Gavhane** (AI & Data Science Engineer | Full-Stack Developer).

## Highlights

- **Loader & Opening Studio Doors** leading into an interactive experience
- **Hero Section** with parallax `"PORTFOLIO"` background typography, glowing gradient name, magnetic CTAs (`View Projects`, `Download Resume`, `Quick View`), and swap-ready portrait slot (displays a holographic `AG` monogram until `public/assets/photo.jpg` is added)
- **Interactive 3D Low-Poly Office Studio** (React Three Fiber, drei, Bloom postprocessing) featuring:
  - Desk & dual animated monitors (Projects)
  - Color-coded glowing bookshelf (Skills)
  - Wall-mounted IEEE Research Paper & Government of India Copyright frames that **fly forward toward the camera when clicked**
  - Desk phone (Contact) & city skyline window
  - WebGL ErrorBoundary with a clean 2D interactive fallback
- **Featured Projects (Expanding Vertical Accordion Cards)** with 3D pop-forward cover artwork, `Live Demo` on top / `GitHub` below (auto-hidden when unavailable), IEEE & Copyright badges, and an interactive **3D Laptop/Phone Mockup** modal
- **Research & Copyright Section** with direct IEEE Xplore link and a popup PDF viewer for `public/assets/copyright_certificate_public.pdf`
- **30-Second HR Quick View Mode**: one-click high-contrast printable 2D recruiter summary
- **4 Live Color Themes**: Electric Obsidian (default), Cyber Aurora, Prism Nova, and Solar Flare
- **Ambient VFX**: floating code snippets, GPU-friendly drifting particles, cursor spotlight aura, magnetic buttons, 3D tilt cards, and scroll progress bar — all respecting `prefers-reduced-motion`

## Adding Your Personal Assets

The project workspace initially had no `assets/` directory. Place your local files here so the site automatically picks them up with zero code changes:

- `public/assets/photo.jpg` — Your portrait (replaces the holographic `AG` avatar)
- `public/assets/resume.pdf` — Your resume PDF (powers Download Resume & Resume Viewer)
- `public/assets/paper.png` — Your IEEE paper preview image
- `public/assets/copyright_certificate_public.pdf` — Public redacted copy of your copyright certificate (no addresses or QR code)

## Tech Stack

- **React 18 + Vite**
- **Three.js + React Three Fiber + drei + @react-three/postprocessing**
- **Framer Motion + GSAP ScrollTrigger**
- **Tailwind CSS**
- **Lucide React Icons**

## Content Editing

All portfolio data, links, skills, timeline entries, research, copyright, and achievements live in one single file:

```
src/data/portfolio.js
```

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment (Vercel)

```bash
npx vercel
# or connect this GitHub repo directly in Vercel
```
