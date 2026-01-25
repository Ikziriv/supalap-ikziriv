import { createFileRoute } from '@tanstack/react-router'
import { HeroSection } from '../components/HeroSection'
import { StatsSection } from '../components/StatsSection'
import { BentoGridSection } from '../components/BentoGridSection'
import { GallerySection } from '../components/GallerySection'
import { FooterSection } from '../components/FooterSection'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="min-h-screen bg-neutral-900 font-sans text-neutral-100">
      <HeroSection />
      <StatsSection />
      <BentoGridSection />
      <GallerySection />
      <FooterSection />
    </div>
  )
}

