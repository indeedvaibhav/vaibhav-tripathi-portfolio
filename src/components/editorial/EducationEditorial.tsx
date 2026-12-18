import { useRef, useState } from 'react';
import { portfolio } from '@/data/portfolio';

function CountTo({ to, suffix = '' }: { to: number; suffix?: string }) {
  return (
    <span className="tabular-nums">
      {to.toFixed(1)}
      {suffix}
    </span>
  );
}

export function EducationEditorial() {
  const ref = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const e: any = portfolio.education;

  // school leadership mini carousel
  const [lead, setLead] = useState(0);
  const leaders = [
    { k: '01', role: 'House Captain', period: 'Three consecutive terms', body: 'Led school house events and teams across three consecutive terms.', accent: 'bg-[var(--accent-hover)]' },
    { k: '02', role: 'School Captain', period: 'Class XII · 2023–2024', body: 'Represented St. Thomas School as School Captain during Class XII.', accent: 'bg-[var(--accent)]' },
  ];

  // college reel drag
  const drag = useRef({ down: false, start: 0, left: 0, moved: 0 });
  const onDown = (ev: React.PointerEvent) => {
    const el = reelRef.current;
    if (!el) return;
    drag.current.down = true;
    drag.current.moved = 0;
    drag.current.start = ev.clientX;
    drag.current.left = el.scrollLeft;
    (ev.target as HTMLElement).setPointerCapture?.(ev.pointerId);
  };
  const onMove = (ev: React.PointerEvent) => {
    const el = reelRef.current;
    if (!el || !drag.current.down) return;
    const dx = ev.clientX - drag.current.start;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    el.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => { drag.current.down = false; };

  return (
    <section ref={ref} id="education" className="relative overflow-hidden bg-[var(--bg-dark)] text-[var(--text-light)] border-t border-[rgba(var(--accent-rgb),0.14)]">
      {/* ambient — navy depth */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.045]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      <div className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(var(--accent-rgb),0.07),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(var(--accent-secondary-rgb),0.09),transparent_70%)]" />

      <div className="relative mx-auto max-w-[1400px] px-[4vw] py-[56px] sm:py-[72px]">
        {/* header — navy editorial */}
        <div data-edu-hero className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(var(--accent-rgb),0.14)] pb-6 mb-8">
          <div>
            <span className="font-mono text-[0.70rem] font-bold tracking-[0.18em] text-[var(--accent)]">04 / EDUCATION</span>
            <h2 className="mt-1 font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-none tracking-tight text-[var(--text-light)]">Education</h2>
            <p className="mt-2 hidden max-w-[46rem] font-sans text-[0.90rem] leading-relaxed text-[var(--text-light-muted)]/70 sm:block">A record of school and university milestones. Scroll the timeline to follow the path.</p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[rgba(var(--accent-rgb),0.18)] bg-[var(--bg-light-card)]/5 px-3.5 py-1.5 font-mono text-[0.70rem] tracking-wide text-[var(--text-light-muted)]">KANPUR · 2021 — 2028 <span className="h-1 w-1 rounded-full bg-[var(--accent)] shadow-[0_0_6px_rgba(var(--accent-rgb),0.9)]" /></span>
        </div>
        <p className="mb-6 text-center font-sans text-sm leading-relaxed text-[var(--text-light-muted)]/60 sm:hidden">School and university milestones, from Kanpur.</p>

        {/* MARQUEE — navy theme */}
        <div className="relative mb-8 overflow-hidden rounded-full border border-[rgba(var(--accent-rgb),0.16)] bg-[var(--bg-light-card)]/[0.06] backdrop-blur-sm">
          <div className="flex animate-[marquee_18s_linear_infinite] whitespace-nowrap py-2.5 will-change-transform">
            <span className="mx-6 font-mono text-[0.70rem] tracking-[0.14em] text-[var(--text-light-muted)]">ST. THOMAS · 2021 — 2024 · 91.2% · 83.4% · HOUSE CAPTAIN · SCHOOL CAPTAIN ·</span>
            <span className="mx-6 font-mono text-[0.70rem] tracking-[0.14em] text-[var(--accent)]">PSIT KANPUR · 2024 — 2028 · B.TECH CSE · CGPA {e.college.cgpa} · THIRD YEAR ·</span>
            <span className="mx-6 font-mono text-[0.70rem] tracking-[0.14em] text-[var(--text-light-muted)]/80">JAVA · BACKEND SYSTEMS · APPLIED AI / ML ·</span>
            <span className="mx-6 font-mono text-[0.70rem] tracking-[0.14em] text-[var(--text-light-muted)]">ST. THOMAS · 2021 — 2024 · 91.2% · 83.4% · HOUSE CAPTAIN · SCHOOL CAPTAIN ·</span>
            <span className="mx-6 font-mono text-[0.70rem] tracking-[0.14em] text-[var(--accent)]">PSIT KANPUR · 2024 — 2028 · B.TECH CSE · CGPA {e.college.cgpa} · THIRD YEAR ·</span>
          </div>
          <style>{`@keyframes marquee { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`}</style>
        </div>

        <div className="flex flex-col gap-8">
          {/* SCHOOL — instrument panel */}
          <div data-edu-card className="relative overflow-hidden rounded-[24px] border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-light-card)] shadow-[0_16px_40px_rgba(0,0,0,0.22),0_0_0_1px_rgba(var(--accent-rgb),0.06)]">
            {/* faded school dates */}
            <span data-parallax className="pointer-events-none absolute -top-6 right-6 hidden select-none font-serif text-[7.5rem] font-extrabold leading-none tracking-tight text-[var(--text-dark)]/[0.04] lg:block">2021—24</span>
            {/* gold top rule animated via scrollTrigger width in CSS */}
            <div className="h-[3px] w-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-hover)] to-transparent opacity-90" />
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-0">
              {/* left — stats */}
              <div className="p-6 sm:p-7 lg:p-8">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-hover)] shadow-[0_0_8px_rgba(var(--accent-secondary-rgb),0.35)]" />
                  <span className="font-mono text-[0.66rem] tracking-[0.16em] text-[var(--accent-hover)]">SCHOOL</span>
                  <span className="ml-auto hidden sm:inline-flex rounded-full bg-[var(--bg-dark)] px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-[var(--text-light)]">2021 — 2024 · KANPUR</span>
                </div>
                <h3 className="mt-3 font-serif text-[1.85rem] sm:text-[2.05rem] font-extrabold leading-none tracking-tight text-[var(--text-dark)]">St. Thomas School, Kanpur</h3>
                <p className="mt-1 font-mono text-[0.72rem] tracking-wide text-[#6B6B6B]">ICSE / ISC · PCM · Kanpur, Uttar Pradesh</p>

                {/* two dials */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="group relative overflow-hidden rounded-2xl border border-[rgba(var(--shadow-rgb),0.08)] bg-[var(--bg-light)] p-5 hover:border-[rgba(var(--accent-rgb),0.18)] transition-colors">
                    <span className="font-mono text-[0.60rem] tracking-[0.14em] text-[var(--accent-hover)]">ICSE · CLASS 10</span>
                    <span className="mt-2 flex items-baseline gap-0.5 font-serif text-[2.35rem] font-extrabold leading-none tracking-tight text-[var(--text-dark)]"><CountTo to={91.2} /><span className="text-[1.05rem] font-bold text-[var(--accent-hover)]">%</span></span>
                    <span className="mt-1 block font-mono text-[0.66rem] tracking-wide text-[#6B6B6B]">2021 — 22 · Sciences & Maths</span>
                    <div className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-[radial-gradient(circle_at_center,rgba(var(--accent-secondary-rgb),0.08),transparent_70%)]" />
                  </div>
                  <div className="group relative overflow-hidden rounded-2xl border border-[rgba(var(--shadow-rgb),0.08)] bg-[var(--bg-light)] p-5 hover:border-[rgba(var(--accent-rgb),0.18)] transition-colors">
                    <span className="font-mono text-[0.60rem] tracking-[0.14em] text-[var(--accent-hover)]">ISC · CLASS 12 PCM</span>
                    <span className="mt-2 flex items-baseline gap-0.5 font-serif text-[2.35rem] font-extrabold leading-none tracking-tight text-[var(--text-dark)]"><CountTo to={83.4} /><span className="text-[1.05rem] font-bold text-[var(--accent-hover)]">%</span></span>
                    <span className="mt-1 block font-mono text-[0.66rem] tracking-wide text-[#6B6B6B]">2023 — 24 · Graduated PCM</span>
                    <div className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-[radial-gradient(circle_at_center,rgba(var(--accent-rgb),0.10),transparent_70%)]" />
                  </div>
                </div>

                <p className="mt-4 max-w-[48ch] text-[0.86rem] leading-relaxed text-[#4A4A4A]">ISC and ICSE studies in Kanpur, with a focus on science and mathematics and leadership as House Captain and School Captain.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[rgba(var(--shadow-rgb),0.08)] bg-[var(--bg-light-card)] px-3 py-1.5 font-mono text-[0.66rem] text-[var(--text-dark)]">13-year foundation</span>
                  <span className="rounded-full bg-[var(--bg-light)] border border-[rgba(var(--shadow-rgb),0.06)] px-3 py-1.5 font-mono text-[0.66rem] text-[#5A5A5A]">PCM · Sciences</span>
                </div>
              </div>

              {/* right — leadership carousel + vault */}
              <div className="relative flex flex-col border-t lg:border-t-0 lg:border-l border-[rgba(var(--shadow-rgb),0.08)] bg-[var(--bg-dark)] text-[var(--text-light)] p-6 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.64rem] tracking-[0.14em] text-[var(--accent)]">LEADERSHIP · ELECTED</span>
                  <span className="font-mono text-[0.64rem] tracking-wide text-[var(--text-light)]/50">{String(lead + 1).padStart(2, '0')} / {String(leaders.length).padStart(2, '0')}</span>
                </div>

                {/* carousel viewport */}
                <div className="relative mt-4 overflow-hidden rounded-2xl border border-[var(--border-light)]/10 bg-[var(--bg-light-card)]/[0.04]">
                  <div className="relative flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `translateX(-${lead * 100}%)` }}>
                    {leaders.map((l) => (
                      <div key={l.k} className="w-full shrink-0 p-5 sm:p-6">
                        <div className="flex items-start gap-4">
                          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${l.accent} font-mono text-[0.72rem] font-bold text-[var(--text-light)] shadow-[0_6px_16px_rgba(0,0,0,0.25)]`}>{l.k}</span>
                          <div className="min-w-0">
                            <h4 className="font-serif text-[1.15rem] font-extrabold leading-tight">{l.role}</h4>
                            <p className="font-mono text-[0.70rem] tracking-wide text-[var(--accent)]">{l.period}</p>
                            <p className="mt-2 max-w-[32ch] text-[0.84rem] leading-relaxed text-[var(--text-light)]/75">{l.body}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* progress */}
                  <div className="h-px w-full bg-[var(--bg-light-card)]/10">
                    <div className="h-px bg-[var(--accent)] transition-all duration-500" style={{ width: `${((lead + 1) / leaders.length) * 100}%` }} />
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  {leaders.map((_, i) => (
                    <button key={i} onClick={() => setLead(i)} aria-label={`Go to ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === lead ? 'w-6 bg-[var(--accent)]' : 'w-1.5 bg-[var(--bg-light-card)]/25 hover:bg-[var(--bg-light-card)]/40'} `} />
                  ))}
                  <span className="ml-auto flex gap-1">
                    <button onClick={() => setLead((p) => (p - 1 + leaders.length) % leaders.length)} className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-light)]/15 bg-[var(--bg-light-card)]/5 text-[var(--text-light)] hover:bg-[var(--bg-light-card)]/10">‹</button>
                    <button onClick={() => setLead((p) => (p + 1) % leaders.length)} className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-light)]/15 bg-[var(--bg-light-card)]/5 text-[var(--text-light)] hover:bg-[var(--bg-light-card)]/10">›</button>
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* COLLEGE — tape deck */}
          <div data-edu-card className="relative overflow-hidden rounded-[24px] border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-light-card)] shadow-[0_16px_40px_rgba(0,0,0,0.22),0_0_0_1px_rgba(var(--accent-rgb),0.06)]">
            <div className="h-[3px] w-full bg-gradient-to-r from-[var(--bg-dark)] via-[var(--accent)] to-transparent opacity-90" />
            <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-0">
              {/* left — CGPA */}
              <div className="p-6 sm:p-7 lg:p-8 lg:border-r border-b lg:border-b-0 border-[rgba(var(--shadow-rgb),0.08)] bg-[var(--bg-light)]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--bg-dark)]" />
                  <span className="font-mono text-[0.66rem] tracking-[0.16em] text-[var(--text-dark)]">COLLEGE</span>
                  <span className="ml-auto hidden sm:inline-flex rounded-full border border-[rgba(var(--shadow-rgb),0.10)] bg-[var(--bg-light-card)] px-2.5 py-1 font-mono text-[0.62rem] text-[var(--text-dark)]">{e.college.period}</span>
                </div>
                <h3 className="mt-3 font-serif text-[1.65rem] sm:text-[1.85rem] font-extrabold leading-none tracking-tight text-[var(--text-dark)]">Pranveer Singh Institute of Technology</h3>
                <p className="mt-1 font-mono text-[0.72rem] tracking-wide text-[#6B6B6B]">{e.college.degree} · {e.college.location}</p>

                <div className="mt-6 grid grid-cols-[124px_1fr] gap-3">
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--bg-dark)] px-4 py-5 text-[var(--text-light)] shadow-[0_8px_20px_rgba(var(--shadow-rgb),0.18)]">
                    <span className="font-mono text-[0.60rem] tracking-[0.14em] text-[var(--accent)]">CGPA</span>
                    <span className="font-serif text-[2.2rem] font-extrabold leading-none mt-1 flex items-baseline gap-1"><CountTo to={Number(e.college.cgpa) || 7.27} /><span className="text-[1rem] text-[var(--text-light)]/60" /></span>
                  </div>
                  <div className="rounded-2xl border border-[rgba(var(--shadow-rgb),0.08)] bg-[var(--bg-light-card)] p-4 flex flex-col justify-center">
                    <span className="inline-flex w-fit rounded-full bg-[var(--bg-light)] border border-[rgba(var(--shadow-rgb),0.08)] px-2.5 py-1 font-mono text-[0.66rem] text-[#5A5A5A]">Third-year CSE student</span>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-[#4A4A4A]">Building foundations in backend engineering, databases, full-stack development and applied AI/ML.</p>
                    <span className="mt-1 font-mono text-[0.62rem] tracking-wide text-[var(--accent-hover)]">{e.college.short} · Kanpur · Currently active</span>
                  </div>
                </div>
              </div>

              {/* right — horizontal tape */}
              <div className="relative p-6 sm:p-7 lg:p-8 overflow-hidden">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[0.66rem] tracking-[0.14em] text-[var(--accent-hover)]">FOUR-YEAR TAPE</span>
                </div>

                <div
                  ref={reelRef}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerLeave={onUp}
                  className="relative z-10 mt-4 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing select-none"
                >
                  {e.college.milestones.map((m: any, i: number) => (
                    <div
                      key={m.title + i}
                      className={`snap-center shrink-0 w-[260px] sm:w-[280px] rounded-2xl border p-4 flex flex-col gap-2 transition-colors ${m.current ? 'bg-[var(--bg-dark)] text-[var(--text-light)] border-[var(--border-dark)] shadow-[0_10px_24px_rgba(var(--shadow-rgb),0.18)]' : m.upcoming ? 'bg-[var(--bg-light-card)] border-dashed border-[rgba(var(--shadow-rgb),0.16)]' : 'bg-[var(--bg-light)] border-[rgba(var(--shadow-rgb),0.08)]'}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${m.current ? 'bg-[var(--accent)] shadow-[0_0_8px_rgba(var(--accent-rgb),0.9)]' : m.upcoming ? 'border border-dashed border-[rgba(var(--shadow-rgb),0.2)] bg-transparent h-[9px] w-[9px]' : 'bg-[var(--bg-dark)]/20'}`} />
                        <span className={`font-mono text-[0.64rem] tracking-wide ${m.current ? 'text-[var(--accent)]' : 'text-[var(--accent-hover)]'}`}>{m.period}</span>
                        {m.current && <span className="ml-auto rounded-full bg-[var(--accent)] px-2 py-0.5 font-mono text-[0.60rem] font-bold tracking-wide text-[var(--bg-dark)]">NOW</span>}
                        {m.upcoming && <span className="ml-auto rounded-full border border-[rgba(var(--shadow-rgb),0.12)] bg-[var(--bg-light-card)] px-2 py-0.5 font-mono text-[0.60rem] text-[#6B6B6B]">NEXT</span>}
                      </div>
                      <h4 className={`font-serif text-[0.98rem] font-extrabold leading-tight ${m.current ? 'text-[var(--text-light)]' : 'text-[var(--text-dark)]'}`}>{m.title}</h4>
                      {(m.grade || m.badge) && (
                        <div className="flex flex-wrap gap-1.5">
                          {m.grade && <span className={`rounded-full px-2.5 py-1 font-mono text-[0.66rem] font-bold ${m.current ? 'bg-[var(--bg-light-card)] text-[var(--text-dark)]' : 'bg-[var(--bg-dark)] text-[var(--text-light)]'}`}>{m.grade}</span>}
                          {m.badge && <span className="rounded-full border border-[rgba(var(--shadow-rgb),0.10)] bg-[var(--bg-light-card)] px-2.5 py-1 font-mono text-[0.66rem] text-[var(--text-dark)]">{m.badge}</span>}
                        </div>
                      )}
                      <p className={`text-[0.80rem] leading-relaxed line-clamp-3 ${m.current ? 'text-[var(--text-light)]/75' : 'text-[#4A4A4A]'}`}>{m.description}</p>
                      <span className={`mt-auto font-mono text-[0.62rem] tracking-wide ${m.current ? 'text-[var(--text-light)]/40' : 'text-[#8A8A8A]'}`}>0{(i + 1)} / 0{e.college.milestones.length}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-1 font-mono text-[0.64rem] tracking-wide text-[#8A8A8A] lg:hidden">Swipe the tape →</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
