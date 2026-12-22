import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from 'react';

export interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  maxTiltDeg?: number;
  spotlightRadius?: number;
  radius?: '2xl' | '3xl';
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function canUseInteractiveCard(pointerType: string): boolean {
  if (pointerType !== 'mouse' || typeof window === 'undefined') {
    return false;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  return window.matchMedia('(pointer: fine)').matches;
}

export function SpotlightTiltCard({
  children,
  className = '',
  contentClassName = 'justify-between gap-5',
  maxTiltDeg = 5,
  spotlightRadius = 380,
  radius = '3xl',
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const resetCard = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const card = cardRef.current;
    const spotlight = spotlightRef.current;

    if (card) {
      card.style.transition =
        'transform 400ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms cubic-bezier(0.2, 0, 0, 1), box-shadow 250ms cubic-bezier(0.2, 0, 0, 1)';
      card.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }

    if (spotlight) {
      spotlight.style.opacity = '0';
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!canUseInteractiveCard(event.pointerType)) {
      return;
    }

    const card = cardRef.current;
    const spotlight = spotlightRef.current;
    if (!card || !spotlight) return;

    const { clientX, clientY } = event;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const relX = clamp(x / rect.width - 0.5, -0.5, 0.5);
      const relY = clamp(y / rect.height - 0.5, -0.5, 0.5);

      const rotateX = clamp(
        -relY * 2 * maxTiltDeg,
        -maxTiltDeg,
        maxTiltDeg,
      );
      const rotateY = clamp(
        relX * 2 * maxTiltDeg,
        -maxTiltDeg,
        maxTiltDeg,
      );

      card.style.transition =
        'transform 110ms cubic-bezier(0.2, 0, 0, 1), border-color 250ms cubic-bezier(0.2, 0, 0, 1), box-shadow 250ms cubic-bezier(0.2, 0, 0, 1)';
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

      spotlight.style.background = `radial-gradient(${spotlightRadius}px circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(184, 242, 230, 0.1), rgba(56, 189, 248, 0.06) 44%, transparent 72%)`;
      spotlight.style.opacity = '1';
    });
  };

  const radiusClass = radius === '2xl' ? 'rounded-2xl' : 'rounded-3xl';

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
      onPointerCancel={resetCard}
      className={`relative flex h-full flex-col justify-between overflow-hidden border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-6 backdrop-blur-md shadow-[0_12px_30px_-16px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-[250ms] ease-[cubic-bezier(0.2,0,0,1)] hover:border-[#B8F2E6]/45 hover:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.78),0_0_0_1px_rgba(184,242,230,0.1)] will-change-transform motion-reduce:transform-none ${radiusClass} ${className}`.trim()}
    >
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 motion-reduce:hidden"
      />
      <div className={`relative z-10 flex h-full flex-col ${contentClassName}`}>
        {children}
      </div>
    </article>
  );
}
