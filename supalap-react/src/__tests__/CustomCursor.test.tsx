import { render } from '@testing-library/react';
import { describe, it, vi, expect } from 'vitest';
import CustomCursor from '../components/CustomCursor';

// Mock GSAP
vi.mock('gsap', () => {
    return {
        default: {
            set: vi.fn(),
            quickSetter: () => vi.fn(),
            ticker: {
                add: vi.fn(),
                remove: vi.fn(),
            },
            to: vi.fn(),
        },
    };
});

describe('CustomCursor', () => {
    it('renders cursor elements', () => {
        const { container } = render(<CustomCursor />);
        // Should have two divs for cursor parts
        const divs = container.querySelectorAll('div');
        expect(divs.length).toBe(2);
    });

    it('cleans up event listeners on unmount', () => {
        const { unmount } = render(<CustomCursor />);
        const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
        unmount();
        expect(removeEventListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function));
    });
});
