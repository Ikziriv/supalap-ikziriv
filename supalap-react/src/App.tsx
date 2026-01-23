import React, { Suspense, useEffect } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

// Lazy Load Components
const LiquidCanvas = React.lazy(() => import('./components/LiquidCanvas'));
const Footer = React.lazy(() => import('./components/Footer'));
const StyleGuide = React.lazy(() => import('./components/docs/StyleGuide'));

function App() {
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    // Scroll smoothing
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Disable scroll while loading
    if (isLoading) {
      lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis.start();
      document.body.style.overflow = '';
    }

    return () => {
      lenis.destroy();
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className="relative w-full bg-black text-white selection:bg-white selection:text-black cursor-none">
        <CustomCursor />

        <Suspense fallback={<div className="fixed inset-0 bg-black -z-20" />}>
          <LiquidCanvas />
        </Suspense>

        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/docs" element={
              <Suspense fallback={null}>
                <StyleGuide />
              </Suspense>
            } />
          </Routes>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}

export default App;
