import{a7 as k,r as i,j as c}from"./vendor-react-bBqWcIW2.js";import{T as N,S as z,O as W,W as q,L,P,a as F,V as A,M as D}from"./vendor-3d-D8JDIT_k.js";import{g as d}from"./vendor-anim-B2uKOqL4.js";const U=[{id:1,title:"Nebula",img:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1080"},{id:2,title:"Velocity",img:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1080"},{id:3,title:"Quantum",img:"https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1080"},{id:4,title:"Flux",img:"https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=1080"}];function B(){const e=k.c(10),r=i.useRef(null),t=i.useRef(null),[o,a]=i.useState(-1);let l;e[0]===Symbol.for("react.memo_cache_sentinel")?(l=new N,e[0]=l):l=e[0];const M=i.useRef(l);let m;e[1]===Symbol.for("react.memo_cache_sentinel")?(m=[],e[1]=m):m=e[1];const v=i.useRef(m);let h,x;e[2]===Symbol.for("react.memo_cache_sentinel")?(h=()=>{if(!r.current)return;const n=new z,S=new W(-1,1,1,-1,0,1),f=new q({alpha:!0,antialias:!0});U.forEach((s,u)=>{M.current.load(s.img,p=>{p.minFilter=L,p.magFilter=L,v.current[u]=p})});const E=()=>{if(!r.current)return;const{clientWidth:s,clientHeight:u}=r.current;f.setSize(s,u),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.current&&(t.current.uniforms.uResolution.value.set(s,u),t.current.uniforms.uAspect.value=s/u)};r.current.querySelector(".canvas-wrapper")?.appendChild(f.domElement);const j=new P(2,2),C=new F({uniforms:{uTime:{value:0},uMouse:{value:new A(.5,.5)},uResolution:{value:new A(1,1)},uAspect:{value:1},uTexture:{value:null},uRadius:{value:0},uAberration:{value:.01}},transparent:!0,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,fragmentShader:`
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
      `});t.current=C;const T=new D(j,C);n.add(T),E(),window.addEventListener("resize",E);const V=()=>{f.render(n,S)};d.ticker.add(V);const _=s=>{const u=s.clientX/window.innerWidth,p=1-s.clientY/window.innerHeight;t.current&&d.to(t.current.uniforms.uMouse.value,{x:u,y:p,duration:.5,ease:"power2.out"})};return window.addEventListener("mousemove",_),()=>{window.removeEventListener("resize",E),window.removeEventListener("mousemove",_),d.ticker.remove(V),j.dispose(),C.dispose(),f.dispose()}},x=[],e[2]=h,e[3]=x):(h=e[2],x=e[3]),i.useEffect(h,x);let g;e[4]===Symbol.for("react.memo_cache_sentinel")?(g=[],e[4]=g):g=e[4],i.useEffect(G,g);let w,b;e[5]!==o?(w=()=>{if(t.current)if(o!==-1){const n=v.current[o];n&&(t.current.uniforms.uTexture.value=n),d.to(t.current.uniforms.uRadius,{value:.25,duration:.8,ease:"elastic.out(1, 0.5)"})}else d.to(t.current.uniforms.uRadius,{value:0,duration:.5,ease:"power2.inOut"})},b=[o],e[5]=o,e[6]=w,e[7]=b):(w=e[6],b=e[7]),i.useEffect(w,b);let y;e[8]===Symbol.for("react.memo_cache_sentinel")?(y=c.jsx("div",{className:"canvas-wrapper fixed inset-0 w-full h-full pointer-events-none z-30"}),e[8]=y):y=e[8];let R;return e[9]===Symbol.for("react.memo_cache_sentinel")?(R=c.jsxs("section",{ref:r,className:"relative w-full py-32 px-[var(--grid-gutter)] flex flex-col items-center justify-center min-h-screen bg-transparent z-20",children:[y,c.jsx("div",{className:"w-full max-w-4xl relative z-20 mix-blend-difference text-white",children:c.jsx("ul",{className:"flex flex-col gap-8 w-full",children:U.map((n,S)=>c.jsxs("li",{onMouseEnter:()=>a(S),onMouseLeave:()=>a(-1),className:"w-full border-b border-gray-800 py-8 flex justify-between items-center group cursor-none",children:[c.jsx("span",{className:"project-title text-5xl md:text-7xl font-thin tracking-tighter transition-all",children:n.title}),c.jsxs("span",{className:"text-sm font-mono opacity-50",children:["0",n.id]})]},n.id))})})]}),e[9]=R):R=e[9],R}function G(){const e=document.querySelectorAll(".project-title"),r=t=>{e.forEach(o=>{const a=o.getBoundingClientRect(),l=a.left+a.width/2,M=a.top+a.height/2,m=Math.hypot(t.clientX-l,t.clientY-M),v=Math.max(100,900-m/300*800);d.to(o,{fontWeight:v,duration:.5,ease:"power2.out"})})};return window.addEventListener("mousemove",r),()=>window.removeEventListener("mousemove",r)}export{B as default};
