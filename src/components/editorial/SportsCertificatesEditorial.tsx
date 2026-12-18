import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { sportsCertificates } from '@/data/sportsCertificates';

const preview = sportsCertificates.slice(0, 5);

export function SportsCertificatesEditorial() {
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : sportsCertificates[active];

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="sports" className="relative overflow-hidden border-t border-[rgba(var(--accent-rgb),0.18)] bg-[var(--accent-hover)] text-[var(--text-light)]">
      <div aria-hidden className="pointer-events-none absolute -right-36 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.18),transparent_68%)]" />
      <div className="relative mx-auto max-w-[1400px] px-[4vw] py-[68px] sm:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(var(--paper-rgb),0.18)] pb-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[0.70rem] font-bold tracking-[0.15em] text-[var(--accent)]">
              <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] text-[var(--bg-dark)]">🏆</span>
              06 / FIELD HONORS — SPORTS
            </div>
            <h2 className="mt-2 font-serif text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-none tracking-tight">SPORTS <span className="font-normal italic text-[var(--text-light-muted)]">— Certificates</span></h2>
            <p className="mt-2 font-mono text-[0.70rem] tracking-wide text-[var(--text-light-muted)]">26 framed proofs — courts, track, podiums &amp; captaincy · tap to enlarge</p>
          </div>
          <span className="rounded-full border border-[var(--border-light)]/15 bg-[var(--bg-light-card)]/10 px-3 py-1.5 font-mono text-[0.62rem] tracking-wide text-[var(--text-light)]/80">ST. THOMAS · 2018–24</span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((certificate, index) => (
            <button key={certificate.image} type="button" onClick={() => setActive(index)} aria-label={`Open ${certificate.name}`} className="group overflow-hidden rounded-[18px] border border-[rgba(var(--accent-rgb),0.2)] bg-[var(--bg-light)] text-left shadow-[0_14px_30px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(0,0,0,0.28)]">
              <div className="relative grid aspect-[1.42] place-items-center overflow-hidden bg-[#eee8de] p-3 sm:p-4">
                <img src={certificate.image} alt={certificate.name} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
                <span className="absolute left-3 top-3 rounded-full bg-[var(--bg-dark)] px-2 py-1 font-mono text-[0.58rem] font-bold text-[var(--accent)]">{String(index + 1).padStart(2, '0')}</span>
                <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-[rgba(var(--accent-rgb),0.16)] bg-[var(--bg-light-card)] text-[var(--accent-hover)]">↗</span>
              </div>
              <div className="px-4 pb-3 pt-2">
                <h3 className="font-mono text-[0.72rem] font-bold tracking-wide text-[var(--text-dark)]">{certificate.name}</h3>
                <p className="mt-1 font-mono text-[0.62rem] tracking-wide text-[var(--text-dark-muted)]">Tap to enlarge</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(var(--paper-rgb),0.16)] pt-4">
          <span className="font-mono text-[0.66rem] tracking-wide text-[var(--text-light-muted)]">Showing 5 of {sportsCertificates.length} certificates</span>
          <Link to="/archive#sports" className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-light)] px-4 py-2 font-mono text-[0.70rem] font-bold tracking-wide text-[var(--accent-hover)] transition-colors hover:bg-[var(--bg-light-card)]">VIEW ALL {sportsCertificates.length} CERTIFICATES <span aria-hidden>→</span></Link>
        </div>
      </div>

      {selected && (
        <div role="dialog" aria-modal="true" aria-label={selected.name} className="fixed inset-0 z-[1000] grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onClick={() => setActive(null)}>
          <div className="relative flex max-h-[94vh] w-full max-w-6xl flex-col rounded-2xl border border-white/10 bg-[var(--bg-dark-card)] p-3 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Close certificate" onClick={() => setActive(null)} className="absolute right-5 top-5 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white hover:bg-[var(--accent)] hover:text-[var(--bg-dark)]">✕</button>
            <div className="grid min-h-0 flex-1 place-items-center overflow-hidden rounded-xl bg-[#eee8de] p-2 sm:p-4">
              <img src={selected.image} alt={selected.name} className="max-h-[78vh] max-w-full object-contain" />
            </div>
            <div className="flex items-center justify-between gap-3 px-1 pt-3">
              <span className="font-mono text-[0.70rem] tracking-wide text-[var(--text-light-muted)]">{selected.name} · click outside to close</span>
              <a href={selected.image} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border-light)]/20 px-3 py-2 font-mono text-[0.65rem] text-[var(--text-light)] hover:border-[var(--accent)]">Open image ↗</a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
