import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { GallerySection } from '../GallerySection'
import { galleryData } from '../../data/gallery'

// Mock GSAP
vi.mock('gsap', () => ({
    default: {
        registerPlugin: () => { },
        from: () => { },
        timeline: () => ({ from: () => { } }),
    },
}))

vi.mock('gsap/ScrollTrigger', () => ({
    ScrollTrigger: {},
}))

vi.mock('@gsap/react', () => ({
    useGSAP: (cb: any) => cb(),
}))

describe('GallerySection', () => {
    it('renders section title', () => {
        render(<GallerySection />)
        expect(screen.getByText(galleryData.title)).toBeInTheDocument()
    })

    it('renders all gallery items', () => {
        render(<GallerySection />)
        galleryData.items.forEach((item) => {
            // Check for title presence
            // Note: Some titles might be repeated or look similar, but in this dummy data they are unique enough or we check existence
            const titleElements = screen.getAllByText(item.title)
            expect(titleElements.length).toBeGreaterThan(0)

            // Check for image
            // Using getAllByAltText because alt text might be used elsewhere or if strictly unique in data
            const imgElements = screen.getAllByAltText(item.alt)
            expect(imgElements.length).toBeGreaterThan(0)
        })
    })
})
