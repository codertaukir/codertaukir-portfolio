# Taukir Khan (`@codertaukir`) — Developer Portfolio

Interactive developer portfolio for **Taukir Khan** — Full-Stack Developer, Systems Programmer, and creator of **[MITRDB](https://github.com/codertaukir/MITRDB)** (a transactional database engine written from scratch in Rust).

---

## ✨ Highlights

- **Interactive Constellation Canvas** — Real-time HTML5 Canvas particle network with mouse repulsion and dynamic node linking.
- **3-Layer Page Wipe Transitions** — Smooth multi-layer Framer Motion page transitions across all sections (`Home`, `About`, `Services`, `Work`, `How I Work`, and `Contact`).
- **All 12 Real GitHub Repositories** — Showcases **MITRDB** (Rust 2024, B+Tree, MVCC, ARIES WAL), **AI English Coach**, **E-Shopy** (React 19), **BiteDash**, **Audius Music Player**, **Property Rental**, **Gaming Deals**, **Gemini Clone**, **JPG2PDF-Linux**, and **Reel Downloader (Frontend & API)**.
- **Zero External Raster Dependencies** — Built entirely with custom SVG geometry, kinetic typography (`Sora` & `JetBrains Mono`), and translucent dark-glass UI.
- **Dynamic Dock Navigation** — Floating navigation dock that stays hidden on the landing screen and animates smoothly from the bottom when exploring inner sections, plus full keyboard arrow navigation (`←` / `→`).

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS v4 |
| **Animations** | Motion (`motion/react` / Framer Motion) |
| **Icons** | Lucide React + Custom Brand SVGs |
| **Typography** | `Sora` & `JetBrains Mono` |

---

## 📂 Project Structure

```text
├── index.html                  # Entry HTML, Google Fonts (Sora & JetBrains Mono) & SEO meta
├── package.json                # Scripts & dependencies
├── vite.config.ts              # Vite + Tailwind v4 configuration
└── src/
    ├── App.tsx                 # Root layout, route state, transitions & keyboard navigation
    ├── index.css               # Global Tailwind v4 styles, typography & keyframe utilities
    ├── main.tsx                # React DOM mount
    ├── variants.ts             # Framer Motion directional fadeIn & transition variants
    ├── components/
    │   ├── Header.tsx          # Top brand header (codertaukir.) & social icon links
    │   ├── Nav.tsx             # Animated floating navigation dock
    │   ├── ParticlesContainer.tsx # Interactive HTML5 Canvas particle constellation
    │   └── Transition.tsx      # 3-layer purple slide-wipe page transition
    └── views/
        ├── HomeView.tsx        # Hero section with live typing tagline & spinning MY PROJECTS badge
        ├── AboutView.tsx       # Animated stats, tech skills, MITRDB roadmap & credentials
        ├── ServicesView.tsx    # Freelance & engineering services carousel
        ├── WorkView.tsx        # Paginated showcase of all 12 GitHub repositories & live Vercel demos
        ├── TestimonialsView.tsx # "How I Work" engineering principles slider
        └── ContactView.tsx     # Direct social & collaboration channels
```

---

## 🚀 Getting Started Locally

### 1. Clone the repository

```bash
git clone https://github.com/codertaukir/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm run preview
```

---

## 🌐 Featured Projects Included

1. **[MITRDB](https://github.com/codertaukir/MITRDB)** — Transactional database engine in Rust (`v0.1.0`) with B+Tree storage, MVCC snapshot isolation, and ARIES-style WAL crash recovery (`40k rows/sec` inserts, `~300 µs` point lookups).
2. **[AI English Coach](https://speeking-ai.vercel.app)** — Voice & conversational AI English learning app ([GitHub](https://github.com/codertaukir/ai-english-coach)).
3. **[E-Shopy](https://e-shopyy.vercel.app/)** — React 19 + Redux Toolkit e-commerce storefront ([GitHub](https://github.com/codertaukir/e-shopy)).
4. **[BiteDash](https://bitewithdash.vercel.app/)** — Single-page food delivery application ([GitHub](https://github.com/codertaukir/BiteDash)).
5. **[Audius Music Player](https://coder-player.vercel.app/)** — Live audio streaming & playlists powered by the Audius API ([GitHub](https://github.com/codertaukir/music-player)).
6. **[Property Rental](https://property-rentaly.vercel.app/)** — Real estate listing & property enquiry platform ([GitHub](https://github.com/codertaukir/property-rental)).
7. **[Gaming Deals](https://github.com/codertaukir/gaming-deals)** — TypeScript game price comparison marketplace.
8. **[Gemini Clone](https://github.com/codertaukir/gemini-clone)** — Conversational AI interface with React Context API.
9. **[JPG2PDF-Linux](https://github.com/codertaukir/JPG2PDF-Linux)** — Portable batch image-to-PDF utility for Linux (`Fedora` / `Kali`).
10. **[Reel Downloader UI](https://reel-downl-fnd.vercel.app)** & **[Backend API](https://github.com/codertaukir/reel-downl-backend)** — Decoupled React client and Node/Express media stream API.

---

## 🤝 Connect with Me

- **GitHub:** [@codertaukir](https://github.com/codertaukir)
- **LinkedIn:** [linkedin.com/in/codertaukir](https://linkedin.com/in/codertaukir)
- **Instagram:** [instagram.com/codertaukir](https://instagram.com/codertaukir)

---

*Built by **Taukir Khan** (`@codertaukir`) — Calm engineering, real systems.*
