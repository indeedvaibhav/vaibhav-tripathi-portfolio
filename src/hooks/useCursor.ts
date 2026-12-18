import { useEffect } from 'react';

type Point = { x: number; y: number };
type Particle = Point & { vx: number; vy: number; phase: number; radius: number; lastX: number; lastY: number };

function pointOnPerimeter(rect: DOMRect, progress: number): Point {
  const perimeter = Math.max((rect.width + rect.height) * 2, 1);
  let distance = ((progress % 1) + 1) % 1 * perimeter;
  if (distance < rect.width) return { x: rect.left + distance, y: rect.top };
  distance -= rect.width;
  if (distance < rect.height) return { x: rect.right, y: rect.top + distance };
  distance -= rect.height;
  if (distance < rect.width) return { x: rect.right - distance, y: rect.bottom };
  distance -= rect.width;
  return { x: rect.left, y: rect.bottom - Math.min(distance, rect.height) };
}

export function useCursor() {
  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>('[data-glow-cursor]');
    const context = canvas?.getContext('2d');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!canvas || !context || !pointer.matches || reducedMotion.matches) return;

    const target: Point = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const particles: Particle[] = Array.from({ length: 38 }, (_, index) => ({
      x: target.x,
      y: target.y,
      vx: 0,
      vy: 0,
      phase: (index / 38) * Math.PI * 2,
      radius: 18 + (index % 7) * 5,
      lastX: target.x,
      lastY: target.y,
    }));

    let hoverTarget: Element | null = null;
    let active = false;
    let frame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let time = 0;

    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      target.x = event.clientX;
      target.y = event.clientY;
      active = true;
      canvas.dataset.active = 'true';
      const interactive = event.target instanceof Element ? event.target.closest('a, button, [data-hover]') : null;
      hoverTarget = interactive;
      canvas.dataset.hovering = interactive ? 'true' : 'false';
    };

    const onLeave = () => {
      active = false;
      hoverTarget = null;
      canvas.dataset.active = 'false';
      canvas.dataset.hovering = 'false';
    };

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      context.clearRect(0, 0, width, height);
      if (!active) return;

      time += 0.016;
      const bounds = hoverTarget?.getBoundingClientRect();
      const isHovering = Boolean(bounds && bounds.width && bounds.height);
      context.globalCompositeOperation = 'lighter';

      particles.forEach((particle, index) => {
        particle.lastX = particle.x;
        particle.lastY = particle.y;

        let homeX: number;
        let homeY: number;
        if (isHovering && bounds) {
          const perimeterFlow = particle.phase / (Math.PI * 2) + time * 0.07;
          const edgePoint = pointOnPerimeter(bounds, perimeterFlow);
          homeX = edgePoint.x;
          homeY = edgePoint.y;
        } else {
          const orbit = particle.phase + time * 0.8;
          homeX = target.x + Math.cos(orbit) * particle.radius;
          homeY = target.y + Math.sin(orbit * 1.13) * particle.radius * 0.72;
        }

        particle.vx += (homeX - particle.x) * (isHovering ? 0.032 : 0.045);
        particle.vy += (homeY - particle.y) * (isHovering ? 0.032 : 0.045);

        const dx = particle.x - target.x;
        const dy = particle.y - target.y;
        particle.vx += -dy * 0.00065;
        particle.vy += dx * 0.00065;

        for (let otherIndex = 0; otherIndex < particles.length; otherIndex += 1) {
          if (otherIndex === index) continue;
          const other = particles[otherIndex];
          const sx = particle.x - other.x;
          const sy = particle.y - other.y;
          const distanceSquared = sx * sx + sy * sy;
          if (distanceSquared > 0.1 && distanceSquared < 18 * 18) {
            const force = (18 - Math.sqrt(distanceSquared)) * 0.0014;
            particle.vx += (sx / Math.sqrt(distanceSquared)) * force;
            particle.vy += (sy / Math.sqrt(distanceSquared)) * force;
          }
        }

        particle.vx *= 0.87;
        particle.vy *= 0.87;
        particle.x += particle.vx;
        particle.y += particle.vy;

        const alpha = 0.28 + (index % 5) * 0.065;
        context.beginPath();
        context.moveTo(particle.lastX, particle.lastY);
        context.lineTo(particle.x, particle.y);
        context.strokeStyle = isHovering
          ? `rgba(var(--accent-secondary-rgb), ${alpha * 0.55})`
          : `rgba(var(--accent-rgb), ${alpha})`;
        context.lineWidth = index % 6 === 0 ? 2 : 1.35;
        context.lineCap = 'round';
        context.stroke();

        context.beginPath();
        context.arc(particle.x, particle.y, index % 7 === 0 ? 2.2 : 1.35, 0, Math.PI * 2);
        context.fillStyle = isHovering
          ? `rgba(var(--accent-rgb), ${alpha + 0.18})`
          : `rgba(255, 232, 181, ${alpha + 0.12})`;
        context.fill();
      });

      context.globalCompositeOperation = 'source-over';
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('blur', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('blur', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      delete canvas.dataset.active;
      delete canvas.dataset.hovering;
    };
  }, []);
}
