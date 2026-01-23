import{a7 as T,r as v,j as M}from"./vendor-react-bBqWcIW2.js";import{S as z,O as C,W as R,P as E,a as U,V as g,M as V}from"./vendor-3d-D8JDIT_k.js";import{S as h,g as m}from"./vendor-anim-B2uKOqL4.js";m.registerPlugin(h);function P(){const t=T.c(3),r=v.useRef(null),e=v.useRef(null);let c,s;t[0]===Symbol.for("react.memo_cache_sentinel")?(c=()=>{if(!r.current)return;const d=new z,w=new C(-1,1,1,-1,0,1),i=new R({alpha:!0,antialias:!0}),u=()=>{if(!r.current)return;const{clientWidth:n,clientHeight:o}=r.current;i.setSize(n,o),i.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.current&&(e.current.uniforms.uResolution.value.set(n,o),e.current.uniforms.uAspect.value=n/o)};r.current.appendChild(i.domElement);const x=new E(2,2,128,128),l=new U({vertexShader:`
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
    `,fragmentShader:`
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
    `,uniforms:{uTime:{value:0},uMouse:{value:new g(.5,.5)},uResolution:{value:new g(0,0)},uAspect:{value:1},uTurbulence:{value:0}}});e.current=l;const y=new V(x,l);d.add(y),u(),window.addEventListener("resize",u);const p=n=>{const o=n.clientX/window.innerWidth,S=1-n.clientY/window.innerHeight;e.current&&e.current.uniforms.uMouse.value.set(o,S)};window.addEventListener("mousemove",p);const b=h.create({trigger:"body",start:"top top",end:"bottom bottom",scrub:1,onUpdate:n=>{e.current&&(e.current.uniforms.uTurbulence.value=n.progress*.5)}}),f=(n,o)=>{e.current&&(e.current.uniforms.uTime.value=e.current.uniforms.uTime.value+o*.001),i.render(d,w)};return m.ticker.add(f),()=>{window.removeEventListener("resize",u),window.removeEventListener("mousemove",p),m.ticker.remove(f),b.kill(),r.current&&r.current.removeChild(i.domElement),x.dispose(),l.dispose(),i.dispose()}},s=[],t[0]=c,t[1]=s):(c=t[0],s=t[1]),v.useEffect(c,s);let a;return t[2]===Symbol.for("react.memo_cache_sentinel")?(a=M.jsx("div",{ref:r,className:"fixed inset-0 w-full h-full -z-10 bg-black pointer-events-none"}),t[2]=a):a=t[2],a}export{P as default};
