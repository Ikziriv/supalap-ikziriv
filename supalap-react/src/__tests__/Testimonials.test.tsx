import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Testimonials from '../components/Testimonials';

describe('Testimonials', () => {
    it('renders client voices section', () => {
        render(<Testimonials />);
        expect(screen.getByText('CLIENT VOICES')).toBeInTheDocument();
    });

    it('renders specific testimonials', () => {
        render(<Testimonials />);
        expect(screen.getAllByText(/They didn't just build a website/i)[0]).toBeInTheDocument();
        expect(screen.getAllByText(/Founder, Zenith/i)[0]).toBeInTheDocument();
    });
});
