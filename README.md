# Eveagle Studio - Zentry Style

Award-winning digital experiences website built with Next.js 15, GSAP, and Tailwind CSS.

## 🚀 Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── page.tsx         # Main page with all sections
│   ├── layout.tsx       # Root layout with fonts
│   └── globals.css      # Global styles
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── AnimatedTitle.tsx
│   │   └── VideoPreview.tsx
│   └── sections/        # Page sections
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Features.tsx
│       ├── Story.tsx
│       ├── TrustBar.tsx
│       ├── Agents.tsx
│       ├── Glance.tsx
│       ├── Labels.tsx
│       ├── Updates.tsx
│       ├── Contact.tsx
│       ├── Footer.tsx
│       └── LoadingScreen.tsx
├── public/
│   ├── fonts/           # Custom fonts
│   ├── videos/          # Video assets
│   └── img/             # Image assets
└── hooks/
    └── useScrollProgress.ts
```

## 🎨 Features

- **GSAP Animations** - Smooth, GPU-accelerated animations
- **ScrollTrigger** - Scroll-based animations
- **Bento Grid** - 3D tilt effect cards
- **Grain Overlay** - Cinematic film grain
- **Ambient Orbs** - Gradient background glows
- **Scroll Progress** - Top progress bar
- **Responsive** - Mobile-first design
- **Performance Optimized** - Code splitting, lazy loading

## 🛠 Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **GSAP** - Animations
- **React Use** - Scroll hooks

## 📱 Sections

1. Loading Screen
2. Navbar (floating)
3. Hero (video background)
4. About (clip animation)
5. Features (bento grid)
6. Story (parallax image)
7. TrustBar (tech stack)
8. Agents (AI workforce)
9. Glance (stats)
10. Labels (clients)
11. Updates (projects)
12. Contact (form)
13. Footer

## 🎯 Performance Targets

- LCP < 2.5s
- FCP < 1.5s
- CLS < 0.1
- 60fps animations
- < 200KB initial bundle

## 📄 License

MIT
# Zentry
