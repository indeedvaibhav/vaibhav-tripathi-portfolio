import { useNavigate } from 'react-router-dom';
import { portfolio } from '@/data/portfolio';
import { HiOutlineMapPin, HiOutlineCalendarDays } from 'react-icons/hi2';

export function HackathonsEditorial() {
  const navigate = useNavigate();

  return (
    <section id="hackathons" className="bg-[var(--bg-dark-card)] text-[var(--text-light)] border-t border-[rgba(var(--accent-rgb),0.14)]">
      <div className="max-w-[1400px] mx-auto px-[4vw] py-[90px]">
        <div className="flex flex-wrap justify-between items-end gap-4 border-b border-[rgba(var(--accent-rgb),0.14)] pb-5 mb-10 reveal">
          <div>
            <span className="font-mono text-[0.78rem] tracking-[0.12em] text-[var(--accent)] block mb-1.5">07 / HACKATHONS</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-extrabold tracking-[0.02em]">HACKATHONS</h2>
            <p className="text-[0.92rem] text-[var(--text-light-muted)] mt-1">Selected events and builds with teams across national and international challenges.</p>
          </div>
          <button onClick={() => navigate('/archive#hackathons')} className="font-mono text-[0.72rem] font-bold tracking-wide bg-[var(--accent)] text-[var(--bg-dark)] px-4 py-2 rounded-full hover:bg-[var(--accent-hover)] transition-colors">View selected events →</button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 auto-rows-fr">
          {portfolio.hackathons.slice(0,5).map((h, i) => (
            <article
              key={h.name}
              className="hack-card group bg-[var(--bg-dark-card)]/70 backdrop-blur border border-[rgba(var(--accent-rgb),0.14)] rounded-[18px] overflow-hidden flex flex-col md:flex-row hover:border-[var(--accent)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-all duration-300 will-change-transform min-h-[340px]"
            >
              {/* Left — Poster image, exactly as in screenshot: full cover, badge + index */}
              <div className="relative w-full md:w-[42%] shrink-0 bg-[var(--bg-dark)] overflow-hidden flex">
                {h.image && <img
                  src={(h as any).image}
                  alt={`${h.name} poster`}
                  loading="lazy"
                  className="w-full h-[260px] md:h-auto md:min-h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                />}
                <div aria-hidden className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.18),transparent_68%)] font-serif text-[3rem] font-extrabold text-[var(--text-light-muted)]/25">
                  {h.name.split(/\s+/).slice(0, 2).map((part: string) => part[0]).join('').toUpperCase()}
                </div>
                {(h as any).badge && (
                  <span className="absolute top-3 left-3 font-mono text-[0.64rem] font-bold tracking-[0.1em] bg-[var(--accent)] text-[var(--bg-dark)] px-2.5 py-1 rounded-full shadow-lg">◆ {(h as any).badge}</span>
                )}
                <span className="absolute bottom-3 left-3 font-mono text-[0.64rem] font-bold tracking-wide bg-black/60 backdrop-blur text-[var(--text-light)]/90 border border-[var(--border-light)]/15 px-2.5 py-1 rounded-full">
                  0{i+1} · {h.role.split('—')[0].trim()}
                </span>
              </div>

              {/* Right — Details, formatted to match theme */}
              <div className="flex-1 p-6 flex flex-col bg-[var(--bg-dark-card)]">
                <span className="font-mono text-[0.68rem] tracking-[0.10em] text-[var(--accent)]">0{i+1} · {h.role}</span>
                <h3 className="font-serif text-[1.25rem] font-extrabold leading-tight text-[var(--text-light)] mt-1.5">{h.name}</h3>
                <p className="font-mono text-[0.72rem] text-[var(--text-light-muted)] mt-1 leading-snug">{h.org}</p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.67rem] text-[var(--text-light-muted)] bg-[var(--bg-dark)] border border-[rgba(var(--accent-rgb),0.14)] px-2.5 py-1 rounded-full">
                    <HiOutlineMapPin size={12} className="text-[var(--accent)] shrink-0" /> {h.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.67rem] text-[var(--text-light-muted)] bg-[var(--bg-dark)] border border-[rgba(var(--accent-rgb),0.14)] px-2.5 py-1 rounded-full">
                    <HiOutlineCalendarDays size={12} className="text-[var(--accent)] shrink-0" /> {h.date}
                  </span>
                </div>

                <p className="text-[0.84rem] leading-[1.6] text-[var(--text-light-muted)] mt-3.5 line-clamp-3">{(h as any).desc}</p>

                {h.project && <p className="font-mono text-[0.72rem] font-bold text-[var(--accent)] mt-2">Project: {h.project}</p>}

                <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-[rgba(var(--accent-rgb),0.14)]">
                  {((h as any).tags ?? []).map((t: string) => (
                    <span key={t} className="font-mono text-[0.65rem] bg-[var(--bg-dark)] border border-[rgba(var(--accent-rgb),0.14)] text-[var(--text-light-muted)] px-2.5 py-1 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
          <button type="button" onClick={() => navigate('/archive#hackathons')} className="hack-card group relative overflow-hidden rounded-[18px] border border-[rgba(var(--accent-rgb),0.22)] bg-[var(--bg-dark)] text-left hover:bg-[var(--bg-dark-card)]/80 transition-colors flex flex-col p-7 justify-between min-h-[340px]">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--bg-dark)] font-bold">◈</span>
              <h4 className="mt-3 font-serif text-[1.25rem] font-extrabold leading-tight text-[var(--text-light)]">Explore more</h4>
              <p className="mt-1 font-mono text-[0.72rem] leading-relaxed text-[var(--text-light-muted)]/70">iQOO Hackathon, Hack for Green Bharat, AVEVA AI/ML, Technex '26 & all {portfolio.hackathons.length} hackathons — open full archive</p>
            </div>
            <div className="mt-6">
              <div className="flex -space-x-2">
                {portfolio.hackathons.slice(5).map((h:any)=>(<span key={h.name} title={h.name} className="h-9 w-9 rounded-full border-2 border-[var(--border-dark)] overflow-hidden bg-[var(--accent)] text-[var(--bg-dark)] font-mono text-[0.65rem] font-bold grid place-items-center">{h.name.split(/\s+/).slice(0, 2).map((part:string)=>part[0]).join('')}</span>))}
                <span className="h-9 w-9 rounded-full border-2 border-[var(--border-dark)] bg-[var(--accent)] grid place-items-center font-mono text-[0.62rem] font-bold text-[var(--bg-dark)]">+{portfolio.hackathons.length - 5}</span>
              </div>
              <span className="mt-3 inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-wide text-[var(--accent)]">Open archive <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
