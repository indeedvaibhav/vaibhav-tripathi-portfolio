import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { portfolio } from '@/data/portfolio';

const projects = [
  ...portfolio.projectsFeatured,
  ...portfolio.projectsSecondary,
];

/** A scroll controlled project reel: the scroll position is the timeline. */
export function ProjectsEditorial() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || projects.length < 2) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-film-panel]', section);
      const images = gsap.utils.toArray<HTMLElement>('[data-film-image]', section);
      const total = panels.length;
      gsap.set(panels, { autoAlpha: 0, xPercent: 0 });
      gsap.set(panels[0], { autoAlpha: 1, xPercent: 0 });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${(total - 1) * 105}%`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            onUpdate: (self) => setActive(Math.min(total - 1, Math.round(self.progress * (total - 1)))),
          },
        });
        for (let i = 1; i < total; i += 1) {
          const at = i - 1;
          timeline
            .to(panels[i - 1], { xPercent: -100, autoAlpha: 0, duration: 0.48, ease: 'power2.inOut' }, at)
            .fromTo(panels[i], { xPercent: 100, autoAlpha: 1 }, { xPercent: 0, duration: 0.68, ease: 'power3.inOut' }, at)
            .fromTo(images[i], { xPercent: 24, scale: 1.12 }, { xPercent: 0, scale: 1, duration: 0.9, ease: 'power2.out' }, at);
        }
        return () => timeline.scrollTrigger?.kill();
      });

      gsap.set(images[0], { scale: 1 });
      return () => mm.revert();
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative overflow-hidden bg-[var(--bg-dark)] text-[var(--text-light)]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 256 256%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col px-[5vw] py-8 md:px-[7vw] md:py-10">
        <header className="relative z-10 flex items-end justify-between gap-6 border-b border-[rgba(var(--accent-rgb),0.22)] pb-4">
          <div>
            <span className="mb-2 block font-mono text-[0.7rem] tracking-[0.18em] text-[var(--accent)]">01 / THE WORK</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none">A FEW THINGS <span className="text-[var(--accent)]">I BUILT</span></h2>
          </div>
          <span className="hidden pb-1 font-mono text-xs tracking-wider text-[var(--text-light-muted)] sm:block">SCROLL TO EXPLORE ↓</span>
        </header>

        <div className="relative mt-6 min-h-[64svh] flex-1 md:mt-8 md:min-h-0">
          {projects.map((project, i) => {
            const image = project.image;
            return (
              <article key={project.title} data-film-panel className="relative mb-8 grid min-h-[64svh] overflow-hidden rounded-[1.4rem] border border-[rgba(var(--accent-rgb),0.22)] bg-[var(--bg-dark-card)] md:absolute md:inset-0 md:mb-0 md:min-h-0 md:grid-cols-[1.08fr_0.92fr]">
                <div className="group relative aspect-video overflow-hidden bg-[#080708] md:aspect-auto md:min-h-0">
                  {image && <>
                    <img src={image} alt="" aria-hidden="true" loading={i < 2 ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl" />
                    <img data-film-image src={image} alt={`${project.title} project preview`} loading={i < 2 ? 'eager' : 'lazy'} className="absolute inset-0 z-[1] h-full w-full object-contain" />
                  </>}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[var(--bg-dark-card)]/30" />
                  <span className="absolute bottom-5 left-5 font-mono text-xs tracking-[0.16em] text-white/80">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 md:p-[clamp(1.75rem,3vw,3.5rem)]">
                  <span className="font-mono text-xs tracking-[0.16em] text-[var(--accent)]">{project.tags.slice(0, 3).join(' · ').toUpperCase()}</span>
                  <h3 className="mt-3 font-serif text-[clamp(2.35rem,4.8vw,5.4rem)] font-bold leading-[0.94] tracking-tight">{project.title}</h3>
                  <p className="mt-3 font-serif text-lg italic leading-snug text-[var(--accent)] sm:text-xl">{project.subtitle}</p>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--text-light-muted)] sm:text-base sm:leading-7">{project.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="rounded-full border border-[rgba(var(--accent-rgb),0.25)] px-3 py-1.5 font-mono text-[0.65rem] text-[var(--text-light-muted)]">{tag}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.liveLinks.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--bg-dark)] transition-transform hover:-translate-y-1">{link.label} ↗</a>)}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-[rgba(var(--accent-rgb),0.35)] px-4 py-2.5 text-sm font-bold transition-colors hover:bg-[rgba(var(--accent-rgb),0.12)]">{project.sourceLabel} ↗</a>}
                    {i === projects.length - 1 && <a href={portfolio.github} target="_blank" rel="noreferrer" className="rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--bg-dark)] transition-transform hover:-translate-y-1">Explore more projects ↗</a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <footer className="relative z-10 mt-2 flex items-center gap-4 pt-3">
          <span className="font-mono text-xs tracking-widest text-[var(--accent)]">{String(active + 1).padStart(2, '0')}</span>
          <div className="h-px flex-1 bg-[rgba(var(--accent-rgb),0.18)]"><div className="h-full bg-[var(--accent)] transition-[width] duration-300" style={{ width: `${((active + 1) / projects.length) * 100}%` }} /></div>
          <a href={portfolio.github} target="_blank" rel="noreferrer" className="font-mono text-xs tracking-wider text-[var(--text-light-muted)] transition-colors hover:text-[var(--accent)]">MORE ON GITHUB ↗</a>
        </footer>
      </div>
    </section>
  );
}
