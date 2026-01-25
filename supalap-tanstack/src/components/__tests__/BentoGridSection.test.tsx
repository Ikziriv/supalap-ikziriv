import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BentoGridSection } from '../BentoGridSection'
import { bentoData } from '../../data/bento'

// Mock GSAP
vi.mock('gsap', () => ({
    default: {
        registerPlugin: () => { },
        timeline: () => ({ from: () => ({ from: () => { } }) }),
    },
}))

vi.mock('gsap/ScrollTrigger', () => ({
    ScrollTrigger: {},
}))

vi.mock('@gsap/react', () => ({
    useGSAP: (cb: any) => cb(),
}))

describe('BentoGridSection', () => {
    it('renders main bento item correctly', () => {
        render(<BentoGridSection />)
        expect(screen.getByText(bentoData.mainItem.title)).toBeInTheDocument()
        expect(screen.getByText(bentoData.mainItem.description)).toBeInTheDocument()

        const img = screen.getByAltText('Minimalist Modular Sofa') as HTMLImageElement
        expect(img).toBeInTheDocument()
        expect(img.src).toContain(bentoData.mainItem.image)
    })

    it('renders sustainable materials card', () => {
        render(<BentoGridSection />)
        expect(screen.getByText(bentoData.subItem1.title)).toBeInTheDocument()
        expect(screen.getByText(bentoData.subItem1.description)).toBeInTheDocument()
    })

    it('renders detail view image', () => {
        render(<BentoGridSection />)
        const img = screen.getByAltText('Detail View') as HTMLImageElement
        expect(img).toBeInTheDocument()
        expect(img.src).toContain(bentoData.subItem2.image)
    })
})
