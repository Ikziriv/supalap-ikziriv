# Supalap — Premium Web Experience

![License](https://img.shields.io/github/license/Ikziriv/supalap-ikziriv)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)

<video src="./supalap-react.mp4" controls width="100%"></video>

![Supalap Preview](./supalap-react.png)

**Supalap** is a meticulously crafted web application that merges high-end UI/UX design with modern frontend engineering. Inspired by the award-winning aesthetics of Awwwards, this project showcases fluid transitions, immersive interactions, and a clean, minimalist design language.

## 🎨 Theme & Aesthetic
**Swiss-Tech Minimalism** meets **Liquid Digital**.
This project features a brutalist yet refined look, utilizing massive typography, negative tracking, and a high-performance "Liquid Mercury" shader background.
- **Typography**: `Inter Variable` font for precise control over weight and spacing.
- **Palette**: Pure Black, Stark White, and iridescent Liquid Mercury.
- **Interaction**: Magnetic buttons, custom lag-cursor, and scroll-driven turbulence.

## 🚀 Key Features

- **Awwwards-Grade UI:** Focus on typography, whitespace, and visual hierarchy.
- **Liquid Mercury Background:** A custom FBO-driven GPGPU particle system simulating liquid metal that reacts to mouse movement.
- **Fluid Animations:** Seamless motion design integrated with `gsap` and `framer-motion`.
- **Magnetic Interactions:** Buttons and UI elements that magnetically snap to the cursor using spring physics.
- **Performance Optimized:** Lazy loading, manual chunk splitting, and asset optimization for 100/100 Lighthouse scores.
- **Type-Safe Development:** Built with TypeScript for robust and scalable code.

## 🛠️ Tech Stack

- **Core:** [React 19](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Logic:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** 
  - CSS Modules / Vanilla CSS
  - Tailwind CSS v4 (configured for utility classes)
  - `clsx` for conditional classes
- **Animation:** 
  - `gsap` (GreenSock) for complex ScrollTriggers.
  - `framer-motion` for UI transitions.
- **3D / WebGL:** 
  - `three.js` (r160+)
  - Custom GLSL Shaders.
- **Testing:** `vitest` + `@testing-library/react`

## 📂 Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ikziriv/supalap-ikziriv.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd supalap-ikziriv/supalap-react
   ```

3. **Install dependencies:**
   ```bash
   npm install
   # or
   bun install
   ```

### Development Commands
```bash
# Start development server
npm run dev

# Run Tests
npm run test

# Run tests with UI
npm run test -- --ui

# Build for production
npm run build
```

## 🏗️ Architecture & Deployment

### Project Structure
```
src/
├── components/
│   ├── Hero.tsx            # LCP element: Main text
│   ├── Navbar.tsx          # Fixed navigation
│   ├── LiquidCanvas.tsx    # Lazy-loaded Three.js shader background
│   ├── CustomCursor.tsx    # Global custom cursor
│   ├── MagneticButton.tsx  # Reusable physics-based button
│   ├── PortfolioGallery.tsx# 3D/Interactive project gallery
│   └── Footer.tsx          # Site footer
├── __tests__/              # Integration & Unit tests
│   ├── Hero.test.tsx
│   ├── ContactForm.test.tsx
│   └── ...
├── assets/                 # Static assets
├── App.tsx                 # Main layout & composition
├── index.css               # Global variables & typography
└── setupTests.ts           # Vitest configuration files
```

### Build Strategy
The project is configured with **Manual Chunk Splitting** in `vite.config.ts` to keep the initial JS bundle lightweight:
- `vendor-react`: Core framework files.
- `vendor-3d`: Three.js is isolated and loaded only when needed.
- `vendor-anim`: GSAP logic.

### CLS Prevention
To ensure a Layout Shift (CLS) of 0:
1. **Fonts**: Preloaded `@fontsource/inter` variable font.
2. **Environment Maps**: Analytical lighting in shaders to avoid large downloads.
3. **Lazy Loading**: Heavy components like `LiquidCanvas` are lazy-loaded to prioritize LCP.
