import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

const CONNECTION_DISTANCE = 135;
const MOUSE_DISTANCE = 165;

function getTargetParticleCount(width: number, height: number): number {
  if (width < 640) {
    return 32;
  }
  if (width < 1024) {
    return 46;
  }
  const scaled = Math.round((width * height) / 21000);
  return Math.max(55, Math.min(70, scaled));
}

function createParticles(
  count: number,
  width: number,
  height: number,
): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.14 + Math.random() * 0.24;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.15 + Math.random() * 1.15,
      alpha: 0.32 + Math.random() * 0.34,
    });
  }
  return particles;
}

export function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId: number | null = null;
    let reducedMotion = reducedMotionQuery.matches;

    const mouse = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const drawFrame = (shouldAnimate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (shouldAnimate) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;

          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;
        }
      }

      // Draw faint cyan connections between nearby particles
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < CONNECTION_DISTANCE * CONNECTION_DISTANCE) {
            const dist = Math.sqrt(distSq);
            const strength = 1 - dist / CONNECTION_DISTANCE;
            ctx.strokeStyle = `rgba(56, 189, 248, ${(strength * 0.17).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw mouse-to-particle cyan links when pointer approaches particles
      if (mouse.active && finePointerQuery.matches && !reducedMotion) {
        ctx.lineWidth = 0.95;
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < MOUSE_DISTANCE * MOUSE_DISTANCE) {
            const dist = Math.sqrt(distSq);
            const strength = 1 - dist / MOUSE_DISTANCE;
            ctx.strokeStyle = `rgba(0, 210, 255, ${(strength * 0.34).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // Draw gray-white constellation dots
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.fillStyle = `rgba(226, 232, 240, ${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetParticleCount(width, height);
      if (particles.length === 0) {
        particles = createParticles(targetCount, width, height);
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      } else {
        while (particles.length < targetCount) {
          particles.push(...createParticles(1, width, height));
        }
        for (const p of particles) {
          p.x = Math.min(p.x, width);
          p.y = Math.min(p.y, height);
        }
      }

      if (reducedMotion) {
        drawFrame(false);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    const handleMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
      stopLoop();
      if (reducedMotion) {
        mouse.active = false;
        drawFrame(false);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    syncSize();
    if (reducedMotion) {
      drawFrame(false);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', syncSize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener(
        'mouseleave',
        handlePointerLeave,
      );
      window.removeEventListener('blur', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
