import { Link } from 'react-router-dom';
import { techCertificates } from '@/data/techCertificates';

const preview = techCertificates.slice(0, 3);

export function TechCertificatesEditorial() {
  return (
    <section id="certifications" className="relative overflow-hidden border-t border-[rgba(var(--accent-rgb),0.18)] bg-[var(--accent-hover)] text-[var(--text-light)]">
      <div className="relative mx-auto max-w-[1400px] px-[4vw] py-[68px] sm:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(var(--paper-rgb),0.18)] pb-5">
          <div><div className="font-mono text-[0.70rem] font-bold tracking-[0.15em] text-[var(--accent)]">07 / TECH & LEARNING</div><h2 className="mt-2 font-serif text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-none tracking-tight">CERTIFICATIONS <span className="font-normal italic text-[var(--text-light-muted)]">— Technical</span></h2><p className="mt-2 font-mono text-[0.70rem] tracking-wide text-[var(--text-light-muted)]">Courses, certifications & finalist recognition · tap to explore</p></div>
          <span className="rounded-full border border-[var(--border-light)]/15 bg-[var(--bg-light-card)]/10 px-3 py-1.5 font-mono text-[0.62rem] tracking-wide text-[var(--text-light)]/80">{techCertificates.length} CERTIFICATES</span>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((certificate, index) => <a key={certificate.image} href={certificate.image} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[18px] border border-[rgba(var(--accent-rgb),0.2)] bg-[var(--bg-light)] text-left shadow-[0_14px_30px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-1"><div className="relative grid aspect-[1.42] place-items-center overflow-hidden bg-[#eee8de] p-3 sm:p-4"><img src={certificate.image} alt={certificate.name} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]"/><span className="absolute left-3 top-3 rounded-full bg-[var(--bg-dark)] px-2 py-1 font-mono text-[0.58rem] font-bold text-[var(--accent)]">{String(index+1).padStart(2,'0')}</span></div><div className="px-4 pb-3 pt-2"><h3 className="font-mono text-[0.72rem] font-bold text-[var(--text-dark)]">{certificate.name}</h3><p className="mt-1 font-mono text-[0.62rem] text-[var(--text-dark-muted)]">Open certificate ↗</p></div></a>)}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(var(--paper-rgb),0.16)] pt-4"><span className="font-mono text-[0.66rem] tracking-wide text-[var(--text-light-muted)]">Showing {preview.length} of {techCertificates.length} certificates</span><Link to="/archive#certifications" className="rounded-full bg-[var(--bg-light)] px-4 py-2 font-mono text-[0.70rem] font-bold tracking-wide text-[var(--accent-hover)]">VIEW ALL CERTIFICATIONS →</Link></div>
      </div>
    </section>
  );
}
