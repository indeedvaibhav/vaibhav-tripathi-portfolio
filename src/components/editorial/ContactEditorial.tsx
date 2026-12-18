import { useState } from 'react';
import { useMagnetic } from '@/components/editorial/useMagnetic';
import { portfolio } from '@/data/portfolio';

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setOk(true);
        setTimeout(() => setOk(false), 1400);
      }}
      className="rounded-full border border-[rgba(var(--accent-rgb),0.22)] bg-[rgba(var(--accent-rgb),0.10)] px-2.5 py-1 font-mono text-[0.66rem] tracking-wide text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.18)] transition-colors"
    >
      {ok ? 'Copied ✓' : 'Copy'}
    </button>
  );
}

export function ContactEditorial() {
  const submitRef = useMagnetic<HTMLButtonElement>(10);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const subject = String(fd.get('subject') || 'Portfolio inquiry').trim();
    const message = String(fd.get('message') || '').trim();
    if (!name || !email || !message) {
      setError('Please fill name, email and message.');
      return;
    }
    if (message.length < 10) {
      setError('Message must be at least 10 characters.');
      return;
    }
    setSending(true);
    // Direct browser POST to FormSubmit (activated, proven working with Origin+Referer).
    // Skips unreliable server-side hop; server /api/contact kept for future Resend path.
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${portfolio.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Referer: window.location.origin,
        },
        body: JSON.stringify({
          name,
          email,
          subject: `${subject} — from ${name}`,
          message: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}\n\n— sent via ${window.location.origin}`,
          _subject: `${subject} — from ${name} (portfolio)`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const d: any = await r.json().catch(() => ({}));
      const ok = d?.success === true || d?.success === 'true';
      if (!r.ok || !ok) {
        const m = d?.message || '';
        if (m.includes('Confirmation') || m.includes('activate') || m.toLowerCase().includes('email') || m.includes('web server')) {
          throw new Error(`FormSubmit needs one-time activation — check ${portfolio.email} for the confirmation email, then retry. Or email me directly.`);
        }
        throw new Error(m || `Failed to send — please email ${portfolio.email} directly`);
      }
      setSent(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSent(false), 6000);
    } catch (err: any) {
      setError(err?.message || `Something went wrong. Email me at ${portfolio.email}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--bg-dark)] text-[var(--text-light)]">
      {/* subtle editorial watermark */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[18px] hidden select-none justify-center lg:flex">
        <span className="font-serif text-[11rem] font-black leading-none tracking-[-0.04em] text-[var(--text-dark)] opacity-25">CONTACT</span>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-[4vw] py-[72px] sm:py-[92px]">
        {/* header */}
        <div className="reveal text-center">
          <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.16em] text-[var(--accent)]">
            <span className="h-1 w-1 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(var(--accent-rgb),0.9)]" /> 08 / GET IN TOUCH
          </span>
          <h2 className="mx-auto mt-3 max-w-[14ch] font-serif text-[clamp(2.2rem,6vw,4.4rem)] font-extrabold leading-[0.9] tracking-[-0.02em] text-[var(--text-light)]">
            LET'S CREATE SOMETHING <span className="font-normal italic text-[var(--accent)]">extraordinary.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] font-sans text-[0.92rem] leading-relaxed text-[var(--text-light-muted)]/75">
            Have a useful problem to solve or a team to build with? I’m open to internships, hackathons and open-source collaboration.
          </p>
          <div className="mx-auto mt-6 h-px w-full max-w-[980px] bg-[rgba(var(--accent-rgb),0.14)]" />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.92fr_1.22fr] lg:gap-7 lg:items-start">
          {/* LEFT — profile + quick contact */}
          <div className="reveal flex flex-col gap-4">
            {/* profile */}
            <div className="relative overflow-hidden rounded-[20px] border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark-card)] p-5 sm:p-6">
              <div className="flex gap-4 sm:gap-5">
                <img src={portfolio.profileImage} alt={portfolio.name} className="h-[88px] w-[88px] shrink-0 rounded-2xl bg-[var(--bg-dark)] object-contain border border-[rgba(var(--accent-rgb),0.18)] sm:h-[104px] sm:w-[104px]" />
                <div className="min-w-0">
                  <p className="font-mono text-[0.65rem] tracking-[0.12em] text-[var(--accent)]">COMPUTER SCIENCE & ENGINEERING</p>
                  <h3 className="mt-1 font-serif text-[1.35rem] font-extrabold leading-none text-[var(--text-light)]">{portfolio.name}</h3>
                  <p className="mt-1 font-sans text-[0.82rem] text-[var(--text-light-muted)]/80">B.Tech CSE '28 · PSIT Kanpur · India</p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[rgba(122,255,122,0.18)] bg-[rgba(122,255,122,0.08)] px-2.5 py-1 font-mono text-[0.66rem] text-[#B6F5B6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7CFF7C] shadow-[0_0_8px_rgba(124,255,124,0.9)]" /> OPEN TO COLLABORATION
                  </span>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-[var(--bg-dark)] border border-[rgba(var(--accent-rgb),0.10)] px-3.5 py-3 font-sans text-[0.82rem] leading-relaxed text-[var(--text-light-muted)]/80">
                "Build it. Understand it. Then make it better." · Kanpur (IST)
              </p>
            </div>

            {/* contact rows */}
            <div className="grid gap-3">
              <div className="group flex items-center justify-between gap-3 rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark-card)] px-4 py-3.5 transition-colors hover:border-[rgba(var(--accent-rgb),0.28)]">
                <div className="min-w-0">
                  <p className="font-mono text-[0.66rem] tracking-[0.12em] text-[var(--accent)]">EMAIL</p>
                  <a href={`mailto:${portfolio.email}`} className="block truncate font-sans text-[0.88rem] font-semibold text-[var(--text-light)] hover:text-[var(--accent)]">{portfolio.email}</a>
                  <p className="font-mono text-[0.68rem] text-[var(--text-light-muted)]/60">Preferred contact</p>
                </div>
                <CopyBtn text={portfolio.email} />
              </div>

              <div className="flex gap-3">
                <a href={portfolio.github} target="_blank" rel="noopener" className="flex flex-1 items-center justify-between gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark-card)] px-4 py-3.5 hover:border-[rgba(var(--accent-rgb),0.28)] transition-colors">
                  <span>
                    <span className="font-mono text-[0.66rem] tracking-[0.12em] text-[var(--accent)]">GITHUB</span>
                    <span className="block font-mono text-[0.78rem] text-[var(--text-light)]">indeedvaibhav</span>
                  </span>
                  <span className="text-[var(--accent)]">↗</span>
                </a>
                <a href={portfolio.linkedin} target="_blank" rel="noopener" className="flex flex-1 items-center justify-between gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark-card)] px-4 py-3.5 hover:border-[rgba(var(--accent-rgb),0.28)] transition-colors">
                  <span>
                    <span className="font-mono text-[0.66rem] tracking-[0.12em] text-[var(--accent)]">LINKEDIN</span>
                    <span className="block font-mono text-[0.78rem] text-[var(--text-light)]">vaibhav-tripathi</span>
                  </span>
                  <span className="text-[var(--accent)]">↗</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark-card)] px-4 py-3.5">
                <div>
                  <p className="font-mono text-[0.66rem] tracking-[0.12em] text-[var(--accent)]">LOCATION & TIME</p>
                  <p className="font-sans text-[0.84rem] text-[var(--text-light)]">{portfolio.location} · IST (UTC+5:30)</p>
                </div>
                {portfolio.phone && <span className="hidden sm:inline-flex rounded-full bg-[var(--bg-dark)] border border-[rgba(var(--accent-rgb),0.14)] px-2.5 py-1 font-mono text-[0.66rem] text-[var(--text-light-muted)]/70">{portfolio.phone}</span>}
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a href={portfolio.bookingUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 font-sans text-[0.88rem] font-bold text-[var(--bg-dark)] hover:bg-[var(--accent-hover)] transition-colors">
                Request a meeting <span aria-hidden>→</span>
              </a>
              <a href={`mailto:${portfolio.email}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(var(--accent-rgb),0.22)] bg-transparent px-5 py-3 font-mono text-[0.78rem] font-bold tracking-wide text-[var(--text-light-muted)] hover:bg-[rgba(var(--accent-rgb),0.10)] transition-colors">
                Email directly
              </a>
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="reveal lg:sticky lg:top-[84px]" style={{ transitionDelay: '0.08s' }}>
            <form onSubmit={onSubmit} noValidate className="rounded-[20px] border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark-card)] p-6 sm:p-7 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-[1.45rem] font-bold leading-none text-[var(--text-light)]">Send a message</h3>
                  <p className="mt-1.5 font-sans text-[0.82rem] text-[var(--text-light-muted)]/75">Share a little context and I’ll get back to you.</p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[rgba(var(--accent-rgb),0.14)] bg-[rgba(var(--accent-rgb),0.08)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--accent)]">Open to opportunities</span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[0.68rem] tracking-[0.08em] text-[var(--text-light-muted)]/80">YOUR NAME *</span>
                  <input name="name" required autoComplete="name" placeholder="Your name" className="rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-3.5 py-3 font-sans text-[0.9rem] text-[var(--text-light)] placeholder:text-[var(--text-dark-muted)]/80 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-rgb),0.18)] transition" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[0.68rem] tracking-[0.08em] text-[var(--text-light-muted)]/80">YOUR EMAIL *</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className="rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-3.5 py-3 font-sans text-[0.9rem] text-[var(--text-light)] placeholder:text-[var(--text-dark-muted)]/80 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-rgb),0.18)] transition" />
                </label>
              </div>

              <label className="mt-4 flex flex-col gap-1.5">
                <span className="font-mono text-[0.68rem] tracking-[0.08em] text-[var(--text-light-muted)]/80">SUBJECT</span>
                <input name="subject" placeholder="Project, internship, or just hello" className="rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-3.5 py-3 font-sans text-[0.9rem] text-[var(--text-light)] placeholder:text-[var(--text-dark-muted)]/80 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-rgb),0.18)] transition" />
              </label>

              <label className="mt-4 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.68rem] tracking-[0.08em] text-[var(--text-light-muted)]/80">MESSAGE *</span>
                  <span className="font-mono text-[0.66rem] text-[var(--text-light-muted)]/50">min 10 chars</span>
                </div>
                <textarea name="message" required rows={5} minLength={10} placeholder="Tell me about your project, timeline and what success looks like..." className="min-h-[128px] resize-none rounded-xl border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-3.5 py-3 font-sans text-[0.9rem] leading-relaxed text-[var(--text-light)] placeholder:text-[var(--text-dark-muted)]/80 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[rgba(var(--accent-rgb),0.18)] transition" />
              </label>

              {/* honeypot — hidden from humans */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <p className="mt-3 font-mono text-[0.66rem] leading-relaxed text-[var(--text-light-muted)]/55">By sending, you agree I can reply via email. No spam — just a direct reply from me.</p>

              <button ref={submitRef} type="submit" disabled={sending} className="magnetic mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-sans text-[0.92rem] font-bold tracking-wide text-[var(--bg-dark)] hover:bg-[var(--accent-hover)] active:bg-[var(--accent-secondary)] disabled:opacity-70 disabled:cursor-not-allowed will-change-transform transition-colors">
                {sending ? 'Sending…' : 'Send message →'}
              </button>

              {error && (
                <div className="mt-3 rounded-xl border border-[rgba(255,80,80,0.22)] bg-[rgba(255,80,80,0.10)] px-3.5 py-3 font-sans text-[0.84rem] text-[#FFB4B4]">{error}</div>
              )}
              {sent && (
                <div className="mt-3 rounded-xl border border-[rgba(122,255,122,0.18)] bg-[rgba(122,255,122,0.08)] px-3.5 py-3 font-sans text-[0.84rem] text-[#B6F5B6]">Sent ✓ — thanks for reaching out. You can also email me directly at {portfolio.email}.</div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[rgba(var(--accent-rgb),0.10)] pt-4">
                <span className="font-mono text-[0.66rem] tracking-wide text-[var(--text-light-muted)]/55">Also:</span>
                <a href={portfolio.github} target="_blank" rel="noopener" className="rounded-full border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--text-light-muted)]/80 hover:text-[var(--accent)]">GitHub</a>
                <a href={portfolio.linkedin} target="_blank" rel="noopener" className="rounded-full border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--text-light-muted)]/80 hover:text-[var(--accent)]">LinkedIn</a>
                <a href={portfolio.leetcode} target="_blank" rel="noopener" className="rounded-full border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-dark)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--text-light-muted)]/80 hover:text-[var(--accent)]">LeetCode</a>
                <span className="ml-auto font-mono text-[0.66rem] text-[var(--text-light-muted)]/40">Press Enter to send</span>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(var(--accent-rgb),0.14)] pt-5 font-mono text-[0.70rem] text-[var(--text-light-muted)]/60">
          <span>© {new Date().getFullYear()} {portfolio.name} · Kanpur, India · IST</span>
          <span className="inline-flex items-center gap-2">Built with React · Tailwind · GSAP · Vite <a href="#" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'});}} className="ml-2 rounded-full border border-[rgba(var(--accent-rgb),0.18)] px-2.5 py-1 text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.10)]">Back to top ↑</a></span>
        </div>
      </div>
    </section>
  );
}
