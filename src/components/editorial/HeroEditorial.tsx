import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { portfolio } from '@/data/portfolio';
import { useMagnetic } from '@/components/editorial/useMagnetic';
import { ProfileSigil } from '@/components/editorial/ProfileSigil';

export function HeroEditorial() {
  const sectionRef = useRef<HTMLElement>(null);
  const cta1Ref = useMagnetic<HTMLAnchorElement>(18);
  const cta2Ref = useMagnetic<HTMLAnchorElement>(14);

  useEffect(() => {
    const nodes = sectionRef.current?.querySelectorAll<HTMLElement>('a.magnetic:not([data-has-magnetic])');
    if (!nodes || !nodes.length) return;
    const cleanups: (()=>void)[] = [];
    nodes.forEach(el => {
      if (el === cta1Ref.current || el === cta2Ref.current) return;
      el.dataset.hasMagnetic = '1';
      const onMove = (e: MouseEvent) => {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width/2, cy = r.top + r.height/2;
        const dx = (e.clientX - cx) / (r.width/2);
        const dy = (e.clientY - cy) / (r.height/2);
        const dist = Math.sqrt(dx*dx+dy*dy);
        if (dist > 1.8) { gsap.to(el, {x:0,y:0,duration:0.5,ease:'power3.out'}); return; }
        gsap.to(el, {x: dx*10, y: dy*6, duration: 0.35, ease:'power3.out'});
      };
      const onLeave = () => gsap.to(el, {x:0,y:0,duration:0.6,ease:'elastic.out(1,0.35)'});
      window.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(()=>{ window.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); });
    });
    return () => cleanups.forEach(fn=>fn());
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="bg-[var(--panel-light)] relative overflow-hidden">
      {/* subtle editorial grid texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{ backgroundImage: `linear-gradient(to right, rgba(var(--paper-rgb),0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--paper-rgb),0.3) 1px, transparent 1px)`, backgroundSize: '80px 80px' }} />

      <div className="relative max-w-[1450px] mx-auto px-[4vw] pt-[84px] pb-10">
        {/* GIANT PORTFOLIO - award winning massive serif with gold dot */}
        <div className="border-b-[2.5px] border-[var(--border-dark)] pb-3 mb-8 reveal">
          <h1 className="font-serif text-[clamp(3.4rem,10.5vw,9.5rem)] font-[900] tracking-[-0.045em] leading-[0.9] text-[var(--text-dark)] flex flex-wrap items-baseline gap-[0.02em]">
            PORTFOLIO<span className="text-[var(--accent)] text-[0.9em] leading-none">.</span>
            <span className="hidden lg:inline-flex ml-auto self-end mb-3 font-mono text-[0.72rem] font-bold tracking-[0.18em] text-[var(--text-dark-muted)] border border-[rgba(var(--accent-rgb),0.22)] px-3 py-1.5 rounded-full bg-[var(--bg-light)]/60 backdrop-blur">2026 EDITION</span>
          </h1>
        </div>

        {/* MAIN GRID - completely new 2-col editorial */}
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-10 items-start">
          {/* LEFT - editorial content */}
          <div className="flex flex-col reveal" style={{ transitionDelay: '0.07s' }}>
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-[var(--accent)]" />
              <p className="text-[0.78rem] font-bold tracking-[0.18em] text-[var(--accent-hover)]">HELLO, I’M</p>
            </div>

            <h2 className="font-serif text-[clamp(2.6rem,4.5vw,3.7rem)] font-extrabold leading-[0.92] tracking-[-0.02em] text-[var(--text-dark)] mt-3">
              VAIBHAV<br />
              <span className="relative inline-block">
                TRIPATHI
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-[var(--accent)]/70" />
              </span>
            </h2>

            <p className="font-mono text-[0.78rem] font-bold tracking-[0.12em] text-[var(--accent-hover)] mt-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-hover)]" /> {portfolio.role.toUpperCase()} · KANPUR, INDIA
            </p>

            <p className="text-[0.98rem] leading-7 text-[var(--text-dark-muted)] mt-5 max-w-[560px]">{portfolio.bio}</p>

            <div className="font-script text-[2.2rem] text-[var(--accent-hover)] -rotate-[2.5deg] mt-4 ml-1">{portfolio.name}</div>

            <div className="flex flex-wrap gap-3.5 mt-6">
              <a ref={cta1Ref} href="#projects" className="magnetic inline-flex items-center gap-2 bg-[var(--bg-dark)] text-[var(--text-light)] px-7 py-3.5 rounded-full text-[0.82rem] font-bold tracking-[0.08em] shadow-[0_6px_20px_rgba(var(--shadow-rgb),0.18)] hover:bg-[var(--accent-hover)] transition-colors will-change-transform">
                SEE FEATURED WORK <span className="text-[var(--accent)]">→</span>
              </a>
              <a ref={cta2Ref} href="#projects" className="magnetic inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-[1.5px] border-[var(--border-dark)] text-[0.82rem] font-bold tracking-[0.08em] text-[var(--text-dark)] bg-transparent hover:bg-[var(--bg-dark)] hover:text-[var(--text-light)] transition-colors will-change-transform">
                VIEW PROJECTS ↓
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-6">
              {portfolio.social.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener" className="magnetic font-mono text-[0.72rem] font-bold tracking-wide border border-[rgba(var(--accent-rgb),0.18)] bg-[var(--bg-light)] text-[var(--text-dark)] px-3.5 py-1.5 rounded-full hover:border-[var(--accent-secondary)] hover:text-[var(--accent-hover)] transition-colors will-change-transform">
                  {s.name} ↗
                </a>
              ))}
            </div>

            <div className="hidden lg:flex gap-3 mt-6">
              <a href={`mailto:${portfolio.email}`} className="font-mono text-[0.72rem] bg-[var(--bg-light)] border border-[rgba(var(--accent-rgb),0.14)] text-[var(--text-dark-muted)] px-3 py-2 rounded-full hover:border-[var(--accent)] transition-colors">✉ {portfolio.email}</a>
            </div>
          </div>

          <ProfileSigil />
        </div>

        {/* BOTTOM PILLARS - completely new horizontal editorial strip */}
        <div className="grid md:grid-cols-3 gap-4 mt-10 reveal" style={{ transitionDelay: '0.22s' }}>
          {portfolio.pillars.map((p, i) => (
            <div key={p.title} className="group relative bg-[var(--bg-light-card)] border border-[rgba(var(--accent-rgb),0.22)] rounded-2xl p-5 hover:border-[var(--accent-secondary)] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(var(--shadow-rgb),0.08)] transition-all">
              <div className="absolute top-0 left-5 right-5 h-[2px] bg-[var(--accent)] opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[var(--bg-dark)] text-[var(--accent)] flex items-center justify-center font-mono text-[0.7rem] font-bold">0{i+1}</span>
                <span className="w-2 h-2 rounded-full bg-[var(--accent-hover)]" />
              </div>
              <h3 className="font-serif text-[0.95rem] font-extrabold tracking-[0.04em] text-[var(--text-dark)] mt-3">{p.title}</h3>
              <p className="text-[0.84rem] leading-[1.55] text-[var(--text-dark-muted)] mt-1.5">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* micro footer line */}
        <div className="mt-8 flex items-center gap-4 text-[0.68rem] font-mono tracking-[0.12em] text-[var(--text-dark-muted)]/70">
          <span className="h-[1px] flex-1 bg-[var(--bg-dark)]/10" />
          <span>SCROLL TO EXPLORE — CRAFTED WITH PRECISION</span>
          <span className="h-[1px] flex-1 bg-[var(--bg-dark)]/10" />
        </div>
      </div>
    </section>
  );
}
