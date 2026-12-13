import { navigate } from '../lib/navigate';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  IMAGES,
  type PageRoute,
} from '../data/eerderData';

interface FogHeroProps {
  onNavigate?: (page: PageRoute) => void;
  onScrollToFacts: () => void;
}

const SINK = 240;
const RISE = 820;
const DEPTH = 0.25;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const FogHero: React.FC<FogHeroProps> = ({ onNavigate = navigate, onScrollToFacts }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeMode, setActiveMode] = useState<0 | 1>(0); // 0 = STEUN EERDER (morning dawn), 1 = ONTDEK ONS VERHAAL (forest dusk)

  const stateRef = useRef({
    target: 0 as 0 | 1,
    from: 0,
    start: -1e9,
    queued: null as 0 | 1 | null,
    swapped: true,
    k: 0,
    animating: false,
    clock: 0,
    visible: true,
    calm: false,
  });

  const [displayMode, setDisplayMode] = useState<0 | 1>(0);

  useEffect(() => {
    const heroEl = heroRef.current;
    const cv = canvasRef.current;
    if (!heroEl || !cv) return;

    stateRef.current.calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = cv.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });

    const uniforms: Record<string, WebGLUniformLocation | null> = {};

    if (gl) {
      const vs = `#version 300 es
      void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
      const fs = `#version 300 es
      precision highp float;
      uniform vec2 R;uniform float T,S,K;out vec4 O;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);p=mat2(.8,.6,-.6,.8)*p+5.3;for(int i=0;i<5;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
      void main(){
        vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;
        float asp=R.x/R.y;vec2 p=vec2(uv.x*asp,uv.y);
        float t=T*.045;
        vec2 w=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.8,t)+7.));
        float d=fbm(p*1.9+w*1.7+vec2(t*1.6,-t*1.1+S*.5));
        float e=fbm(p*.9-w+vec2(-t,t*.5)+3.);
        float low=smoothstep(.86,1.08,uv.y+(d-.5)*.22);
        float side=smoothstep(.14,.0,uv.x+(e-.5)*.22)+smoothstep(.86,1.,uv.x+(e-.5)*.22);
        side*=smoothstep(.35,.72,uv.y)*.08;
        float wisps=smoothstep(.58,.86,d)*smoothstep(.28,.55,uv.y)*smoothstep(.88,.64,uv.y)*.06;
        float rest=clamp(low+side+wisps,0.,1.);
        float front=1.02-S*.72;
        float rise=smoothstep(front-.02,front+.26,uv.y+(d-.5)*.5);
        float haze=S*(.32+.48*d);
        float a=clamp(max(rest,max(rise*.97,haze)),0.,1.);
        vec3 dayA=vec3(.98,.96,.96),dayB=vec3(.88,.76,.79);
        vec3 nitA=vec3(.42,.08,.16),nitB=vec3(.24,.01,.06);
        vec3 c=mix(mix(dayB,dayA,d*1.15),mix(nitB,nitA,d*1.1),K);
        float glow=exp(-dot((uv-vec2(.68,.62))*vec2(1.4,2.0),(uv-vec2(.68,.62))*vec2(1.4,2.0))*2.8);
        c=mix(c,vec3(.95,.84,.87),glow*.22*(1.-S));
        O=vec4(c*a,a);
      }`;

      const compileShader = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        return shader;
      };

      const program = gl.createProgram();
      const vShader = compileShader(gl.VERTEX_SHADER, vs);
      const fShader = compileShader(gl.FRAGMENT_SHADER, fs);
      if (program && vShader && fShader) {
        gl.attachShader(program, vShader);
        gl.attachShader(program, fShader);
        gl.linkProgram(program);
        gl.useProgram(program);
        for (const u of ['R', 'T', 'S', 'K']) {
          uniforms[u] = gl.getUniformLocation(program, u);
        }
      }
    }

    const resize = () => {
      if (!gl) return;
      const hw = heroEl.clientWidth || window.innerWidth;
      const hh = heroEl.clientHeight || window.innerHeight;
      const w = Math.round(Math.min(hw, 960));
      const h = Math.round((w * hh) / Math.max(1, hw));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          stateRef.current.visible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0 }
      );
      observer.observe(heroEl);
    }

    let rafId = 0;
    const frame = (now: number) => {
      const st = stateRef.current;
      st.clock = now;
      const d = now - st.start;
      let y = 0;
      let s = 0;
      let dip = 0;
      let k2 = st.k;

      if (st.animating) {
        if (d < SINK) {
          const x = d / SINK;
          y = x * x * (3 - 2 * x) * DEPTH;
        } else {
          if (!st.swapped) {
            st.swapped = true;
            setDisplayMode(st.target);
          }
          const x = clamp((d - SINK) / RISE);
          y = Math.pow(1 - x, 3.4) * DEPTH;
        }
        s = smooth(0, SINK * 0.92, d) * (1 - smooth(SINK + 70, SINK + RISE * 0.92, d));
        dip = smooth(30, 190, d) * (1 - smooth(330, 720, d));
        st.k = st.from + (st.target - st.from) * smooth(120, 520, d);
        k2 = st.from + (st.target - st.from) * smooth(340, 760, d);

        if (d >= SINK + RISE) {
          st.animating = false;
          st.k = st.target;
          k2 = st.target;
          y = 0;
          s = 0;
          dip = 0;
          if (st.queued !== null && st.queued !== st.target) {
            const q = st.queued;
            st.queued = null;
            st.target = q;
            st.from = st.k;
            st.start = now;
            st.swapped = false;
            st.animating = true;
          } else {
            st.queued = null;
          }
        }
      }

      const hh = heroEl.clientHeight || window.innerHeight;
      heroEl.style.setProperty('--sink', `${(y * hh).toFixed(1)}px`);
      heroEl.style.setProperty('--k', st.k.toFixed(3));
      heroEl.style.setProperty('--k2', k2.toFixed(3));
      heroEl.style.setProperty('--dip', dip.toFixed(3));

      if (gl && (st.visible || st.animating)) {
        gl.uniform2f(uniforms.R, cv.width, cv.height);
        gl.uniform1f(uniforms.T, now / 1000);
        gl.uniform1f(uniforms.S, s);
        gl.uniform1f(uniforms.K, st.k);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (observer) observer.disconnect();
    };
  }, []);

  const pickMode = (mode: 0 | 1) => {
    const st = stateRef.current;
    setActiveMode(mode);
    if (mode === st.target && st.queued === null) return;
    if (st.calm) {
      st.target = mode;
      st.k = mode;
      setDisplayMode(mode);
      if (heroRef.current) {
        heroRef.current.style.setProperty('--k', String(mode));
        heroRef.current.style.setProperty('--k2', String(mode));
      }
      return;
    }
    if (st.animating) {
      st.queued = mode;
    } else {
      st.target = mode;
      st.from = st.k;
      st.start = st.clock;
      st.swapped = false;
      st.animating = true;
    }
  };

  return (
    <section
      ref={heroRef}
      className="eerder-hero relative min-h-[calc(100svh-82px)] w-full overflow-hidden isolate bg-[#EFE5DA]"
      style={{ ['--k' as string]: '0', ['--k2' as string]: '0', ['--dip' as string]: '0' }}
      aria-label="Openingsscherm Stichting EERDER"
    >
      {/* Blurred atmospheric backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={IMAGES.heroEgg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[50%_22%] scale-105 blur-[6px]"
        />
        <img
          src={IMAGES.founderStory}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[50%_22%] scale-105 blur-[6px]"
          style={{ opacity: 'var(--k)' }}
        />
        <div
          className="absolute inset-0 transition-none"
          style={{
            opacity: 'var(--k)',
            background:
              'linear-gradient(180deg, rgba(62,1,16,0.46) 0%, rgba(91,1,23,0.24) 50%, rgba(62,1,16,0.52) 100%)',
          }}
        />
      </div>

      {/* Moving Y-axis scene layer */}
      <div className="eerder-hero-stage absolute inset-0 pointer-events-none">
        <div className={`absolute inset-0 ${displayMode === 0 ? 'visible' : 'invisible'}`}>
          <img
            src={IMAGES.heroEgg}
            alt="Portret van oprichter Madelijne Kool en haar dochter in de vorm van een ei op warm getextureerd papier"
            className="h-full w-full object-cover object-[50%_22%]"
          />
          {/* Alleen op smalle schermen subtiele lichte randwaas zodat tekst leesbaar blijft zonder het portret te verduisteren */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(244,235,225,0.68) 0%, rgba(244,235,225,0) 22%, rgba(244,235,225,0) 64%, rgba(244,235,225,0.78) 100%)',
            }}
          />
        </div>

        <div className={`absolute inset-0 ${displayMode === 1 ? 'visible' : 'invisible'}`}>
          <img
            src={IMAGES.founderStory}
            alt="Het persoonlijke verhaal achter Stichting EERDER: portret van de oprichter vóór en tijdens de behandeling"
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(62,1,16,0.50) 0%, rgba(62,1,16,0.08) 24%, rgba(62,1,16,0) 76%, rgba(62,1,16,0.34) 100%)',
            }}
          />
        </div>
      </div>

      {/* Foreground tilt-shift softness */}
      <div className="eerder-hero-tilt absolute inset-0 pointer-events-none" />

      {/* Live WebGL2 fog canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
      />

      {/* Foreground Hero UI */}
      <div
        className={`relative z-10 mx-auto flex min-h-[calc(100svh-82px)] max-w-[1380px] flex-col justify-between px-4 pb-3 sm:px-8 sm:pb-5 ${
          displayMode === 1 ? 'pt-6 sm:pt-8' : 'pt-3 sm:pt-4'
        }`}
      >
        {displayMode === 0 ? (
          <>
            {/* Organisch geïntegreerde titel en slogan boven de ronding van het ei */}
            <header className="relative mx-auto flex w-full max-w-[920px] flex-col items-center text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 78% at 50% 50%, rgba(244, 235, 224, 0.72) 0%, rgba(244, 235, 224, 0) 100%)',
                }}
              />
              <h1
                className="font-serif-display font-semibold tracking-[0.06em] leading-none text-[#4D0114] select-none"
                style={{
                  fontSize: 'clamp(1.65rem, 3.85vw, 3.35rem)',
                  textShadow: '0 1px 0 rgba(255, 248, 240, 0.75)',
                  opacity: 'calc(1 - var(--dip) * 0.75)',
                }}
              >
                <span>EIER</span>
                <span className="italic font-bold text-[#9B1738]">STOP</span>
                <span>KANKER</span>
              </h1>

              <p
                className="mt-1.5 sm:mt-2 font-medium tracking-[0.09em] text-[#5B0117]/90"
                style={{
                  fontSize: 'clamp(0.82rem, 1.35vw, 1.08rem)',
                  textShadow: '0 1px 0 rgba(255, 248, 240, 0.7)',
                  opacity: 'calc(1 - var(--dip) * 0.75)',
                }}
              >
                Eerder Ontdekken Redt Levens.
              </p>

              {/* Subtiele gebogen lijn die organisch aansluit op de bovenkant van het ei */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 18"
                className="mt-1.5 h-3 sm:h-3.5 w-44 sm:w-64 overflow-visible"
                style={{ opacity: 'calc((1 - var(--dip) * 0.85) * 0.75)' }}
              >
                <defs>
                  <linearGradient id="eerderArchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8E1432" stopOpacity="0" />
                    <stop offset="22%" stopColor="#8E1432" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#5B0117" stopOpacity="0.88" />
                    <stop offset="78%" stopColor="#8E1432" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#8E1432" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 12 15 Q 180 -1 348 15"
                  fill="none"
                  stroke="url(#eerderArchGrad)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </header>

            {/* Middenruimte vrijhouden zodat het portret in de eivorm volledig vrij staat */}
            <div className="flex-1" aria-hidden="true" />
          </>
        ) : (
          <>
            {/* Het persoonlijke verhaal: uitsluitend de persoonlijke quote boven in het midden */}
            <header className="w-full text-center">
              <blockquote
                className="mx-auto w-full max-w-[980px] font-serif-display italic text-balance font-medium tracking-tight leading-[1.28] text-[#FAF8F7]"
                style={{
                  fontSize: 'clamp(1.35rem, 2.35vw, 2.25rem)',
                  textShadow:
                    '0 3px 26px rgba(34, 1, 9, 0.85), 0 1px 6px rgba(34, 1, 9, 0.72)',
                  opacity: 'calc(1 - var(--dip) * 0.75)',
                }}
              >
                “Voor mij is het te laat, maar voor mijn 4 dochters en alle andere vrouwen wil ik
                dat er een manier komt om eierstokkanker eerder op te sporen.”
              </blockquote>
            </header>

            {/* Middenruimte vrijhouden voor beide portretten */}
            <div className="flex-1" aria-hidden="true" />
          </>
        )}

        {/* Subtiele, slanke glazen switcher horizontaal gecentreerd aan de onderrand */}
        <div className="mx-auto flex w-full max-w-[580px] flex-col items-center">
          <div
            role="group"
            aria-label="Kies focus op de voorpagina"
            className="grid w-full grid-cols-2 rounded-full border border-white/25 bg-[#5B0117]/82 p-1 backdrop-blur-md shadow-md"
          >
            <button
              type="button"
              onClick={() => pickMode(0)}
              aria-pressed={activeMode === 0}
              style={{ ['--on' as string]: 'calc(1 - var(--k))' }}
              className="eerder-toggle-btn relative flex min-h-[44px] sm:min-h-[48px] flex-col items-center justify-center overflow-hidden rounded-full px-3 sm:px-5 py-1.5 text-center focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-3px]"
            >
              <span
                className="relative text-xs sm:text-sm font-semibold tracking-tight leading-tight"
                style={{
                  color: 'color-mix(in srgb, #FFFFFF calc(var(--on) * 100%), rgba(250,248,247,0.72))',
                }}
              >
                STEUN EERDER
              </span>
              <span
                className="relative text-[10px] sm:text-[11px] leading-tight hidden sm:block"
                style={{
                  color: 'color-mix(in srgb, #F3D5DC calc(var(--on) * 100%), rgba(236,224,227,0.65))',
                }}
              >
                Maak onderzoek mogelijk
              </span>
            </button>

            <button
              type="button"
              onClick={() => pickMode(1)}
              aria-pressed={activeMode === 1}
              style={{ ['--on' as string]: 'var(--k)' }}
              className="eerder-toggle-btn relative flex min-h-[44px] sm:min-h-[48px] flex-col items-center justify-center overflow-hidden rounded-full px-3 sm:px-5 py-1.5 text-center focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-3px]"
            >
              <span
                className="relative text-xs sm:text-sm font-semibold tracking-tight leading-tight"
                style={{
                  color: 'color-mix(in srgb, #FFFFFF calc(var(--on) * 100%), rgba(250,248,247,0.72))',
                }}
              >
                HET PERSOONLIJKE VERHAAL
              </span>
              <span
                className="relative text-[10px] sm:text-[11px] leading-tight hidden sm:block"
                style={{
                  color: 'color-mix(in srgb, #F3D5DC calc(var(--on) * 100%), rgba(236,224,227,0.65))',
                }}
              >
                Het ontstaan van Stichting EERDER
              </span>
            </button>
          </div>

          <div
            className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs"
            style={{
              color: 'var(--hero-ink)',
              textShadow: activeMode === 1 ? '0 1px 8px rgba(34, 1, 9, 0.78)' : 'none',
            }}
          >
            <button
              type="button"
              onClick={() => onNavigate(activeMode === 0 ? 'doneer' : 'over-ons')}
              className="inline-flex items-center gap-1.5 font-semibold hover:opacity-80 underline underline-offset-4 transition-opacity py-1"
            >
              <span>{activeMode === 0 ? 'Ga naar Steun EERDER' : 'Lees het persoonlijke verhaal'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <span className="opacity-45" aria-hidden="true">
              ·
            </span>

            <button
              type="button"
              onClick={onScrollToFacts}
              className="inline-flex items-center gap-1.5 font-medium opacity-85 hover:opacity-100 transition-opacity py-1"
            >
              <span>Scroll naar de feiten</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
