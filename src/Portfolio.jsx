import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { Github, Linkedin, Mail, Globe, Cpu, ExternalLink, ChevronLeft, ChevronRight, Briefcase, Calendar, MapPin, Code, User } from "lucide-react";

// ─────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;0,9..40,900;1,9..40,300&family=Space+Mono:wght@400;700&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg:       #06030f;
    --bg2:      #0b0618;
    --p:        #9b5cff;
    --p2:       #c084fc;
    --c:        #22d3ee;
    --g:        #34d399;
    --text:     #e8e0ff;
    --muted:    #7c6fa0;
    --border:   rgba(155, 92, 255, 0.18);
    --card:     rgba(155, 92, 255, 0.04);
    --mono:     'Space Mono', monospace;
    --sans:     'DM Sans', sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    overflow-x: hidden;
  }

  /* ── NAV ── */
  .pill-nav {
    position: fixed;
    top: 22px; left: 50%;
    transform: translateX(-50%);
    z-index: 9000;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 8px 6px 14px;
    background: rgba(6,3,15,0.75);
    backdrop-filter: blur(20px);
    border: 1px solid var(--border);
    border-radius: 999px;
    box-shadow: 0 0 40px rgba(155,92,255,0.12);
  }

  .nav-logo {
    font-family: var(--mono);
    font-size: .85rem;
    font-weight: 700;
    padding: 4px 12px;
    margin-right: 6px;
    letter-spacing: 1px;
    background: linear-gradient(135deg, var(--p) 0%, var(--c) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    border-right: 1px solid var(--border);
  }

  .nav-item {
    padding: 6px 14px;
    border-radius: 999px;
    font-size: .75rem;
    font-weight: 500;
    color: var(--muted);
    background: none;
    border: none;
    cursor: pointer;
    transition: all .25s;
    letter-spacing: .3px;
  }

  .nav-item:hover  { color: var(--text); background: rgba(155,92,255,.12); }
  .nav-item.active { color: #fff; background: rgba(155,92,255,.22); }

  /* ── HERO ── */
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    overflow: hidden;
  }

  .hero-overlay {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(155,92,255,.08) 0%, var(--bg) 70%);
    z-index: 1;
  }

  .hero-content { position: relative; z-index: 2; padding: 0 24px; }

  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 14px 5px 8px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: rgba(155,92,255,.08);
    font-family: var(--mono);
    font-size: .72rem;
    color: var(--p2);
    margin-bottom: 28px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }

  .eyebrow-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--g);
    animation: blink 2s ease-in-out infinite;
  }

  @keyframes blink {
    0%,100% { opacity:1; box-shadow: 0 0 0 0 rgba(52,211,153,.5); }
    50% { opacity:.5; box-shadow: 0 0 0 5px rgba(52,211,153,0); }
  }

  .hero-name {
    font-size: clamp(3.2rem, 9vw, 7rem);
    font-weight: 900;
    line-height: 1.0;
    letter-spacing: -3px;
    margin-bottom: 12px;
    background: linear-gradient(135deg, #fff 20%, var(--p2) 55%, var(--c) 90%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-sub {
    font-family: var(--mono);
    font-size: clamp(.95rem, 2.5vw, 1.3rem);
    color: #c4b5fd;
    margin-bottom: 48px;
    min-height: 2rem;
  }

  .hero-sub .typed { color: var(--c); text-shadow: 0 0 20px rgba(34,211,238,.3); }
  .hero-sub .cursor-char { color: var(--p2); animation: blink-cur .6s step-start infinite; }

  @keyframes blink-cur { 0%,100%{opacity:1} 50%{opacity:0} }

  .cta-row {
    display: flex;
    gap: 14px;
    justify-content: center;
    flex-wrap: wrap;
  }

  /* ── STAR BUTTON ── */
  .star-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 11px 26px;
    border-radius: 12px;
    font-family: var(--sans);
    font-size: .88rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    overflow: hidden;
    transition: transform .2s, box-shadow .3s;
    letter-spacing: .2px;
  }

  .star-btn:hover { transform: translateY(-2px); }

  .star-btn.primary {
    background: linear-gradient(135deg, var(--p) 0%, #6d28d9 100%);
    color: #fff;
    box-shadow: 0 0 0 1px rgba(155,92,255,.4), 0 6px 30px rgba(155,92,255,.35);
  }

  .star-btn.primary:hover { box-shadow: 0 0 0 1px rgba(155,92,255,.6), 0 10px 40px rgba(155,92,255,.5); }

  .star-btn.ghost {
    background: rgba(255,255,255,.04);
    color: var(--text);
    border: 1px solid var(--border);
  }

  .star-btn.ghost:hover { background: rgba(155,92,255,.1); border-color: var(--p); }

  .star-shine {
    position: absolute;
    top: 0; left: -60%;
    width: 40%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent);
    transform: skewX(-20deg);
    animation: shine 3.5s ease-in-out infinite;
  }

  @keyframes shine {
    0%   { left: -60%; opacity: 0; }
    30%  { opacity: 1; }
    60%  { left: 130%; opacity: 0; }
    100% { left: 130%; opacity: 0; }
  }

  /* ── SCROLL INDICATOR ── */
  .scroll-hint {
    position: absolute;
    bottom: 36px; left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    z-index: 2;
  }

  .scroll-hint span {
    font-family: var(--mono);
    font-size: .65rem;
    letter-spacing: 3px;
    color: var(--muted);
    text-transform: uppercase;
  }

  .scroll-line {
    width: 1px;
    height: 44px;
    background: linear-gradient(to bottom, var(--p), transparent);
    animation: scroll-pulse 2s ease-in-out infinite;
  }

  @keyframes scroll-pulse {
    0%,100% { opacity: 1; transform: scaleY(1); }
    50% { opacity: .4; transform: scaleY(.6); }
  }

  /* ── SECTIONS ── */
  .section {
    padding: 100px 32px;
    max-width: 1080px;
    margin: 0 auto;
  }

  .divider { border: none; border-top: 1px solid var(--border); }

  .section-tag {
    font-family: var(--mono);
    font-size: .7rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--p);
    margin-bottom: 14px;
  }

  .section-title {
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    font-weight: 900;
    letter-spacing: -1.5px;
    margin-bottom: 52px;
    background: linear-gradient(135deg, #fff 50%, var(--p2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── ABOUT ── */
  .about-content {
    display: flex;
    gap: 40px;
    align-items: flex-start;
  }

  .about-text {
    flex: 1;
    font-size: .95rem;
    color: #c4b5fd;
    line-height: 1.9;
  }

  .about-highlights {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
    margin-top: 32px;
  }

  .about-highlight-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    transition: all .3s;
  }

  .about-highlight-card:hover {
    border-color: rgba(155,92,255,.4);
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(155,92,255,.1);
  }

  .about-highlight-icon {
    width: 40px; height: 40px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .about-highlight-label {
    font-size: .78rem;
    color: var(--muted);
    font-family: var(--mono);
  }

  .about-highlight-value {
    font-size: .95rem;
    color: #fff;
    font-weight: 600;
  }

  /* ── CAROUSEL ── */
  .carousel-outer { overflow: hidden; }

  .carousel-track {
    display: flex;
    gap: 20px;
    transition: transform .45s cubic-bezier(.25,1,.5,1);
    will-change: transform;
  }

  .proj-card {
    min-width: 320px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px;
    flex-shrink: 0;
    transition: border-color .3s, transform .3s, box-shadow .3s;
    position: relative;
    overflow: hidden;
  }

  .proj-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top left, rgba(155,92,255,.06), transparent 60%);
    pointer-events: none;
  }

  .proj-card:hover {
    border-color: rgba(155,92,255,.45);
    transform: translateY(-5px);
    box-shadow: 0 20px 50px rgba(155,92,255,.15);
  }

  .proj-icon-wrap {
    width: 46px; height: 46px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
    border: 1px solid var(--border);
  }

  .proj-title { font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 10px; }
  .proj-desc { font-size: .82rem; color: var(--muted); line-height: 1.7; margin-bottom: 20px; }

  .proj-links {
    display: flex;
    gap: 10px;
    margin-bottom: 16px;
  }

  .proj-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 12px;
    border-radius: 8px;
    font-size: .72rem;
    font-family: var(--mono);
    font-weight: 700;
    color: var(--c);
    background: rgba(34,211,238,.08);
    border: 1px solid rgba(34,211,238,.2);
    text-decoration: none;
    transition: all .2s;
    cursor: pointer;
  }

  .proj-link:hover {
    background: rgba(34,211,238,.18);
    border-color: var(--c);
    transform: translateY(-1px);
  }

  .tag-row { display: flex; flex-wrap: wrap; gap: 7px; }
  .tag {
    padding: 3px 10px;
    border-radius: 999px;
    font-size: .7rem;
    font-family: var(--mono);
    font-weight: 700;
    color: var(--p2);
    background: rgba(155,92,255,.1);
    border: 1px solid rgba(155,92,255,.2);
    letter-spacing: .5px;
  }

  .carousel-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 28px;
  }

  .carousel-dots { display: flex; gap: 8px; }

  .cdot {
    width: 8px; height: 8px;
    border-radius: 4px;
    background: rgba(155,92,255,.25);
    border: none;
    cursor: pointer;
    transition: all .3s;
  }

  .cdot.active { width: 28px; background: var(--p); }

  .carousel-arrows { display: flex; gap: 8px; }

  .carr-btn {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: rgba(155,92,255,.1);
    border: 1px solid var(--border);
    color: var(--text);
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all .2s;
  }

  .carr-btn:hover { background: rgba(155,92,255,.25); border-color: var(--p); color: #fff; }
  .carr-btn:disabled { opacity: .3; cursor: not-allowed; }

  /* ── EXPERIENCE ── */
  .exp-timeline {
    position: relative;
    padding-left: 32px;
  }

  .exp-timeline::before {
    content: '';
    position: absolute;
    left: 7px; top: 8px; bottom: 8px;
    width: 2px;
    background: linear-gradient(to bottom, var(--p), var(--c), var(--g));
    border-radius: 2px;
  }

  .exp-item {
    position: relative;
    margin-bottom: 36px;
    padding: 24px 28px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    transition: all .3s;
  }

  .exp-item:last-child { margin-bottom: 0; }

  .exp-item:hover {
    border-color: rgba(155,92,255,.4);
    transform: translateX(4px);
    box-shadow: 0 10px 40px rgba(155,92,255,.1);
  }

  .exp-item::before {
    content: '';
    position: absolute;
    left: -29px; top: 28px;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: var(--p);
    border: 2px solid var(--bg);
    box-shadow: 0 0 0 3px rgba(155,92,255,.3);
  }

  .exp-role {
    font-size: 1.05rem;
    font-weight: 700;
    color: #fff;
    margin-bottom: 4px;
  }

  .exp-company {
    font-size: .88rem;
    color: var(--p2);
    font-weight: 500;
    margin-bottom: 10px;
  }

  .exp-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: center;
  }

  .exp-meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: .76rem;
    font-family: var(--mono);
    color: var(--muted);
  }

  .exp-type {
    display: inline-flex;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: .68rem;
    font-family: var(--mono);
    font-weight: 700;
    letter-spacing: .5px;
    text-transform: uppercase;
  }

  .exp-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 14px;
  }

  .exp-skill {
    padding: 2px 8px;
    border-radius: 6px;
    font-size: .68rem;
    font-family: var(--mono);
    color: var(--c);
    background: rgba(34,211,238,.08);
    border: 1px solid rgba(34,211,238,.15);
  }

  /* ── SKILLS ── */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px,1fr));
    gap: 14px;
  }

  .skill-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 22px 12px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    font-size: .8rem;
    font-family: var(--mono);
    color: var(--muted);
    cursor: default;
    transition: all .3s;
    position: relative;
    overflow: hidden;
  }

  .skill-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(155,92,255,.06), rgba(34,211,238,.04));
    opacity: 0;
    transition: opacity .3s;
  }

  .skill-card:hover::after { opacity: 1; }
  .skill-card:hover { border-color: rgba(155,92,255,.4); color: var(--text); transform: translateY(-3px); }
  .skill-emoji { font-size: 1.5rem; }

  /* ── CONTACT ── */
  .contact-section {
    text-align: center;
    padding: 80px 32px 60px;
    border-top: 1px solid var(--border);
    position: relative;
    overflow: hidden;
  }

  .contact-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 60% 60% at 50% 100%, rgba(155,92,255,.08), transparent);
    pointer-events: none;
  }

  .contact-desc {
    color: #c4b5fd;
    max-width: 420px;
    margin: 0 auto 36px;
    font-size: .9rem;
    line-height: 1.8;
  }

  .social-row { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

  /* ── FOOTER ── */
  footer {
    text-align: center;
    padding: 28px;
    font-family: var(--mono);
    font-size: .7rem;
    color: var(--muted);
    border-top: 1px solid rgba(155,92,255,.08);
    letter-spacing: 1px;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .pill-nav { gap: 2px; padding: 5px 6px 5px 10px; }
    .nav-item { padding: 5px 10px; font-size: .68rem; }
    .nav-logo { font-size: .75rem; padding-right: 8px; margin-right: 4px; }
    .about-highlights { grid-template-columns: 1fr 1fr; }
    .exp-meta { gap: 10px; }
    .section { padding: 60px 20px; }
  }

  @media (max-width: 480px) {
    .about-highlights { grid-template-columns: 1fr; }
    .nav-item { padding: 4px 8px; font-size: .65rem; }
  }
`;

// ─────────────────────────────────────────
// FLOATING LINES (Three.js)
// ─────────────────────────────────────────
const VERT = `
precision highp float;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform float iTime;
uniform vec3  iResolution;
uniform float animationSpeed;
uniform vec2  iMouse;
uniform bool  interactive;
uniform float bendRadius;
uniform float bendStrength;
uniform float bendInfluence;

const vec3 P = vec3(0.61, 0.36, 1.0);
const vec3 C = vec3(0.13, 0.83, 0.93);
const vec3 G = vec3(0.20, 0.83, 0.60);

mat2 rot(float r){ return mat2(cos(r),sin(r),-sin(r),cos(r)); }

float wave(vec2 uv, float off, vec2 suv, vec2 muv, bool bend){
  float t = iTime * animationSpeed;
  float amp = sin(off + t * 0.22) * 0.28;
  float y = sin(uv.x + off + t * 0.11) * amp;
  if(bend){
    vec2 d = suv - muv;
    float infl = exp(-dot(d,d) * bendRadius);
    y += (muv.y - suv.y) * infl * bendStrength * bendInfluence;
  }
  float m = uv.y - y;
  return 0.018 / max(abs(m) + 0.008, 1e-4);
}

void main(){
  vec2 uv = (2.0 * gl_FragCoord.xy - iResolution.xy) / iResolution.y;
  uv.y *= -1.0;

  vec2 muv = vec2(0.0);
  if(interactive){
    muv = (2.0 * iMouse - iResolution.xy) / iResolution.y;
    muv.y *= -1.0;
  }

  vec3 col = vec3(0.0);

  // Middle waves — purple→cyan gradient
  for(int i = 0; i < 9; i++){
    float fi = float(i);
    float t  = fi / 8.0;
    vec3 lc  = mix(P, C, t) * 0.55;
    float ang = 0.18 * log(length(uv) + 1.0);
    vec2 ruv = uv * rot(ang);
    col += lc * wave(ruv + vec2(0.05*fi + 5.0, 0.0), 2.0 + 0.16*fi, uv, muv, interactive);
  }

  // Bottom waves — cyan→green, subtle
  for(int i = 0; i < 7; i++){
    float fi = float(i);
    float t  = fi / 6.0;
    vec3 lc  = mix(C, G, t) * 0.35;
    float ang = -0.9 * log(length(uv) + 1.0);
    vec2 ruv = uv * rot(ang);
    col += lc * wave(ruv + vec2(0.05*fi + 2.0, -0.75), 1.5 + 0.2*fi, uv, muv, interactive) * 0.22;
  }

  // Top waves — purple, faint
  for(int i = 0; i < 5; i++){
    float fi = float(i);
    vec3 lc  = P * 0.3;
    float ang = -0.4 * log(length(uv) + 1.0);
    vec2 ruv = uv * rot(ang);
    ruv.x *= -1.0;
    col += lc * wave(ruv + vec2(0.06*fi + 10.0, 0.55), 1.0 + 0.22*fi, uv, muv, interactive) * 0.1;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

function FloatingLines() {
  const ref = useRef(null);
  const mouse = useRef(new THREE.Vector2(-1000,-1000));
  const tMouse = useRef(new THREE.Vector2(-1000,-1000));
  const infl = useRef(0);
  const tInfl = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;

    const scene    = new THREE.Scene();
    const camera   = new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    Object.assign(renderer.domElement.style, { width:'100%', height:'100%', display:'block' });
    el.appendChild(renderer.domElement);

    const uniforms = {
      iTime:         { value: 0 },
      iResolution:   { value: new THREE.Vector3(1,1,1) },
      animationSpeed:{ value: 0.75 },
      iMouse:        { value: new THREE.Vector2(-1000,-1000) },
      interactive:   { value: true },
      bendRadius:    { value: 5.0 },
      bendStrength:  { value: -0.5 },
      bendInfluence: { value: 0 },
    };

    const mat  = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG });
    const geo  = new THREE.PlaneGeometry(2,2);
    scene.add(new THREE.Mesh(geo, mat));

    const resize = () => {
      if (!alive) return;
      const w = el.clientWidth||1, h = el.clientHeight||1;
      renderer.setSize(w, h, false);
      uniforms.iResolution.value.set(renderer.domElement.width, renderer.domElement.height, 1);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const onMove  = e => {
      const r = renderer.domElement.getBoundingClientRect();
      const dpr = renderer.getPixelRatio();
      tMouse.current.set((e.clientX - r.left)*dpr, (r.height - (e.clientY - r.top))*dpr);
      tInfl.current = 1;
    };
    const onLeave = () => { tInfl.current = 0; };
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerleave', onLeave);

    const clock = new THREE.Clock();
    let raf;
    const loop = () => {
      if (!alive) return;
      uniforms.iTime.value = clock.getElapsedTime();
      mouse.current.lerp(tMouse.current, 0.06);
      uniforms.iMouse.value.copy(mouse.current);
      infl.current += (tInfl.current - infl.current) * 0.06;
      uniforms.bendInfluence.value = infl.current;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      geo.dispose(); mat.dispose(); renderer.dispose(); renderer.forceContextLoss();
      renderer.domElement.parentElement?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={ref} style={{ position:'absolute', inset:0, mixBlendMode:'screen', zIndex:0 }} />
  );
}

// ─────────────────────────────────────────
// TEXT TYPE
// ─────────────────────────────────────────
function TextType({ texts, speed=75, del=40, pause=2000, cur="_" }) {
  const [disp, setDisp] = useState('');
  const [idx, setIdx] = useState(0);
  const [ch, setCh]   = useState(0);
  const [ing, setIng] = useState(false);

  useEffect(() => {
    const txt = texts[idx];
    let t;
    if (!ing && ch <= txt.length) {
      t = setTimeout(() => { setDisp(txt.slice(0,ch)); setCh(c=>c+1); }, speed);
    } else if (!ing && ch > txt.length) {
      t = setTimeout(() => setIng(true), pause);
    } else if (ing && ch > 0) {
      t = setTimeout(() => { setDisp(txt.slice(0,ch-1)); setCh(c=>c-1); }, del);
    } else {
      setIng(false); setIdx(i=>(i+1)%texts.length);
    }
    return () => clearTimeout(t);
  }, [ch, ing, idx, texts, speed, del, pause]);

  return <><span className="typed">{disp}</span><span className="cursor-char">{cur}</span></>;
}

// ─────────────────────────────────────────
// STAR BUTTON
// ─────────────────────────────────────────
function StarBtn({ href, children, primary, onClick }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      onClick={onClick}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      className={`star-btn ${primary ? 'primary' : 'ghost'}`}
    >
      <span className="star-shine" />
      {children}
    </Tag>
  );
}

// ─────────────────────────────────────────
// PROJECT DATA
// ─────────────────────────────────────────
const PROJECTS = [
  {
    id:1, title:'NEXUS-Bot',
    desc:'Advanced AI Code Engine powered by CodeGemma-2B via Ollama, built with Streamlit. Features 5 modes — Code Generation, Debug & Fix, Optimize, Explain, and Enterprise Mode with auto language detection and complexity analysis.',
    tags:['Python','Streamlit','Ollama','CodeGemma','AI'],
    icon:<Cpu size={20}/>, bg:'rgba(34,211,238,.12)', color:'#22d3ee',
    github:'https://github.com/Irfan-del-droid/NEXUS-Bot',
  },
  {
    id:2, title:'Number Guess Game',
    desc:'A fun, interactive number guessing game built with React and Vite, deployed on Firebase Hosting. Clean UI with smooth gameplay mechanics.',
    tags:['React','Vite','Firebase','JavaScript'],
    icon:<Globe size={20}/>, bg:'rgba(52,211,153,.12)', color:'#34d399',
    github:'https://github.com/Irfan-del-droid',
    live:'https://number-guess-irfan.web.app/',
  },
];

// ─────────────────────────────────────────
// EXPERIENCE DATA
// ─────────────────────────────────────────
const EXPERIENCE = [
  {
    role: 'Python Full Stack Developer',
    company: 'PUMO Technovation India Private Limited',
    duration: 'Oct 2025 – Dec 2025 · 3 mos',
    location: 'Kanchipuram, Tamil Nadu, India',
    type: 'Apprenticeship',
    typeColor: { bg: 'rgba(155,92,255,.12)', color: '#c084fc' },
    skills: ['Full-Stack Development', 'Python', 'Software Engineering'],
    mode: 'On-site',
  },
  {
    role: 'Student Intern',
    company: 'InLighnX Global Private Limited',
    duration: 'Nov 2025 – Dec 2025 · 2 mos',
    location: 'Bengaluru, Karnataka, India',
    type: 'Internship',
    typeColor: { bg: 'rgba(34,211,238,.12)', color: '#22d3ee' },
    skills: ['Software Development', 'Problem Solving'],
    mode: 'Remote',
  },
  {
    role: 'Java Developer Intern',
    company: 'Oasis Infobyte',
    duration: 'Nov 2025 – Dec 2025 · 2 mos',
    location: 'New Delhi, Delhi, India',
    type: 'Internship',
    typeColor: { bg: 'rgba(52,211,153,.12)', color: '#34d399' },
    skills: ['Java', 'Core Java', 'Debugging'],
    mode: 'Remote',
  },
];

// ─────────────────────────────────────────
// PROJECT CAROUSEL
// ─────────────────────────────────────────
function Carousel() {
  const [pos, setPos] = useState(0);
  const startX = useRef(null);
  const dragging = useRef(false);
  const CW = 340, GAP = 20;

  const prev = () => setPos(p => Math.max(p-1,0));
  const next = () => setPos(p => Math.min(p+1, PROJECTS.length-1));

  const dStart = e => { startX.current = e.touches?.[0]?.clientX ?? e.clientX; dragging.current=true; };
  const dEnd   = e => {
    if (!dragging.current) return; dragging.current=false;
    const ex = e.changedTouches?.[0]?.clientX ?? e.clientX;
    const d  = startX.current - ex;
    if (d > 40) next();
    if (d < -40) prev();
  };

  return (
    <div>
      <div className="carousel-outer">
        <div
          className="carousel-track"
          style={{ transform: `translateX(${-pos*(CW+GAP)}px)` }}
          onMouseDown={dStart} onMouseUp={dEnd}
          onMouseLeave={e=>{ if(dragging.current) dEnd(e); }}
          onTouchStart={dStart} onTouchEnd={dEnd}
        >
          {PROJECTS.map(p => (
            <div key={p.id} className="proj-card" style={{ minWidth:CW, userSelect:'none' }}>
              <div className="proj-icon-wrap" style={{ background:p.bg }}>
                <span style={{ color:p.color }}>{p.icon}</span>
              </div>
              <div className="proj-title">{p.title}</div>
              <div className="proj-desc">{p.desc}</div>
              <div className="proj-links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="proj-link">
                    <Github size={12}/> Source
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="proj-link">
                    <ExternalLink size={12}/> Live Demo
                  </a>
                )}
              </div>
              <div className="tag-row">{p.tags.map(t=><span key={t} className="tag">{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <div className="carousel-dots">
          {PROJECTS.map((_,i)=>(
            <button key={i} className={`cdot ${pos===i?'active':''}`} onClick={()=>setPos(i)} />
          ))}
        </div>
        <div className="carousel-arrows">
          <button className="carr-btn" onClick={prev} disabled={pos===0}><ChevronLeft size={16}/></button>
          <button className="carr-btn" onClick={next} disabled={pos===PROJECTS.length-1}><ChevronRight size={16}/></button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// PILL NAV
// ─────────────────────────────────────────
const NAV_ITEMS = ['Home','About','Projects','Experience','Skills','Contact'];

function PillNav({ active, scrollTo }) {
  return (
    <nav className="pill-nav">
      <span className="nav-logo">SI</span>
      {NAV_ITEMS.map(n => (
        <button
          key={n}
          className={`nav-item ${active===n.toLowerCase()?'active':''}`}
          onClick={() => scrollTo(n.toLowerCase())}
        >{n}</button>
      ))}
    </nav>
  );
}

// ─────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────
const SKILLS = [
  {n:'React',e:'⚛️'},{n:'FastAPI',e:'⚡'},{n:'Flutter',e:'📱'},
  {n:'Python',e:'🐍'},{n:'Java',e:'☕'},{n:'C/C++',e:'🔧'},
  {n:'SQL',e:'🗃️'},{n:'Three.js',e:'🌐'},{n:'Docker',e:'🐳'},
  {n:'GCP',e:'☁️'},{n:'x86 ASM',e:'💾'},{n:'Git',e:'🔀'},
  {n:'Dart',e:'🎯'},{n:'Gemini',e:'🤖'},{n:'LangGraph',e:'🔗'},
];

// ─────────────────────────────────────────
// APP
// ─────────────────────────────────────────
export default function Portfolio() {
  const [active, setActive] = useState('home');

  // Inject global CSS once
  useEffect(() => {
    const s = document.createElement('style');
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
    setActive(id);
  }, []);

  // Intersection observer for active nav
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.35 });
    ['home','about','projects','experience','skills','contact'].forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ background:'#06030f', minHeight:'100vh' }}>
      <PillNav active={active} scrollTo={scrollTo} />

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <FloatingLines />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            Open to opportunities · Chennai, IN
          </div>

          <h1 className="hero-name">Shek&nbsp;Irfan</h1>

          <p className="hero-sub">
            <TextType
              texts={[
                'Full Stack Developer',
                'Competitive Programmer',
                'Open Source Contributor',
                'CS @ B.S.A. Crescent',
                'Building cool things™',
              ]}
              speed={70} del={38} pause={2200} cur="_"
            />
          </p>

          <div className="cta-row">
            <StarBtn href="https://github.com/Irfan-del-droid" primary>
              <Github size={17}/> GitHub
            </StarBtn>
            <StarBtn href="https://www.linkedin.com/in/shek-irfan-s-b7422133a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
              <Linkedin size={17}/> LinkedIn
            </StarBtn>
            <StarBtn onClick={() => scrollTo('projects')}>
              <ExternalLink size={17}/> My Work
            </StarBtn>
          </div>
        </div>

        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      <hr className="divider" />

      {/* ── ABOUT ── */}
      <div id="about" className="section">
        <div className="section-tag">{'// about'}</div>
        <div className="section-title">Who I Am</div>
        <div className="about-text">
          Pursuing a Bachelor of Technology in Computer Science and Engineering at BSA Crescent
          Institute of Science and Technology, with expected graduation in May 2028. Developed
          foundational knowledge in software engineering practices, Python, SQL, and C++ through
          academic coursework and practical projects.
          <br /><br />
          Recently contributed as a Python Full Stack Developer at PUMO Technovation India Private
          Limited, focusing on software engineering practices. Previously completed an internship
          with InLighnX Global Private Limited, further refining technical and problem-solving skills.
          Dedicated to enhancing expertise in software development and engineering.
        </div>
        <div className="about-highlights">
          <div className="about-highlight-card">
            <div className="about-highlight-icon" style={{ background: 'rgba(155,92,255,.12)' }}>
              <User size={18} style={{ color: '#c084fc' }} />
            </div>
            <div>
              <div className="about-highlight-label">Education</div>
              <div className="about-highlight-value">B.Tech CSE</div>
            </div>
          </div>
          <div className="about-highlight-card">
            <div className="about-highlight-icon" style={{ background: 'rgba(34,211,238,.12)' }}>
              <MapPin size={18} style={{ color: '#22d3ee' }} />
            </div>
            <div>
              <div className="about-highlight-label">Location</div>
              <div className="about-highlight-value">Chennai, IN</div>
            </div>
          </div>
          <div className="about-highlight-card">
            <div className="about-highlight-icon" style={{ background: 'rgba(52,211,153,.12)' }}>
              <Briefcase size={18} style={{ color: '#34d399' }} />
            </div>
            <div>
              <div className="about-highlight-label">Experience</div>
              <div className="about-highlight-value">3 Roles</div>
            </div>
          </div>
          <div className="about-highlight-card">
            <div className="about-highlight-icon" style={{ background: 'rgba(248,113,113,.12)' }}>
              <Code size={18} style={{ color: '#f87171' }} />
            </div>
            <div>
              <div className="about-highlight-label">Focus</div>
              <div className="about-highlight-value">Full Stack</div>
            </div>
          </div>
        </div>
      </div>

      <hr className="divider" />

      {/* ── PROJECTS ── */}
      <div id="projects" className="section">
        <div className="section-tag">{'// work'}</div>
        <div className="section-title">Featured Projects</div>
        <Carousel />
      </div>

      <hr className="divider" />

      {/* ── EXPERIENCE ── */}
      <div id="experience" className="section">
        <div className="section-tag">{'// career'}</div>
        <div className="section-title">Experience</div>
        <div className="exp-timeline">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="exp-item">
              <div className="exp-role">{exp.role}</div>
              <div className="exp-company">{exp.company}</div>
              <div className="exp-meta">
                <span className="exp-meta-item">
                  <Calendar size={13}/> {exp.duration}
                </span>
                <span className="exp-meta-item">
                  <MapPin size={13}/> {exp.location}
                </span>
                <span className="exp-type" style={{ background: exp.typeColor.bg, color: exp.typeColor.color }}>
                  {exp.type} · {exp.mode}
                </span>
              </div>
              {exp.skills && (
                <div className="exp-skills">
                  {exp.skills.map(s => <span key={s} className="exp-skill">{s}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      {/* ── SKILLS ── */}
      <div id="skills" className="section">
        <div className="section-tag">{'// expertise'}</div>
        <div className="section-title">Tech Stack</div>
        <div className="skills-grid">
          {SKILLS.map(s => (
            <div key={s.n} className="skill-card">
              <span className="skill-emoji">{s.e}</span>
              <span>{s.n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── CONTACT ── */}
      <div id="contact" className="contact-section">
        <div className="contact-bg" />
        <div style={{ position:'relative', zIndex:1 }}>
          <div className="section-tag" style={{ textAlign:'center' }}>{'// connect'}</div>
          <div className="section-title" style={{ textAlign:'center', marginBottom:20 }}>
            Let's Build Something
          </div>
          <p className="contact-desc">
            Always down for hackathons, open-source collabs, and internship conversations. Ping me anytime.
          </p>
          <div className="social-row">
            <StarBtn href="https://github.com/Irfan-del-droid" primary>
              <Github size={18}/> GitHub
            </StarBtn>
            <StarBtn href="https://www.linkedin.com/in/shek-irfan-s-b7422133a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
              <Linkedin size={18}/> LinkedIn
            </StarBtn>
            <StarBtn href="mailto:s.shekirfan993@gmail.com">
              <Mail size={18}/> Email
            </StarBtn>
          </div>
        </div>
      </div>

      <footer>
        <span>© 2025 SHEK IRFAN · BUILT WITH REACT + THREE.JS</span>
      </footer>
    </div>
  );
}
