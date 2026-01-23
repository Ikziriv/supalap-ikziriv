import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Navbar from '../components/Navbar';

// Mock MagneticButton
vi.mock('../MagneticButton', () => ({
    default: ({ children, className }: { children: React.ReactNode; className?: string }) => (
        <button className={className} data-testid="magnetic-button">{children}</button>
    )
}));

describe('Navbar', () => {
    beforeEach(() => {
        // Reset scroll position
        window.scrollY = 0;
        fireEvent.scroll(window);
    });

    it('renders logo and basic elements', () => {
        render(<Navbar />);
        expect(screen.getByText('AGENCY®')).toBeInTheDocument();
        expect(screen.getByText('EST. 2025')).toBeInTheDocument();
    });

    it('changes style on scroll', () => {
        const { container } = render(<Navbar />);
        const nav = container.querySelector('nav');

        expect(nav).toHaveClass('py-8');
        expect(nav).not.toHaveClass('glass');

        // Simulate scroll
        act(() => {
            window.scrollY = 100;
            fireEvent.scroll(window);
        });

        expect(nav).toHaveClass('py-4');
        expect(nav).toHaveClass('glass');
    });

    it('renders navigation links', () => {
        render(<Navbar />);
        expect(screen.getByText('Work')).toHaveAttribute('href', '#work');
        expect(screen.getByText('Services')).toHaveAttribute('href', '#services');
    });

    it('renders call to action button', () => {
        render(<Navbar />);
        expect(screen.getByText("Let's Talk")).toBeInTheDocument();
    });

    it('displays location coordinates in desktop view', () => {
        render(<Navbar />);
        expect(screen.getByText(/40.7128° N/)).toBeInTheDocument();
    });
});
