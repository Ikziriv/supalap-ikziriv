import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { FooterSection } from '../FooterSection'
import { footerData } from '../../data/footer'

// Mock GSAP
vi.mock('gsap', () => ({
    default: {
        registerPlugin: () => { },
        timeline: () => ({ from: () => { } }),
    },
}))

vi.mock('gsap/ScrollTrigger', () => ({
    ScrollTrigger: {},
}))

vi.mock('@gsap/react', () => ({
    useGSAP: (cb: any) => cb(),
}))

describe('FooterSection', () => {
    it('renders CTA section correctly', () => {
        render(<FooterSection />)
        expect(screen.getByText(footerData.cta.title.line1)).toBeInTheDocument()
        // line2 "WITH US." might be split or wrapped, but getByText generally handles exact text. 
        // Usually it is better to use getByRole or regex if spaced weirdly.
        // The component renders: <span ...>{footerData.cta.title.line2}</span>
        expect(screen.getByText(footerData.cta.title.line2)).toBeInTheDocument()
        expect(screen.getByText(footerData.cta.description)).toBeInTheDocument()
        expect(screen.getByText(footerData.cta.buttonText)).toBeInTheDocument()
        expect(screen.getByPlaceholderText(footerData.cta.placeholder)).toBeInTheDocument()
    })

    it('renders featured project', () => {
        render(<FooterSection />)
        expect(screen.getByText(footerData.featured.title)).toBeInTheDocument()
        expect(screen.getByText(footerData.featured.subtitle)).toBeInTheDocument()
        const img = screen.getByAltText(footerData.featured.title) as HTMLImageElement
        expect(img).toBeInTheDocument()
    })

    it('renders footer links', () => {
        render(<FooterSection />)
        footerData.links.forEach(section => {
            expect(screen.getByText(section.header)).toBeInTheDocument()
            section.items.forEach(link => {
                // Some links like "Twitter" might appear multiple times or just once.
                // getAllByText ensures we find at least one.
                expect(screen.getAllByText(link.label).length).toBeGreaterThan(0)
            })
        })
    })

    it('renders copyright text', () => {
        render(<FooterSection />)
        expect(screen.getByText(footerData.copyright)).toBeInTheDocument()
    })
})
