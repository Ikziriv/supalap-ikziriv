import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ContactForm from '../components/ContactForm';

// Mock GSAP
vi.mock('gsap', () => ({
    default: {
        to: vi.fn().mockImplementation((_target, vars) => {
            if (vars.onComplete) vars.onComplete();
            return {};
        }),
        fromTo: vi.fn(),
    }
}));

describe('ContactForm', () => {
    it('renders form elements', () => {
        render(<ContactForm />);
        expect(screen.getByText("Let's Talk.")).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /SEND MESSAGE/i })).toBeInTheDocument();
    });

    it('updates input value rendering visual mirror', () => {
        render(<ContactForm />);
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'Hello' } });

        // Check for the visual spans (simplified check)
        expect(input).toHaveValue('Hello');
        expect(screen.getByText('H')).toBeInTheDocument();
    });

    it('handles submission and shows success state', async () => {
        render(<ContactForm />);
        const button = screen.getByRole('button', { name: /SEND MESSAGE/i });

        fireEvent.click(button);

        await waitFor(() => {
            expect(screen.getByText('RECEIVED')).toBeInTheDocument();
        });
    });
});
