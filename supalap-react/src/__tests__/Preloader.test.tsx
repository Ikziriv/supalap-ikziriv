import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Preloader from '../components/Preloader';

describe('Preloader', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders initial state correctly', () => {
        render(<Preloader onComplete={() => { }} />);
        expect(screen.getByText('INITIALIZING SYSTEM...')).toBeInTheDocument();
        expect(screen.getByText('000%')).toBeInTheDocument();
    });

    it('updates progress and calls onComplete', () => {
        const handleComplete = vi.fn();
        render(<Preloader onComplete={handleComplete} />);

        // Advance timers to simulate progress
        act(() => {
            vi.advanceTimersByTime(20000); // Sufficient time even for worst-case random increments
        });

        // Should reach 100%
        expect(screen.getByText('100%')).toBeInTheDocument();

        // Advance mainly for the completion timeout (800ms)
        act(() => {
            vi.advanceTimersByTime(1000);
        });

        expect(handleComplete).toHaveBeenCalledTimes(1);
    });
});
