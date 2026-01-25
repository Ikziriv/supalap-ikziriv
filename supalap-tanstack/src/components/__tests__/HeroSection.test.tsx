import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { HeroSection } from '../HeroSection'
import { heroData } from '../../data/hero'

// Mock GSAP to avoid animation issues in tests
vi.mock('gsap', () => {
    const mockGsapInstance: any = {
        registerPlugin: () => { },
    }
    mockGsapInstance.from = () => mockGsapInstance
    mockGsapInstance.to = () => mockGsapInstance
    mockGsapInstance.timeline = () => mockGsapInstance

    return { default: mockGsapInstance }
})

vi.mock('lucide-react', () => ({
    Route: () => null,
}))

vi.mock('@gsap/react', () => ({
    useGSAP: vi.fn(),
}))

describe('HeroSection', () => {
    it('renders main heading correctly', () => {
        render(<HeroSection />)
        expect(screen.getByText(heroData.title.line1)).toBeInTheDocument()
        expect(screen.getByText(heroData.title.line2)).toBeInTheDocument()
        expect(screen.getByText(heroData.title.line3)).toBeInTheDocument()
    })

    it('renders subtitle correctly', () => {
        render(<HeroSection />)
        expect(screen.getByText(heroData.subtitle)).toBeInTheDocument()
    })

    it('renders play button text', () => {
        render(<HeroSection />)
        expect(screen.getByText(heroData.buttonText)).toBeInTheDocument()
    })

    it('renders scroll down badge text', () => {
        render(<HeroSection />)
        expect(screen.getByText(heroData.scrollText)).toBeInTheDocument()
    })

    it('renders with correct background image source', () => {
        render(<HeroSection />)
        const img = screen.getByAltText('Luxury Minimalist Living Room') as HTMLImageElement
        expect(img).toBeInTheDocument()
        expect(img.src).toContain(heroData.backgroundImage)
    })
})
