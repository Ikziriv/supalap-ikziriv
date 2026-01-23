import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import MagneticButton from '../components/MagneticButton';

describe('MagneticButton', () => {
    it('renders children correctly', () => {
        render(<MagneticButton>Click Me</MagneticButton>);
        expect(screen.getByText('Click Me')).toBeInTheDocument();
    });

    it('handles interactions', () => {
        const handleClick = vi.fn();
        render(<MagneticButton onClick={handleClick}>Click Me</MagneticButton>);

        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('has correct custom classes', () => {
        render(<MagneticButton className="test-class">Click Me</MagneticButton>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('test-class');
    });
});
