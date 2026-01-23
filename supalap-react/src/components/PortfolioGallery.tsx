import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';


const projects = [
    { id: 1, title: 'Nebula', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1080' },
    { id: 2, title: 'Velocity', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1080' },
    { id: 3, title: 'Quantum', img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1080' },
    { id: 4, title: 'Flux', img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=1080' },
];

export default function PortfolioGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const materialRef = useRef<THREE.ShaderMaterial>(null);
    const [activeIndex, setActiveIndex] = useState<number>(-1);
    const textureLoader = useRef(new THREE.TextureLoader());
    const textures = useRef<THREE.Texture[]>([]);

    // THREE.JS CANVAS
    useEffect(() => {
        if (!containerRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

        // Preload textures
        projects.forEach((p, i) => {
            textureLoader.current.load(p.img, (tex) => {
                tex.minFilter = THREE.LinearFilter;
                tex.magFilter = THREE.LinearFilter;
                textures.current[i] = tex;
            });
        });

        const updateSize = () => {
            if (!containerRef.current) return;
            const { clientWidth, clientHeight } = containerRef.current;
            renderer.setSize(clientWidth, clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            if (materialRef.current) {
                materialRef.current.uniforms.uResolution.value.set(clientWidth, clientHeight);
                materialRef.current.uniforms.uAspect.value = clientWidth / clientHeight;
            }
        };

        containerRef.current.querySelector('.canvas-wrapper')?.appendChild(renderer.domElement);

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uMouse: { value: new THREE.Vector2(0.5, 0.5) },
                uResolution: { value: new THREE.Vector2(1, 1) },
                uAspect: { value: 1 },
                uTexture: { value: null }, // Current project image
                uRadius: { value: 0.0 },   // Animated by GSAP
                uAberration: { value: 0.01 }
            },
            transparent: true,
            vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
            fragmentShader: `
        varying vec2 vUv;
        uniform vec2 uMouse;
        uniform float uAspect;
        uniform sampler2D uTexture;
        uniform float uRadius;
        uniform float uAberration;

        void main() {
          vec2 uv = vUv;
          
          // Correct aspect for distance calc
          vec2 aspectUV = uv;
          aspectUV.x *= uAspect;
          vec2 aspectMouse = uMouse;
          aspectMouse.x *= uAspect;

          float dist = distance(aspectUV, aspectMouse);
          
          // Lens Mask (Soft edge)
          float mask = smoothstep(uRadius + 0.05, uRadius, dist);
          
          if (mask < 0.01) discard;

          // Refraction / Bulge Effect
          // We distort UVs based on distance from mouse center calculated earlier
          vec2 distVec = uv - uMouse;
          float r = length(distVec);
          float bulge = 1.0 - smoothstep(0.0, uRadius * 1.5, r); // Center is stronger
          
          vec2 distortedUV = uv - distVec * bulge * 0.3; // 0.3 strength
          
          // Chromatic Aberration
          float rColor = texture2D(uTexture, distortedUV + uAberration * bulge).r;
          float gColor = texture2D(uTexture, distortedUV).g;
          float bColor = texture2D(uTexture, distortedUV - uAberration * bulge).b;

          gl_FragColor = vec4(rColor, gColor, bColor, mask);
        }
      `
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        materialRef.current = material as any;

        const plane = new THREE.Mesh(geometry, material);
        scene.add(plane);

        updateSize();
        window.addEventListener('resize', updateSize);

        const tick = () => {
            renderer.render(scene, camera);
        };
        gsap.ticker.add(tick);

        const onMouseMove = (e: MouseEvent) => {
            const x = e.clientX / window.innerWidth;
            const y = 1.0 - (e.clientY / window.innerHeight);
            if (materialRef.current) {
                gsap.to(materialRef.current.uniforms.uMouse.value, {
                    x: x,
                    y: y,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            }
        };
        window.addEventListener('mousemove', onMouseMove);

        return () => {
            window.removeEventListener('resize', updateSize);
            window.removeEventListener('mousemove', onMouseMove);
            gsap.ticker.remove(tick);
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    // GSAP TEXT INTERACTION
    useEffect(() => {
        const texts = document.querySelectorAll('.project-title');

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const onMouseMove = (e: any) => {
            texts.forEach((text) => {
                const rect = text.getBoundingClientRect();
                // Calculate distance from mouse to center of text
                const textCenterX = rect.left + rect.width / 2;
                const textCenterY = rect.top + rect.height / 2;
                const dist = Math.hypot(e.clientX - textCenterX, e.clientY - textCenterY);

                // Map distance to weight: Closer = 900, Further = 100
                // Range of influence: 300px
                const maxDist = 300;
                const weight = Math.max(100, 900 - (dist / maxDist) * 800);

                // Note: Use standard fontWeight if variable font 'wght' axis is supported automatically, or font-variation-settings
                gsap.to(text, {
                    fontWeight: weight,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
        };

        window.addEventListener('mousemove', onMouseMove);
        return () => window.removeEventListener('mousemove', onMouseMove);
    }, []);

    // HANDLE HOVER STATE
    useEffect(() => {
        if (materialRef.current) {
            if (activeIndex !== -1) {
                // Enter: Expand lens, swap texture
                const tex = textures.current[activeIndex];
                if (tex) materialRef.current.uniforms.uTexture.value = tex;

                gsap.to(materialRef.current.uniforms.uRadius, {
                    value: 0.25, // Lens radius
                    duration: 0.8,
                    ease: 'elastic.out(1, 0.5)'
                });
            } else {
                // Leave: Shrink lens
                gsap.to(materialRef.current.uniforms.uRadius, {
                    value: 0.0,
                    duration: 0.5,
                    ease: 'power2.inOut'
                });
            }
        }
    }, [activeIndex]);

    return (
        <section ref={containerRef} className="relative w-full py-32 px-[var(--grid-gutter)] flex flex-col items-center justify-center min-h-screen bg-transparent z-20">
            {/* Background Canvas Overlay */}
            <div className="canvas-wrapper fixed inset-0 w-full h-full pointer-events-none z-30" />

            {/* Project List */}
            <div className="w-full max-w-4xl relative z-20 mix-blend-difference text-white">
                <ul className="flex flex-col gap-8 w-full">
                    {projects.map((p, i) => (
                        <li
                            key={p.id}
                            onMouseEnter={() => setActiveIndex(i)}
                            onMouseLeave={() => setActiveIndex(-1)}
                            className="w-full border-b border-gray-800 py-8 flex justify-between items-center group cursor-none"
                        >
                            <span className="project-title text-5xl md:text-7xl font-thin tracking-tighter transition-all">
                                {p.title}
                            </span>
                            <span className="text-sm font-mono opacity-50">0{p.id}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
