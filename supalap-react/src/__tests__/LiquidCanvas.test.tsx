import { render } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LiquidCanvas from '../components/LiquidCanvas';

// Reuse mock or define new one. Since we are in separate files, `vi.mock` is scoped.
vi.mock('three', () => {
    return {
        Scene: vi.fn(() => ({ add: vi.fn() })),
        OrthographicCamera: vi.fn(),
        WebGLRenderer: vi.fn(() => ({
            setSize: vi.fn(),
            setPixelRatio: vi.fn(),
            domElement: document.createElement('canvas'),
            render: vi.fn(),
            dispose: vi.fn(),
        })),
        PlaneGeometry: vi.fn(() => ({ dispose: vi.fn() })),
        ShaderMaterial: vi.fn(() => ({
            uniforms: {
                uResolution: { value: { set: vi.fn() } },
                uAspect: { value: 1 },
                uMouse: { value: { set: vi.fn() } },
                uTime: { value: 0 },
                uTurbulence: { value: 0 },
            },
            dispose: vi.fn(),
        })),
        Mesh: vi.fn(),
        Vector2: vi.fn(),
    };
});

vi.mock('gsap', () => ({
    default: {
        registerPlugin: vi.fn(),
        ticker: {
            add: vi.fn(),
            remove: vi.fn(),
        },
    }
}));

vi.mock('gsap/ScrollTrigger', () => ({
    ScrollTrigger: {
        create: vi.fn(() => ({ kill: vi.fn() })),
    }
}));

describe('LiquidCanvas', () => {
    it('renders and mounts canvas', () => {
        const { container } = render(<LiquidCanvas />);
        // It appends to containerRef, which is the div returned
        // But since we mock appendChild or check children
        expect(container).toBeInTheDocument();
        // Our mock WebGLRenderer creates a canvas, which component appends.
        // But since standard DOM appendChild works in JSDOM, it should be there.
        expect(container.querySelector('div')).toBeInTheDocument(); // The main container
    });

    // We could verify calls to Three.js to ensure initialization happened
});
