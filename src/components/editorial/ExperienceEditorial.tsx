import { useRef } from 'react';
import { portfolio } from '@/data/portfolio';

export function ExperienceEditorial() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} id="experience" className="bg-[var(--bg-light)] text-[var(--text-dark)]">
      <div className="max-w-[1400px] mx-auto px-[4vw] py-[72px] sm:py-[88px]">
        <div className="flex flex-wrap justify-between items-end gap-4 border-b-2 border-[var(--border-dark)] pb-4 mb-10 reveal">
          <div>
            <span className="font-mono text-[0.78rem] tracking-[0.12em] text-[var(--accent)] block mb-1.5">05 / THE FIELD</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-extrabold tracking-[-0.02em] leading-none">EXPERIENCE</h2>
            <p className="font-mono text-[0.72rem] tracking-wide text-[var(--text-dark-muted)] mt-2">Selected work beyond the build.</p>
          </div>
          {portfolio.experience.length > 0 && <span className="hidden sm:inline-flex font-mono text-[0.72rem] tracking-[0.08em] text-[var(--text-dark)] border border-[var(--accent)]/20 bg-[var(--bg-light-card)] px-3.5 py-1.5 rounded-full">{String(portfolio.experience.length).padStart(2, '0')} ENTRIES</span>}
        </div>

        <div className="exp-wrap flex flex-col gap-5">
          {portfolio.experience.map((r, idx) => (
            <article key={r.title} className="exp-ticket group relative flex flex-col md:flex-row overflow-hidden rounded-[18px] border border-[var(--accent)]/15 bg-[var(--bg-light-card)] hover:border-[var(--accent)]/30 hover:shadow-[0_14px_36px_rgba(var(--shadow-rgb),0.08)] transition-all">
              <div className="relative flex min-h-[190px] md:min-h-[220px] md:w-[250px] shrink-0 items-center justify-center overflow-hidden bg-[var(--bg-dark)] text-[var(--text-light)]">
                {r.image ? <img src={r.image} alt={r.imageAlt} className="absolute inset-0 h-full w-full object-cover" /> : <div className="flex h-full min-h-[190px] w-full flex-col items-center justify-center gap-3 border-b border-[rgba(var(--accent-rgb),0.14)] bg-[linear-gradient(145deg,var(--bg-dark),var(--panel-dark))] px-5 text-center">
                  <span className="font-serif text-3xl font-black tracking-tight">{r.title === 'FlyRank AI' ? <>Fly<span className="text-[var(--accent-hover)]">y</span>Rank<sup className="ml-1 text-sm">AI</sup></> : 'TRIYOGI'}</span>
                  <span className="font-mono text-[0.62rem] tracking-[0.14em] text-[var(--text-light-muted)]/65">{r.title === 'Triyogi' ? 'INTERNSHIP IMAGE PLACEHOLDER' : 'EXPERIENCE'}</span>
                </div>}
                <span className="absolute bottom-3 left-3 font-mono text-[0.64rem] tracking-[0.1em] text-[var(--text-light-muted)]/70">0{idx + 1}</span>
              </div>
              <div className="flex-1 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-serif text-[1.22rem] sm:text-[1.35rem] font-extrabold leading-tight">{r.title} <span className="font-sans text-[0.86rem] font-semibold text-[var(--accent)]">— {r.role}</span></h3>
                  <span className="inline-flex font-mono text-[0.66rem] tracking-wide text-[var(--text-dark-muted)] border border-[var(--accent)]/15 bg-[var(--bg-light)] px-2.5 py-1 rounded-full">{r.period}</span>
                </div>
                <p className="mt-2 text-[0.90rem] leading-relaxed text-[var(--text-dark-muted)] max-w-[720px]">{r.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {r.tags.map(t => (
                    <span key={t} className="font-mono text-[0.70rem] tracking-wide bg-[var(--bg-light-card)] border border-[var(--accent)]/15 px-2.5 py-1 rounded-full text-[var(--text-dark)]">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
