import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Footer from '../components/Footer';

// Mock MagneticButton to avoid testing it again and simplify
vi.mock('../MagneticButton', () => ({
    default: ({ children }: { children: React.ReactNode }) => <button data-testid="magnetic-button">{children}</button>
}));

describe('Footer', () => {
    it('renders main headings correctly', () => {
        render(<Footer />);
        expect(screen.getByText('AGENCY®')).toBeInTheDocument();
        expect(screen.getByText(/Let's build something/i)).toBeInTheDocument();
    });

    it('displays the current year', () => {
        render(<Footer />);
        const year = new Date().getFullYear().toString();
        expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
    });

    it('renders navigation links', () => {
        render(<Footer />);
        expect(screen.getByText('Work')).toHaveAttribute('href', '#work');
        expect(screen.getByText('Services')).toHaveAttribute('href', '#services');
        expect(screen.getByText('Process')).toHaveAttribute('href', '#process');
    });

    it('renders social links', () => {
        render(<Footer />);
        expect(screen.getByText('X.com')).toBeInTheDocument();
        expect(screen.getByText('Instagram')).toBeInTheDocument();
        expect(screen.getByText('LinkedIn')).toBeInTheDocument();
    });

    it('renders locations', () => {
        render(<Footer />);
        expect(screen.getByText(/NYC \/ LND \/ TKY \/ BER/)).toBeInTheDocument();
    });
});
