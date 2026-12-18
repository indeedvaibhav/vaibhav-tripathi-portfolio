import { portfolio } from '@/data/portfolio';
import { useNavigate } from 'react-router-dom';

const CERT_MAIN = 5;

export function CertificationsEditorial() {
  const navigate = useNavigate();
  const certs = portfolio.certifications as any[];

  const certPreview = certs.slice(0, CERT_MAIN);

  return (
    <section id="certifications" className="bg-[var(--bg-light)] text-[var(--text-dark)] border-t border-[var(--accent)]/10">
      <div className="max-w-[1400px] mx-auto px-[4vw] py-[72px] sm:py-[88px]">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[var(--border-dark)] pb-4 mb-8">
          <div>
            <span className="font-mono text-[0.78rem] tracking-[0.12em] text-[var(--accent)] block mb-1.5">06 / VAULT</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-extrabold tracking-[-0.02em] leading-none">CERTIFICATIONS</h2>
            <p className="font-mono text-[0.72rem] tracking-wide text-[var(--text-dark-muted)] mt-2">29 credentials — tap any to preview</p>
          </div>
          <button
            onClick={() => navigate('/archive#certifications')}
            className="font-mono text-[0.72rem] font-bold tracking-wide bg-[var(--bg-dark)] text-[var(--text-light)] px-4 py-2 rounded-full hover:bg-[var(--bg-dark-card)] transition-colors"
          >
            View all 29 →
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr items-stretch">
          {certPreview.map((c: any) => (
            <a key={c.name} href={c.image || '#'} target={c.image ? '_blank' : undefined} rel="noopener" className="cert-card group overflow-hidden rounded-[18px] border border-[var(--accent)]/15 bg-[var(--bg-light-card)] hover:border-[var(--accent)]/30 hover:shadow-[0_12px_28px_rgba(var(--shadow-rgb),0.07)] transition-all flex flex-col h-full min-h-0">
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-light)] border-b border-[var(--accent)]/10">
                {c.image ? (
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500" />
                ) : (
                  <div className="flex h-full items-center justify-center font-serif text-[1.6rem] font-black text-[var(--text-dark)]/10">{c.name.slice(0, 2).toUpperCase()}</div>
                )}
                <span className="absolute left-3 top-3 font-mono text-[0.64rem] font-bold tracking-[0.08em] bg-[var(--bg-dark)] text-[var(--text-light)] px-2.5 py-1 rounded-full">{c.year || '2025'}</span>
                <span className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-light-card)] border border-[var(--accent)]/15 text-[#1d9a5a] text-[0.72rem]">✓</span>
              </div>
              <div className="p-4 flex flex-1 flex-col">
                <h4 className="font-sans text-[0.92rem] font-bold leading-tight text-[var(--text-dark)] line-clamp-2">{c.name}</h4>
                <p className="mt-1 font-mono text-[0.70rem] tracking-wide text-[var(--text-dark-muted)]">{c.issuer}</p>
                <span className="mt-3 inline-flex w-fit font-mono text-[0.66rem] tracking-wide text-[var(--accent)] border border-[var(--accent)]/15 bg-[var(--bg-light)] px-2.5 py-1 rounded-full">View certificate ↗</span>
              </div>
            </a>
          ))}
          <button
            type="button"
            onClick={() => navigate('/archive#certifications')}
            className="cert-card group relative overflow-hidden rounded-[18px] border border-[var(--accent)]/20 bg-[var(--bg-dark)] text-left hover:bg-[var(--bg-dark-card)] transition-colors flex flex-col h-full min-h-0 self-stretch"
          >
            <div className="p-6 pb-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--bg-dark)] font-bold">◈</span>
              <h4 className="mt-3 font-serif text-[1.18rem] font-extrabold leading-tight text-[var(--text-light)]">Explore complete vault</h4>
              <p className="mt-1 font-mono text-[0.72rem] leading-relaxed text-[var(--text-light-muted)]/70">{certs.length} credentials · tap to open</p>
            </div>
            <div className="mt-auto p-6 pt-3">
              <div className="flex -space-x-2">
                {certs.slice(0, 4).map((c: any) => (
                  <span key={c.name} className="h-8 w-8 rounded-full border-2 border-[var(--border-dark)] bg-[var(--bg-light)] grid place-items-center font-mono text-[0.58rem] font-bold text-[var(--text-dark)]">{c.issuer.slice(0, 2).toUpperCase()}</span>
                ))}
                <span className="h-8 w-8 rounded-full border-2 border-[var(--border-dark)] bg-[var(--accent)] grid place-items-center font-mono text-[0.62rem] font-bold text-[var(--bg-dark)]">+{certs.length - 4}</span>
              </div>
              <span className="mt-3 inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-wide text-[var(--accent)]">Open vault <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </div>
          </button>
        </div>

      </div>
    </section>
  );
}
