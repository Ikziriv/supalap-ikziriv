# Supalap — Premium Web Experience

![License](https://img.shields.io/github/license/Ikziriv/supalap-ikziriv)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![TanStack](https://img.shields.io/badge/TanStack-Flashy-ff0000?style=flat&logo=react-router&logoColor=white)

<video src="./supalap-tanstack.mp4" controls width="100%"></video>

![Supalap Preview](./supalap-tanstack.png)

**Supalap (TanStack Edition)** is a meticulously crafted full-stack web application that merges high-end UI/UX design with modern frontend engineering. Powered by **TanStack Start**, this project showcases fluid transitions, immersive interactions, and a clean, minimalist design language with the power of full-stack type safety.

## 🎨 Theme & Aesthetic
**Swiss-Tech Minimalism** meets **Liquid Digital**.
This project features a brutalist yet refined look, utilizing massive typography, negative tracking, and a high-performance "Liquid Mercury" shader background.
- **Typography**: `Inter Variable` font for precise control over weight and spacing.
- **Palette**: Pure Black, Stark White, and iridescent Liquid Mercury.
- **Interaction**: Magnetic buttons, custom lag-cursor, and scroll-driven turbulence.

## 🚀 Key Features

- **Full-Stack Type Safety:** End-to-end type safety from server to client using TanStack Router and Start.
- **Awwwards-Grade UI:** Focus on typography, whitespace, and visual hierarchy.
- **Liquid Mercury Background:** A custom FBO-driven GPGPU particle system simulating liquid metal that reacts to mouse movement.
- **Fluid Animations:** Seamless motion design integrated with `gsap` and `framer-motion` (via adapters).
- **Magnetic Interactions:** Buttons and UI elements that magnetically snap to the cursor.
- **SSR & Streaming:** Powered by TanStack Start for optimal performance and SEO.
- **Modern Tooling:** Built with Biome for lightning-fast linting and formatting.

## 🛠️ Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start)
- **Routing:** [TanStack Router](https://tanstack.com/router) (File-based routing)
- **Logic:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** 
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - CSS Modules / Vanilla CSS
  - `clsx` for conditional classes
- **Animation:** 
  - `gsap` (GreenSock) for complex ScrollTriggers.
- **Data Fetching:** [TanStack Query](https://tanstack.com/query) (Deeply integrated via Loaders)
- **Quality:** [Biome](https://biomejs.dev/) (Linting & Formatting)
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
   cd supalap-ikziriv/supalap-tanstack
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

# Format code
npm run format

# Lint code
npm run lint

# Type check
npm run check

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Architecture & Deployment

### Project Structure
```
src/
├── components/          # Shared UI components
│   ├── Hero.tsx         
│   ├── Navbar.tsx       
│   └── ...
├── routes/              # File-based routing (TanStack Router)
│   ├── __root.tsx       # Root layout
│   ├── index.tsx        # Homepage
│   └── ...
├── data/                # Mock data or content
├── api/                 # API functions (if applicable)
├── entry-client.tsx     # Client entry point
├── entry-server.tsx     # Server entry point
└── router.tsx           # Router configuration
```

### Routing Strategy
This project uses **TanStack Router** for file-based routing. 
- Routes are located in `src/routes`.
- `__root.tsx` serves as the main layout wrapper.
- Data loading is handled via `loader` functions in route files, ensuring data is available before rendering (Render-as-you-fetch).

### Deployment
The application is built using `vite build` which generates a production-ready bundle in `.output`. It utilizes `nitro` for the server runtime, making it deployable to any node-based environment or edge runtime supported by Nitro.
