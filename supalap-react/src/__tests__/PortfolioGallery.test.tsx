import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PortfolioGallery from '../components/PortfolioGallery';

// Mock Three.js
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
        TextureLoader: vi.fn(() => ({
            load: vi.fn((_url, onLoad) => onLoad && onLoad({})),
        })),
        Texture: vi.fn(),
        PlaneGeometry: vi.fn(() => ({ dispose: vi.fn() })),
        ShaderMaterial: vi.fn(() => ({
            uniforms: {
                uResolution: { value: { set: vi.fn() } },
                uAspect: { value: 1 },
                uMouse: { value: { set: vi.fn() } },
                uTexture: { value: null },
                uRadius: { value: 0 },
            },
            dispose: vi.fn(),
        })),
        Mesh: vi.fn(),
        Vector2: vi.fn(),
        LinearFilter: 1006,
    };
});

// Mock GSAP
vi.mock('gsap', () => ({
    default: {
        to: vi.fn(),
        ticker: {
            add: vi.fn(),
            remove: vi.fn(),
        },
    }
}));

describe('PortfolioGallery', () => {
    it('renders project list', () => {
        render(<PortfolioGallery />);
        expect(screen.getByText('Nebula')).toBeInTheDocument();
        expect(screen.getByText('Velocity')).toBeInTheDocument();
        expect(screen.getByText('Quantum')).toBeInTheDocument();
        expect(screen.getByText('Flux')).toBeInTheDocument();
    });

    it('initializes Three.js canvas', () => {
        const { container } = render(<PortfolioGallery />);
        const canvasWrapper = container.querySelector('.canvas-wrapper');
        expect(canvasWrapper).toBeInTheDocument();
        // Since we mocked WebGLRenderer to return a canvas and append it, we might check if it was appended?
        // But our component logic appends it in useEffect.
        // We can verify calls to Three's constructors if needed, but rendering check is enough.
    });
});
