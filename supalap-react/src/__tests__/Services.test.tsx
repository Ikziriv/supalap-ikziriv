import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Services from '../components/Services';

// Mock GSAP and ScrollTrigger
vi.mock('gsap', () => ({
    default: {
        registerPlugin: vi.fn(),
        fromTo: vi.fn(),
    }
}));

vi.mock('gsap/ScrollTrigger', () => ({
    ScrollTrigger: {}
}));

describe('Services', () => {
    it('renders all services', () => {
        render(<Services />);
        expect(screen.getByText('Digital Architecture')).toBeInTheDocument();
        expect(screen.getByText('Fluid Experience')).toBeInTheDocument();
        expect(screen.getByText('Brand Momentum')).toBeInTheDocument();
        expect(screen.getByText('Neural Systems')).toBeInTheDocument();
    });

    it('renders tags correctly', () => {
        render(<Services />);
        expect(screen.getByText('UX/UI')).toBeInTheDocument();
        expect(screen.getByText('WebGL')).toBeInTheDocument();
    });
});
