import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LiquidCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const materialRef = useRef<THREE.ShaderMaterial>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // SCENE SETUP
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

        // Size management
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

        containerRef.current.appendChild(renderer.domElement);

        // GEOMETRY
        const geometry = new THREE.PlaneGeometry(2, 2, 128, 128);

        // SHADERS
        const vertexShader = `
      varying vec2 vUv;
      varying float vDisplacement;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uAspect;
      uniform float uTurbulence; // Controlled by ScrollTrigger

      // Simplex 2D noise
      //
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                 -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vUv = uv;
        vec3 pos = position;
        
        vec2 aspectUV = uv;
        aspectUV.x *= uAspect;
        vec2 aspectMouse = uMouse;
        aspectMouse.x *= uAspect;

        float dist = distance(aspectUV, aspectMouse);
        
        // Ripple
        float decay = exp(-dist * 3.0);
        float ripple = sin(dist * 20.0 - uTime * 3.0) * 0.05 * decay;
        
        // Turbulence (Noise based on scroll)
        float noiseVal = snoise(uv * 3.0 + uTime * 0.5) * uTurbulence;
        
        pos.z += ripple + noiseVal;
        vDisplacement = ripple + noiseVal;

        gl_Position = vec4(pos, 1.0);
      }
    `;

        const fragmentShader = `
      varying vec2 vUv;
      varying float vDisplacement;
      uniform float uTime;

      void main() {
        vec3 darkMetal = vec3(0.1, 0.1, 0.12);
        vec3 lightSilver = vec3(0.95, 0.95, 0.98);
        
        float highlight = smoothstep(-0.02, 0.05, vDisplacement);
        vec3 iridescence = 0.5 + 0.5 * cos(uTime * 0.5 + vUv.xyx + vec3(0, 2, 4));
        
        vec3 color = mix(darkMetal, lightSilver, highlight);
        color += iridescence * 0.05; 
        
        float distToCenter = distance(vUv, vec2(0.5));
        color *= (1.0 - distToCenter * 0.5);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

        const material = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: {
                uTime: { value: 0 },
                uMouse: { value: new THREE.Vector2(0.5, 0.5) },
                uResolution: { value: new THREE.Vector2(0, 0) },
                uAspect: { value: 1.0 },
                uTurbulence: { value: 0.0 }
            }
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        materialRef.current = material as any;

        const plane = new THREE.Mesh(geometry, material);
        scene.add(plane);

        updateSize();
        window.addEventListener('resize', updateSize);

        const onMouseMove = (e: MouseEvent) => {
            const x = e.clientX / window.innerWidth;
            const y = 1.0 - (e.clientY / window.innerHeight);
            if (materialRef.current) {
                materialRef.current.uniforms.uMouse.value.set(x, y);
            }
        };
        window.addEventListener('mousemove', onMouseMove);

        // SCROLL TRIGGER INTERACTION
        const st = ScrollTrigger.create({
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            onUpdate: (self) => {
                if (materialRef.current) {
                    // Increase turbulence as we scroll down
                    materialRef.current.uniforms.uTurbulence.value = self.progress * 0.5; // Max amplitude 0.5
                }
            }
        });

        const tick = (_time: number, deltaTime: number) => {
            if (materialRef.current) {
                materialRef.current.uniforms.uTime.value += deltaTime * 0.001;
            }
            renderer.render(scene, camera);
        };

        gsap.ticker.add(tick);

        return () => {
            window.removeEventListener('resize', updateSize);
            window.removeEventListener('mousemove', onMouseMove);
            gsap.ticker.remove(tick);
            st.kill();
            if (containerRef.current) {
                containerRef.current.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 w-full h-full -z-10 bg-black pointer-events-none"
        />
    );
}
