import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, isReducedMotion } from '@/lib/gsap';
import { portfolio } from '@/data/portfolio';
import { FiArrowUpRight, FiMoon, FiSun } from 'react-icons/fi';
import TechText from './TechText';

export function NavbarEditorial({ theme = 'dark', onThemeToggle }: { theme?: 'dark' | 'light'; onThemeToggle?: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('#hero');
  const headerRef = useRef<HTMLElement>(null);
  const resumeRef = useRef<HTMLAnchorElement>(null);

  const animateResume = (entering: boolean) => {
    const button = resumeRef.current;
    if (!button || isReducedMotion()) return;
    gsap.to(button, { y: entering ? -2 : 0, duration: 0.22, ease: 'power2.out' });
    gsap.to(button.querySelector('[data-resume-arrow]'), { x: entering ? 3 : 0, y: entering ? -3 : 0, duration: 0.22, ease: 'power2.out' });
  };


  useEffect(() => {
    const header = headerRef.current;
    if (!header || isReducedMotion()) return;
    const rootStyles = getComputedStyle(document.documentElement);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'bottom top+=80',
        end: 'bottom top',
        onEnter: () => {
          gsap.to(header, { backgroundColor: rootStyles.getPropertyValue('--nav-bg-scrolled').trim(), boxShadow: rootStyles.getPropertyValue('--nav-shadow').trim(), backdropFilter: 'blur(16px)', duration: 0.4, ease: 'power2.out' });
        },
        onLeaveBack: () => {
          gsap.to(header, { backgroundColor: rootStyles.getPropertyValue('--nav-bg').trim(), boxShadow: '0 0 0 rgba(0,0,0,0)', backdropFilter: 'blur(12px)', duration: 0.4, ease: 'power2.out' });
        },
      });
      ScrollTrigger.create({
        start: 0, end: 400,
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          header.style.borderBottomColor = `rgba(var(--accent-rgb),${0.0 + p * 1})`;
        }
      });
      const ids = ['#hero','#projects','#process','#education','#experience','#sports','#hackathons','#contact'];
      ids.forEach((id) => {
        const el = document.querySelector(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el as Element,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActive(id),
          onEnterBack: () => setActive(id),
        });
      });
    }, header);
    return () => ctx.revert();
  }, [theme]);

  const linkCls = (href: string) => `text-[0.78rem] font-bold tracking-[0.08em] transition-colors ${active===href ? 'text-[var(--accent-hover)]' : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)]'}`;

  return (
    <header ref={headerRef} className="fixed top-0 inset-x-0 z-[900] border-b border-transparent backdrop-blur-[12px]" style={{ background: 'var(--nav-bg)' }}>
      <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <div className="hidden min-w-0 items-center gap-2 text-[0.7rem] font-bold tracking-[0.08em] text-[var(--text-dark-muted)] 2xl:flex">
          <span className="shrink-0 text-[var(--accent)] text-[0.7rem] animate-[blink_1.8s_infinite]">●</span>
          COMPUTER SCIENCE & ENGINEERING
        </div>
        <a href="#hero" aria-label="Vaibhav Tripathi, home" className="h-11 w-[190px] justify-self-center text-[var(--text-dark)] sm:h-[52px] sm:w-[210px] 2xl:w-[220px]">
          <TechText
            text="Vaibhav Tripathi"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight={800}
            fontSize={24}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
            letterSpacing={-0.05}
            accentColor="currentColor"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.4}
            selection
            labels
            color="currentColor"
            align="center"
            draggable
            sweep
          />
        </a>
        <div className="flex min-w-0 items-center justify-end gap-2 sm:gap-3 2xl:gap-5">
          <nav className="hidden 2xl:flex items-center gap-3 xl:gap-5">
            {portfolio.nav.map(l => (
              <a key={l.href} href={l.href} className={linkCls(l.href)}>{l.label.toUpperCase()}</a>
            ))}
          </nav>
          {onThemeToggle && <button
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-[var(--border-light)] px-2 py-2 font-mono text-[0.66rem] font-bold tracking-wide text-[var(--text-dark)] transition-colors hover:border-[var(--accent)] sm:px-3"
          >
            {theme === 'dark' ? <FiSun className="text-[var(--accent)]" /> : <FiMoon className="text-[var(--accent)]" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>}
          <span className="hidden 2xl:inline-flex whitespace-nowrap font-mono text-[0.72rem] bg-[var(--panel-light)] border border-[var(--accent)] px-3.5 py-1.5 rounded-full text-[var(--text-dark)]">OPEN TO COLLAB</span>
          <a ref={resumeRef} href={portfolio.resumePath} target="_blank" rel="noreferrer" onMouseEnter={() => animateResume(true)} onMouseLeave={() => animateResume(false)} className="hidden min-h-10 items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--bg-dark)] px-4 py-2 text-[0.78rem] font-bold tracking-[0.08em] text-[var(--text-light)] transition-colors hover:bg-[var(--accent-hover)] hover:text-[var(--bg-dark)] md:inline-flex">RESUME <FiArrowUpRight data-resume-arrow className="text-base" /></a>
          <button type="button" aria-label="Toggle Navigation" aria-expanded={open} onClick={() => setOpen(v=>!v)} className="flex min-h-11 min-w-11 2xl:hidden flex-col items-center justify-center gap-[5px] rounded-md bg-transparent p-2 border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
            <span className="block w-[22px] h-0.5 bg-[var(--bg-dark)]" />
            <span className="block w-[22px] h-0.5 bg-[var(--bg-dark)]" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex 2xl:hidden flex-col gap-4 bg-[var(--bg-light)] border-t border-[rgba(var(--accent-rgb),0.14)] px-[4vw] py-5 font-serif text-lg">
          {portfolio.nav.map(l => (
            <a key={l.href} href={l.href} onClick={()=>setOpen(false)} className={active===l.href ? 'text-[var(--accent-hover)]' : 'text-[var(--text-dark)]'}>{l.label.toUpperCase()}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
