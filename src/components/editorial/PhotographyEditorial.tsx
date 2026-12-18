import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger } from '@/lib/gsap';

// React Bits Masonry — scroll-triggered + aspect-preserved portrait
type PhotoItem = { id: string; img: string; height: number; alt: string; title: string };

const items: PhotoItem[] = [
  { id: 'A', img: '/images/photography/A.jpeg', height: 520, alt: 'Moon night sky', title: 'A' },
  { id: 'B', img: '/images/photography/B.jpg', height: 680, alt: 'Street lamp at dusk', title: 'B' },
  { id: 'C', img: '/images/photography/C.jpeg', height: 520, alt: 'River ghat evening', title: 'C' },
  { id: 'D', img: '/images/photography/D.jpeg', height: 640, alt: 'Park street lamps at night', title: 'D' },
  { id: 'E', img: '/images/photography/E.jpeg', height: 720, alt: 'Basketball hoop under sky', title: 'E' },
  { id: 'F', img: '/images/photography/F.jpg', height: 620, alt: 'Palm street lamp night', title: 'F' },
  { id: 'G', img: '/images/photography/G.jpeg', height: 680, alt: 'Moon through branches', title: 'G' },
  { id: 'H', img: '/images/photography/H.jpeg', height: 580, alt: 'City lights reflections', title: 'H' },
  { id: 'I', img: '/images/photography/I.jpeg', height: 720, alt: 'Evening skyline', title: 'I' },
  { id: 'J', img: '/images/photography/J.jpeg', height: 620, alt: 'Street perspective', title: 'J' },
  { id: 'K', img: '/images/photography/K.jpeg', height: 700, alt: 'Night architecture', title: 'K' },
  { id: 'L', img: '/images/photography/L.jpeg', height: 640, alt: 'Golden hour capture', title: 'L' },
  { id: 'M', img: '/images/photography/M.jpeg', height: 680, alt: 'Urban frame', title: 'M' },
  { id: 'N', img: '/images/photography/N.jpeg', height: 600, alt: 'Light trails', title: 'N' },
  { id: 'O', img: '/images/photography/O.jpeg', height: 700, alt: 'Quiet night', title: 'O' },
];
// Preview: hide L,M,N,O from masonry preview — they live only in /photography full gallery
// EXPLORE occupies exact slot where L was (640h) so layout stays balanced; future items beyond K will also go to gallery only unless added to previewIds
const PREVIEW_IDS = new Set(['A','B','C','D','E','F','G','H','I','J','K']); // 11 preview frames
const previewBase: PhotoItem[] = items.filter(it => PREVIEW_IDS.has(it.id));
const EXPLORE: PhotoItem = { id: 'EXPLORE', img: '', height: 640, alt: 'Explore all photographs', title: 'EXPLORE' };
// Insert EXPLORE where L was — after K (index 10) so masonry keeps same balance
const previewItems: PhotoItem[] = [...previewBase.slice(0, 11), EXPLORE];

const useMedia = (queries: string[], values: number[], defaultValue: number) => {
  const get = () => {
    if (typeof window === 'undefined') return defaultValue;
    return values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue;
  };
  const [value, setValue] = useState(get);
  useEffect(() => {
    const handler = () => setValue(get());
    queries.forEach((q) => matchMedia(q).addEventListener('change', handler));
    return () => queries.forEach((q) => matchMedia(q).removeEventListener('change', handler));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queries]);
  return value;
};

const useMeasure = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
};

export function PhotographyEditorial() {
  const navigate = useNavigate();
  const columns = useMedia(
    ['(min-width:1280px)', '(min-width:900px)', '(min-width:600px)', '(min-width:400px)'],
    [4, 4, 3, 2],
    1
  );
  const [containerRef, { width }] = useMeasure();
  const sectionRef = useRef<HTMLElement>(null);
  const [imagesReady, setImagesReady] = useState(false);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<PhotoItem | null>(null);

  // preload + capture natural aspect so vertical stays vertical
  useEffect(() => {
    let cancelled = false;
    const preloadItems = previewItems.filter(it => it.id !== 'EXPLORE');
    Promise.all(
      preloadItems.map(
        (it) =>
          new Promise<{ id: string; ratio: number }>((resolve) => {
            const img = new Image();
            img.src = it.img;
            const done = () => {
              const r = img.naturalWidth ? img.naturalHeight / img.naturalWidth : it.height / 400;
              resolve({ id: it.id, ratio: r });
            };
            img.onload = done;
            img.onerror = () => resolve({ id: it.id, ratio: it.height / 400 });
          })
      )
    ).then((arr) => {
      if (cancelled) return;
      const map: Record<string, number> = {};
      arr.forEach(({ id, ratio }) => {
        // clamp: never force landscape on a portrait source — keep at least 0.85, cap ultra-tall at 1.6
        map[id] = Math.min(1.65, Math.max(0.85, ratio));
      });
      setRatios(map);
      setImagesReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const grid = useMemo(() => {
    if (!width) return [];
    const colHeights = new Array(columns).fill(0);
    const columnWidth = width / columns;
    return previewItems.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = columnWidth * col;
      // portrait-preserving height: use real image ratio when available, fallback to height prop
      const ratio = ratios[child.id] ?? child.height / 400;
      const h = columnWidth * ratio;
      const y = colHeights[col];
      colHeights[col] += h + 12;
      return { ...child, x, y, w: columnWidth, h };
    });
  }, [columns, width, ratios]);

  const containerHeight = useMemo(() => {
    if (!grid.length) return 480;
    return Math.max(...grid.map((g) => g.y + g.h));
  }, [grid]);

  // Lenis-aware ScrollTrigger refresh when grid settles
  useEffect(() => {
    if (!grid.length || !imagesReady) return;
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [grid, imagesReady]);

  // Place the masonry cards without hiding or animating content on scroll.
  useLayoutEffect(() => {
    if (!sectionRef.current || !grid.length || !imagesReady) return;
    const ctx = gsap.context(() => {
      grid.forEach((item) => {
        gsap.set(`[data-key="${item.id}"]`, { x: item.x, y: item.y, width: item.w, height: item.h });
      });
      ScrollTrigger.refresh();
    }, sectionRef);
    return () => ctx.revert();
    // grid is dependency for positions; ratios/imagesReady gate the reveal
  }, [grid, imagesReady]);

  // keep layout in sync on resize without re-animating invisibly
  useLayoutEffect(() => {
    if (!grid.length) return;
    grid.forEach((item) => {
      gsap.to(`[data-key="${item.id}"]`, {
        x: item.x,
        y: item.y,
        width: item.w,
        height: item.h,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });
  }, [grid]);

  return (
    <section ref={sectionRef} id="photography" className="bg-[var(--bg-light)] border-t border-[rgba(var(--accent-rgb),0.14)]">
      <div className="mx-auto max-w-[1400px] px-[4vw] py-[72px] sm:py-[90px]">
        <div className="text-center mb-8 sm:mb-10">
          <span data-photo-head className="font-mono text-[0.72rem] tracking-[0.14em] text-[var(--accent)] inline-block">
            07 / PHOTOGRAPHY
          </span>
          <h2 data-photo-head className="mt-2 font-serif text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-none tracking-tight text-[var(--text-dark)]">
            THROUGH <span className="text-[var(--accent)]">MY</span> LENS
          </h2>
          <p data-photo-sub className="mt-3 font-mono text-[0.78rem] tracking-wide text-[var(--text-dark-muted)]">
            A masonry of moments — each frame finds its place, just like memory
          </p>
          <div className="mx-auto mt-5 h-[2px] w-10 bg-[var(--accent)]/60" />
        </div>

        <div
          ref={containerRef}
          className="relative w-full rounded-[20px] border border-[rgba(var(--accent-rgb),0.14)] bg-[var(--bg-light-card)]/60 shadow-[0_16px_48px_rgba(var(--shadow-rgb),0.08)] overflow-hidden p-2 sm:p-3"
          style={{ height: containerHeight }}
        >
          {!imagesReady && (
            <div className="absolute inset-0 grid place-items-center font-mono text-xs tracking-wide text-[var(--text-dark-muted)]">
              Loading frames…
            </div>
          )}
          {grid.map((item) => (
            <div
              key={item.id}
              data-key={item.id}
              className="absolute top-0 left-0 p-[6px] will-change-transform"
              style={{ width: item.w, height: item.h }}
            >
              {item.id === 'EXPLORE' ? (
                <button
                  data-masonry-card
                  onClick={() => navigate('/photography')}
                  className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[rgba(var(--accent-rgb),0.22)] bg-[var(--bg-dark)] p-5 text-left shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.12)] hover:border-[var(--accent)]/40 hover:shadow-[0_14px_36px_rgba(var(--shadow-rgb),0.18)] transition-all will-change-transform"
                  aria-label="Explore all photographs"
                >
                  <div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--bg-dark)] font-bold">◈</span>
                    <h4 className="mt-3 font-serif text-[1.15rem] font-extrabold leading-tight text-[var(--text-light)]">Explore all frames</h4>
                    <p className="mt-1 font-mono text-[0.68rem] leading-relaxed text-[var(--text-light-muted)]/70">11 preview + gallery (15 total) · masonry archive</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex -space-x-1.5">
                      <span className="h-7 w-7 rounded-full border-2 border-[var(--border-dark)] bg-[var(--bg-light)] grid place-items-center overflow-hidden"><img src="/images/photography/A.jpeg" alt="" className="h-full w-full object-cover" /></span>
                      <span className="h-7 w-7 rounded-full border-2 border-[var(--border-dark)] bg-[var(--bg-light)] grid place-items-center overflow-hidden"><img src="/images/photography/B.jpg" alt="" className="h-full w-full object-cover" /></span>
                      <span className="h-7 w-7 rounded-full border-2 border-[var(--border-dark)] bg-[var(--bg-light)] grid place-items-center overflow-hidden"><img src="/images/photography/C.jpeg" alt="" className="h-full w-full object-cover" /></span>
                      <span className="h-7 w-7 rounded-full border-2 border-[var(--border-dark)] bg-[var(--accent)] grid place-items-center font-mono text-[0.58rem] font-bold text-[var(--bg-dark)]">+{items.length - 11}</span>
                    </div>
                    <span className="ml-auto font-mono text-[0.70rem] font-bold tracking-wide text-[var(--accent)] group-hover:translate-x-1 transition-transform">Open gallery →</span>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--accent)]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ) : (
                <div
                  data-masonry-card
                  className="group relative h-full w-full overflow-hidden rounded-xl border border-[rgba(var(--accent-rgb),0.12)] bg-[var(--bg-dark)] shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.12)] cursor-pointer will-change-transform transition-[border-color,box-shadow] duration-300 hover:border-[rgba(var(--accent-rgb),0.28)] hover:shadow-[0_14px_36px_rgba(var(--shadow-rgb),0.18)]"
                  onClick={() => setSelected(item as any)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelected(item as any)}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${item.title}: ${item.alt}`}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/45 opacity-80 group-hover:opacity-100 transition-opacity" />
                  <span className="pointer-events-none absolute left-3 top-2 font-serif text-[clamp(18px,3vw,26px)] leading-none text-[var(--text-light)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                    {item.id}
                  </span>
                  <span className="pointer-events-none absolute bottom-2 left-3 right-3 font-mono text-[0.58rem] tracking-wide text-[var(--text-light)]/88 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] line-clamp-1">
                    {item.alt}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-4 text-center font-mono text-[0.68rem] tracking-wide text-[var(--text-dark-muted)]/80">
          11 frames preview + Explore · full gallery has {items.length} frames A–O (L,M,N,O gallery-only)
        </p>

        <div className="relative mt-10 flex flex-col items-center text-center">
          <span className="font-serif text-[4.5rem] leading-none text-[var(--accent)] opacity-25 select-none">“</span>
          <p className="-mt-6 max-w-[640px] font-serif text-[clamp(1.15rem,2.2vw,1.55rem)] italic leading-[1.5] text-[var(--text-dark)]">
            Photography is not just a hobby — it&apos;s how I see the world.
          </p>
          <span className="mt-3 font-mono text-[0.72rem] tracking-[0.14em] text-[var(--text-dark-muted)]">— ADITYA DIXIT</span>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[var(--bg-dark)]/70 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title}: ${selected.alt}`}
        >
          <div
            className="relative max-h-[86vh] w-full max-w-[720px] overflow-hidden rounded-2xl bg-black shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.img} alt={selected.alt} className="block h-auto max-h-[72vh] w-full object-contain" draggable={false} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-5 py-4">
              <span className="font-serif text-2xl text-[var(--text-light)]">{selected.id}</span>
              <span className="ml-3 font-mono text-xs tracking-wide text-[var(--text-light)]/80">{selected.alt}</span>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-light)]/20 bg-black/45 text-[var(--text-light)] backdrop-blur hover:bg-[var(--bg-light-card)] hover:text-black transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
