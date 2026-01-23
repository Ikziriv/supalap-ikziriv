# SUPALAP CREATIVE / IKZIRIV (React)
# Swiss Style Design

A high-end, award-winning creative agency landing page featuring a "Swiss-Tech Minimalist" aesthetic and a high-performance "Liquid Mercury" shader background.

## 🎨 Theme & Aesthetic
**Swiss-Tech Minimalism** meets **Liquid Digital**.
- **Typography**: Massive, negative-tracking headers using `Inter Variable` for a brutalist yet refined look.
- **Palette**: Pure Black, Stark White, and iridescent Liquid Mercury.
- **Interaction**: Magnetic buttons, custom lag-cursor, and scroll-driven turbulence.

## ✨ Features
- **Liquid Mercury Background**: A custom FBO-driven GPGPU particle system (or analytical shader) simulating liquid metal that reacts to mouse movement.
- **Magnetic Interactions**: Buttons and UI elements that magnetically snap to the cursor using spring physics.
- **Smooth Scroll**: Integrated `lenis` for buttery smooth scroll experiences.
- **Custom Cursor**: A lagged, blended cursor that enhances the immersive feel.
- **Responsive Design**: Fully responsive layout that maintains the brutalist aesthetic across devices.
- **Performance Optimized**: Lazy loading, manual chunk splitting, and asset optimization for 100/100 Lighthouse scores.

## 🛠️ Technical Stack
- **Framework**: React 19 + Vite 6
- **Language**: TypeScript
- **Styling**: 
  - CSS Modules / Vanilla CSS (with CSS Variables for design tokens)
  - `clsx` for conditional classes
  - Tailwind CSS v4 (configured for utility classes)
- **Animation**: 
  - `gsap` (GreenSock) for complex ScrollTriggers and timelines.
  - `framer-motion` for UI transitions and spring physics.
- **3D / WebGL**: 
  - `three.js` (r160+)
  - Custom GLSL Shaders for the liquid effect.
- **Fonts**: `@fontsource-variable/inter` for performance and flexibility.
- **Testing**: `vitest` + `@testing-library/react`

## 🚀 Deployment & Build

### Asset Strategy (CLS Prevention)
To ensure a Layout Shift (CLS) of 0:
1. **Fonts**: We use `@fontsource/inter` variable font.
   - **Strategy**: Preload the woff2 file in `index.html` if critical, or rely on Fontsource's CSS injection which handles `font-display: swap`.
2. **Environment Maps**: The Liquid background uses analytical lighting in the shader, avoiding large `.exr` downloads.
3. **Lazy Loading**: The heavy `LiquidCanvas` component is `React.lazy` loaded to prioritize the LCP (Largest Contentful Paint).

### Build Implementation
The project is configured with **Manual Chunk Splitting** in `vite.config.ts` to keep the initial JS bundle lightweight:
- `vendor-react`: Core framework files.
- `vendor-3d`: Three.js (~600kb parsed) is isolated and loaded only when needed.
- `vendor-anim`: GSAP logic.

### Commands
```bash
# Install dependencies (use bun or npm)
npm install
# or
bun install

# Start development server
npm run dev

# Run Tests
npm run test

# Build for production
npm run build
# Output will be in /dist ready for any static host (Vercel/Netlify)
```

## 📂 Project Structure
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

## 🧪 Testing
The project uses **Vitest** for unit and integration testing.

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test -- --ui

# Run coverage
npm run test -- --coverage
```
