import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Process from '../components/Process';

describe('Process', () => {
    it('renders all phases', () => {
        render(<Process />);
        expect(screen.getByText('Phase 01')).toBeInTheDocument();
        expect(screen.getByText('Phase 02')).toBeInTheDocument();
        expect(screen.getByText('Phase 03')).toBeInTheDocument();
        expect(screen.getByText('Phase 04')).toBeInTheDocument();
    });

    it('renders steps details', () => {
        render(<Process />);
        expect(screen.getByText('Deep Discovery')).toBeInTheDocument();
        expect(screen.getByText(/Neural Mapping/i)).toBeInTheDocument();
    });
});
