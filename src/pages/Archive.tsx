import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolio } from '@/data/portfolio';
import { sportsCertificates } from '@/data/sportsCertificates';
import { techCertificates } from '@/data/techCertificates';
import { NavbarEditorial } from '@/components/editorial/NavbarEditorial';

type Filter = 'all' | 'sports' | 'tech' | 'hacks' | 'achievements';

export default function Archive({ theme, onThemeToggle }: { theme: 'dark' | 'light'; onThemeToggle: () => void }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [activeSport, setActiveSport] = useState<number | null>(null);
  const [activeTech, setActiveTech] = useState<number | null>(null);

  const hacks = portfolio.hackathons as any[];
  const achievements = portfolio.achievements as string[];

  useEffect(() => {
    window.scrollTo(0, 0);
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const map: Record<string, Filter> = { sports: 'sports', tech: 'tech', certifications: 'tech', hackathons: 'hacks', hacks: 'hacks', achievements: 'achievements' };
      if (map[hash]) setFilter(map[hash]);
      setTimeout(() => {
        const target = hash === 'sports' ? 'archive-sports' : hash === 'tech' || hash === 'certifications' ? 'archive-tech' : hash === 'hacks' || hash === 'hackathons' ? 'archive-hacks' : hash;
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, []);

  const show = (f: Filter) => filter === 'all' || filter === f;
  const archiveCount = sportsCertificates.length + techCertificates.length + hacks.length + achievements.length;

  return (
    <div className="min-h-screen bg-[var(--bg-light)] text-[var(--text-dark)]">
      <NavbarEditorial theme={theme} onThemeToggle={onThemeToggle} />
      <div className="mx-auto max-w-[1400px] px-[4vw] pt-[96px] pb-6">
        {/* header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[var(--border-dark)] pb-5">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--bg-light-card)] px-3.5 py-1.5 font-mono text-[0.70rem] font-bold tracking-wide text-[var(--text-dark)] hover:border-[var(--accent)]/40 transition-colors">← Back to portfolio</Link>
            <h1 className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-none tracking-tight">ARCHIVE <span className="italic font-normal text-[var(--accent-hover)]">— Vault</span></h1>
            <p className="mt-2 max-w-[58rem] font-mono text-[0.72rem] tracking-wide text-[var(--text-dark-muted)]">Sports ({sportsCertificates.length}) + Tech ({techCertificates.length}) + Hackathons ({hacks.length}) + Achievements ({achievements.length}). Use the filters below to explore.</p>
          </div>
          <div className="flex flex-wrap gap-2 self-end">
            <span className="hidden sm:inline-flex rounded-full bg-[var(--bg-dark)] px-3 py-1.5 font-mono text-[0.66rem] tracking-wide text-[var(--text-light)]">{sportsCertificates.length} SPORTS · {hacks.length} HACKS · {achievements.length} HIGHLIGHTS</span>
          </div>
        </div>

        {/* filter pills */}
        <div className="sticky top-[64px] z-20 -mx-[4vw] mt-6 border-y border-[var(--accent)]/12 bg-[var(--bg-light)]/90 px-[4vw] py-3 backdrop-blur">
          <div className="flex flex-wrap gap-2">
            {([
              ['all', `All — ${archiveCount}`],
              ['sports', `Sports — ${sportsCertificates.length}`],
              ['tech', `Certifications — ${techCertificates.length}`],
              ['hacks', `Hackathons — ${hacks.length}`],
              ['achievements', `Highlights — ${achievements.length}`],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k as Filter)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.70rem] font-bold tracking-wide transition-colors ${filter === k ? 'bg-[var(--bg-dark)] text-[var(--text-light)] border-[var(--border-dark)]' : 'bg-[var(--bg-light-card)] text-[var(--text-dark)] border-[var(--accent)]/15 hover:border-[var(--accent)]/30'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* SPORTS CERTIFICATES */}
        {show('sports') && (
          <section id="archive-sports" className="mt-8 scroll-mt-[120px] mb-10">
            <div className="rounded-[18px] border border-[rgba(var(--accent-rgb),0.2)] bg-[var(--accent-hover)] p-4 text-[var(--text-light)] sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-light)]/15 pb-4">
                <div>
                  <span className="font-mono text-[0.70rem] font-bold tracking-[0.15em] text-[var(--accent)]">🏆 02 / FIELD HONORS — SPORTS</span>
                  <h2 className="mt-1 font-serif text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold leading-none">SPORTS <span className="font-normal italic text-[var(--text-light-muted)]">— Certificates</span></h2>
                  <p className="mt-1 font-mono text-[0.66rem] tracking-wide text-[var(--text-light-muted)]/80">{sportsCertificates.length} framed proofs — courts, track, podiums &amp; captaincy · tap to enlarge</p>
                </div>
                <span className="rounded-full border border-[var(--border-light)]/15 bg-[var(--bg-light-card)]/10 px-3 py-1.5 font-mono text-[0.60rem] tracking-wide text-[var(--text-light)]/80">{sportsCertificates.length} CERTIFICATES · FULL ARCHIVE</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sportsCertificates.map((certificate, index) => (
                  <button key={certificate.image} type="button" onClick={() => setActiveSport(index)} aria-label={`Open ${certificate.name}`} className="group overflow-hidden rounded-[16px] border border-[rgba(var(--accent-rgb),0.18)] bg-[var(--bg-light)] text-left shadow-[0_12px_26px_rgba(0,0,0,0.18)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.26)]">
                    <div className="relative grid aspect-[1.42] place-items-center overflow-hidden bg-[#eee8de] p-3 sm:p-4">
                      <img src={certificate.image} alt={certificate.name} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
                      <span className="absolute left-3 top-3 rounded-full bg-[var(--bg-dark)] px-2 py-1 font-mono text-[0.58rem] font-bold text-[var(--accent)]">{String(index + 1).padStart(2, '0')}</span>
                      <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-[rgba(var(--accent-rgb),0.16)] bg-[var(--bg-light-card)] text-[var(--accent-hover)]">↗</span>
                    </div>
                    <div className="px-4 pb-3 pt-2">
                      <h3 className="font-mono text-[0.72rem] font-bold tracking-wide text-[var(--text-dark)]">Certificate {String(index + 1).padStart(2, '0')}</h3>
                      <p className="mt-1 font-mono text-[0.62rem] tracking-wide text-[var(--text-dark-muted)]">Tap to enlarge · {String(index + 1).padStart(2, '0')}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TECH CERTIFICATES */}
        {show('tech') && (
          <section id="archive-tech" className="mt-8 scroll-mt-[120px] mb-10">
            <div className="rounded-[18px] border border-[rgba(var(--accent-rgb),0.2)] bg-[var(--accent-hover)] p-4 text-[var(--text-light)] sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-light)]/15 pb-4">
                <div>
                  <span className="font-mono text-[0.70rem] font-bold tracking-[0.15em] text-[var(--accent)]">03 / TECH & LEARNING</span>
                  <h2 className="mt-1 font-serif text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold leading-none">TECH <span className="font-normal italic text-[var(--text-light-muted)]">— Certificates</span></h2>
                  <p className="mt-1 font-mono text-[0.66rem] tracking-wide text-[var(--text-light-muted)]/80">{techCertificates.length} credentials · courses, certifications & finalist recognition · tap to enlarge</p>
                </div>
                <span className="rounded-full border border-[var(--border-light)]/15 bg-[var(--bg-light-card)]/10 px-3 py-1.5 font-mono text-[0.60rem] tracking-wide text-[var(--text-light)]/80">{techCertificates.length} CERTIFICATES · FULL ARCHIVE</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {techCertificates.map((certificate, index) => (
                  <button key={certificate.image} type="button" onClick={() => setActiveTech(index)} aria-label={`Open ${certificate.name}`} className="group overflow-hidden rounded-[16px] border border-[rgba(var(--accent-rgb),0.18)] bg-[var(--bg-light)] text-left shadow-[0_12px_26px_rgba(0,0,0,0.18)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.26)]">
                    <div className="relative grid aspect-[1.42] place-items-center overflow-hidden bg-[#eee8de] p-3 sm:p-4">
                      <img src={certificate.image} alt={certificate.name} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
                      <span className="absolute left-3 top-3 rounded-full bg-[var(--bg-dark)] px-2 py-1 font-mono text-[0.58rem] font-bold text-[var(--accent)]">{String(index + 1).padStart(2, '0')}</span>
                      <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-[rgba(var(--accent-rgb),0.16)] bg-[var(--bg-light-card)] text-[var(--accent-hover)]">↗</span>
                    </div>
                    <div className="px-4 pb-3 pt-2"><h3 className="font-mono text-[0.72rem] font-bold tracking-wide text-[var(--text-dark)]">{certificate.name}</h3><p className="mt-1 font-mono text-[0.62rem] tracking-wide text-[var(--text-dark-muted)]">Tap to enlarge · {String(index + 1).padStart(2, '0')}</p></div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ACHIEVEMENTS */}
        {show('achievements') && (
          <section id="archive-achievements" className="mt-10 scroll-mt-[120px]">
            <div className="flex items-end justify-between border-b border-[var(--border-dark)]/10 pb-3">
              <div>
                <span className="font-mono text-[0.72rem] font-bold tracking-[0.14em] text-[var(--accent)]">01 / ACHIEVEMENTS</span>
                <h2 className="font-serif text-[1.6rem] font-extrabold leading-none">ACHIEVEMENTS</h2>
              </div>
              <span className="font-mono text-[0.68rem] text-[var(--text-dark-muted)]">{achievements.length} items</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {achievements.map((a, i) => (
                <div key={a + i} className="rounded-[14px] border border-[var(--accent)]/12 bg-[var(--bg-light-card)] px-4 py-3.5 font-mono text-[0.78rem] leading-relaxed text-[var(--text-dark)] shadow-sm">
                  <span className="mr-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--bg-dark)] px-1.5 font-mono text-[0.62rem] font-bold text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span>
                  {a}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* HACKATHONS */}
        {show('hacks') && (
          <section id="archive-hacks" className="mt-12 scroll-mt-[120px] mb-10">
            <div className="rounded-[18px] border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] p-5 sm:p-6 text-[var(--text-light)]">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-light)]/12 pb-4">
                <div>
                  <span className="font-mono text-[0.72rem] font-bold tracking-[0.14em] text-[var(--accent)]">04 / HACKATHONS</span>
                  <h2 className="font-serif text-[1.7rem] font-extrabold leading-none">HACKATHONS</h2>
                  <p className="mt-1 font-mono text-[0.68rem] text-[var(--text-light-muted)]/70">{hacks.length} national & flagship stages — team lead, ship fast, learn faster.</p>
                </div>
                <span className="rounded-full border border-[var(--border-light)]/12 bg-[var(--bg-light-card)]/5 px-3 py-1.5 font-mono text-[0.66rem] tracking-wide text-[var(--text-light)]/80">{hacks.length} × HACKATHONS · LEADER</span>
              </div>
              <div className="mt-5 grid gap-6 lg:grid-cols-2">
                {hacks.map((h: any, i: number) => (
                  <article key={h.name} className="overflow-hidden rounded-[16px] border border-[var(--border-light)]/10 bg-[var(--bg-dark-card)] flex flex-col md:flex-row">
                    <div className="relative w-full md:w-[42%] shrink-0 bg-[var(--bg-dark)] overflow-hidden">
                      <img src={h.image} alt={h.name} loading="lazy" className="h-[240px] md:h-full w-full object-cover object-top" />
                      {h.badge && <span className="absolute left-3 top-3 rounded-full bg-[var(--accent)] px-2.5 py-1 font-mono text-[0.60rem] font-bold tracking-wide text-[var(--bg-dark)]">◆ {h.badge}</span>}
                      <span className="absolute bottom-3 left-3 rounded-full bg-black/60 backdrop-blur border border-[var(--border-light)]/15 px-2.5 py-1 font-mono text-[0.60rem] font-bold text-[var(--text-light)]/90">0{i + 1} · {h.role.split('—')[0].trim()}</span>
                    </div>
                    <div className="flex-1 p-5 flex flex-col">
                      <span className="font-mono text-[0.64rem] tracking-wide text-[var(--accent)]">0{i + 1} · {h.role}</span>
                      <h3 className="mt-1 font-serif text-[1.15rem] font-extrabold leading-tight">{h.name}</h3>
                      <p className="font-mono text-[0.68rem] text-[var(--text-light)]/60 mt-1">{h.org}</p>
                      <p className="font-mono text-[0.66rem] text-[var(--text-light)]/50 mt-2">{h.venue} · {h.date}</p>
                      {h.project && <p className="font-mono text-[0.70rem] font-bold text-[var(--accent)] mt-2">Project: {h.project}</p>}
                      <p className="mt-3 text-[0.82rem] leading-relaxed text-[var(--text-light)]/70">{h.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-light)]/10 pt-3">
                        {(h.tags ?? []).map((t: string) => <span key={t} className="rounded-full border border-[var(--border-light)]/10 bg-black/20 px-2.5 py-1 font-mono text-[0.62rem] text-[var(--text-light)]/70">{t}</span>)}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="mt-8 flex justify-center">
          <Link to="/" className="rounded-full bg-[var(--bg-dark)] px-6 py-2.5 font-mono text-[0.72rem] font-bold tracking-wide text-[var(--text-light)] hover:bg-[var(--bg-dark-card)] transition-colors">← Back to portfolio</Link>
        </div>
      </div>

      {activeSport !== null && (
        <div role="dialog" aria-modal="true" aria-label={sportsCertificates[activeSport].name} className="fixed inset-0 z-[1000] grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onClick={() => setActiveSport(null)}>
          <div className="relative flex max-h-[94vh] w-full max-w-6xl flex-col rounded-2xl border border-white/10 bg-[var(--bg-dark-card)] p-3 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Close certificate" onClick={() => setActiveSport(null)} className="absolute right-5 top-5 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white hover:bg-[var(--accent)] hover:text-[var(--bg-dark)]">✕</button>
            <div className="grid min-h-0 flex-1 place-items-center overflow-hidden rounded-xl bg-[#eee8de] p-2 sm:p-4">
              <img src={sportsCertificates[activeSport].image} alt={sportsCertificates[activeSport].name} className="max-h-[78vh] max-w-full object-contain" />
            </div>
            <div className="flex items-center justify-between gap-3 px-1 pt-3">
              <span className="font-mono text-[0.70rem] tracking-wide text-[var(--text-light-muted)]">{sportsCertificates[activeSport].name} · click outside to close</span>
              <a href={sportsCertificates[activeSport].image} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border-light)]/20 px-3 py-2 font-mono text-[0.65rem] text-[var(--text-light)] hover:border-[var(--accent)]">Open image ↗</a>
            </div>
          </div>
        </div>
      )}

      {activeTech !== null && (
        <div role="dialog" aria-modal="true" aria-label={techCertificates[activeTech].name} className="fixed inset-0 z-[1000] grid place-items-center bg-black/85 p-4 backdrop-blur-sm" onClick={() => setActiveTech(null)}>
          <div className="relative flex max-h-[94vh] w-full max-w-6xl flex-col rounded-2xl border border-white/10 bg-[var(--bg-dark-card)] p-3 shadow-2xl sm:p-5" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Close certificate" onClick={() => setActiveTech(null)} className="absolute right-5 top-5 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white hover:bg-[var(--accent)] hover:text-[var(--bg-dark)]">✕</button>
            <div className="grid min-h-0 flex-1 place-items-center overflow-hidden rounded-xl bg-[#eee8de] p-2 sm:p-4"><img src={techCertificates[activeTech].image} alt={techCertificates[activeTech].name} className="max-h-[78vh] max-w-full object-contain" /></div>
            <div className="flex items-center justify-between gap-3 px-1 pt-3"><span className="font-mono text-[0.70rem] tracking-wide text-[var(--text-light-muted)]">{techCertificates[activeTech].name} · click outside to close</span><a href={techCertificates[activeTech].image} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border-light)]/20 px-3 py-2 font-mono text-[0.65rem] text-[var(--text-light)] hover:border-[var(--accent)]">Open image ↗</a></div>
          </div>
        </div>
      )}

    </div>
  );
}
