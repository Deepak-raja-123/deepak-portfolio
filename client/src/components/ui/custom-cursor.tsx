import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type HoverMode = 'default' | 'interactive' | 'project';

interface ClickPulse {
  id: number;
  x: number;
  y: number;
}

const PROJECT_CARD_SELECTOR = '#projects article';
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, #skills article, article.charcoal-card-hover';

const ARROW_PATH = 'M4 3 L23 11.5 L14.5 14.5 L11.5 23 Z';
const TIP_OFFSET_X = 4;
const TIP_OFFSET_Y = 3;

function isArrowCursorSupported(): boolean {
  if (typeof window === 'undefined') return false;

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  return finePointer && canHover && !reducedMotion;
}

function resolveHoverMode(target: EventTarget | Element | null): HoverMode {
  if (!(target instanceof Element)) return 'default';
  if (target.closest('a, button, [role="button"], input, textarea, select')) {
    return 'interactive';
  }
  if (target.closest(PROJECT_CARD_SELECTOR)) {
    return 'project';
  }
  if (target.closest(INTERACTIVE_SELECTOR)) {
    return 'interactive';
  }
  return 'default';
}

export function CustomCursor() {
  const gradientId = useId();
  const brightGradientId = `${gradientId}-bright`;

  const [enabled, setEnabled] = useState(false);
  const [hoverMode, setHoverMode] = useState<HoverMode>('default');
  const [isPressed, setIsPressed] = useState(false);
  const [clickPulses, setClickPulses] = useState<ClickPulse[]>([]);

  const primaryRef = useRef<HTMLDivElement>(null);
  const trailOneRef = useRef<HTMLDivElement>(null);
  const trailTwoRef = useRef<HTMLDivElement>(null);
  const nextPulseIdRef = useRef(0);

  useEffect(() => {
    const fineMq = window.matchMedia('(pointer: fine)');
    const hoverMq = window.matchMedia('(hover: hover)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncAvailability = () => {
      const supported = isArrowCursorSupported();
      setEnabled(supported);
      if (!supported) {
        document.documentElement.classList.remove('custom-cursor-active');
      }
    };

    syncAvailability();
    fineMq.addEventListener('change', syncAvailability);
    hoverMq.addEventListener('change', syncAvailability);
    motionMq.addEventListener('change', syncAvailability);

    return () => {
      fineMq.removeEventListener('change', syncAvailability);
      hoverMq.removeEventListener('change', syncAvailability);
      motionMq.removeEventListener('change', syncAvailability);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const primary = primaryRef.current;
    const trailOne = trailOneRef.current;
    const trailTwo = trailTwoRef.current;
    if (!primary || !trailOne || !trailTwo) return;

    let visible = false;
    let currentHoverMode: HoverMode = 'default';
    let targetX = -100;
    let targetY = -100;
    let mainX = -100;
    let mainY = -100;
    let trail1X = -100;
    let trail1Y = -100;
    let trail2X = -100;
    let trail2Y = -100;
    let rafId: number | null = null;
    let scrollRafId: number | null = null;
    let releaseTimerId: number | null = null;

    const syncNativeCursorClass = (active: boolean) => {
      document.documentElement.classList.toggle('custom-cursor-active', active);
    };

    const setHoverModeIfChanged = (nextMode: HoverMode) => {
      if (currentHoverMode !== nextMode) {
        currentHoverMode = nextMode;
        setHoverMode(nextMode);
      }
    };

    const renderArrows = (moving: boolean) => {
      const baseOpacity = visible ? '1' : '0';

      primary.style.opacity = baseOpacity;
      primary.style.transform = `translate3d(${(mainX - TIP_OFFSET_X).toFixed(1)}px, ${(mainY - TIP_OFFSET_Y).toFixed(1)}px, 0)`;

      const trail1Opacity = visible && moving ? '0.38' : '0';
      const trail2Opacity = visible && moving ? '0.18' : '0';

      trailOne.style.opacity = trail1Opacity;
      trailOne.style.transform = `translate3d(${(trail1X - TIP_OFFSET_X).toFixed(1)}px, ${(trail1Y - TIP_OFFSET_Y).toFixed(1)}px, 0)`;

      trailTwo.style.opacity = trail2Opacity;
      trailTwo.style.transform = `translate3d(${(trail2X - TIP_OFFSET_X).toFixed(1)}px, ${(trail2Y - TIP_OFFSET_Y).toFixed(1)}px, 0)`;
    };

    const tick = () => {
      mainX += (targetX - mainX) * 0.62;
      mainY += (targetY - mainY) * 0.62;

      trail1X += (mainX - trail1X) * 0.3;
      trail1Y += (mainY - trail1Y) * 0.3;

      trail2X += (trail1X - trail2X) * 0.22;
      trail2Y += (trail1Y - trail2Y) * 0.22;

      const settled =
        Math.abs(targetX - mainX) < 0.25 &&
        Math.abs(targetY - mainY) < 0.25 &&
        Math.abs(mainX - trail2X) < 0.45 &&
        Math.abs(mainY - trail2Y) < 0.45;

      if (settled) {
        mainX = targetX;
        mainY = targetY;
        trail1X = targetX;
        trail1Y = targetY;
        trail2X = targetX;
        trail2Y = targetY;
      }

      renderArrows(!settled);

      if (!settled && visible) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (
        event.pointerType !== 'mouse' ||
        event.target instanceof HTMLIFrameElement
      ) {
        if (visible) {
          visible = false;
          syncNativeCursorClass(false);
          setHoverModeIfChanged('default');
          renderArrows(false);
        }
        return;
      }

      const wasHidden = !visible;
      targetX = event.clientX;
      targetY = event.clientY;

      if (wasHidden) {
        mainX = targetX;
        mainY = targetY;
        trail1X = targetX;
        trail1Y = targetY;
        trail2X = targetX;
        trail2Y = targetY;
      }

      visible = true;
      syncNativeCursorClass(true);
      setHoverModeIfChanged(resolveHoverMode(event.target));
      renderArrows(!wasHidden);
      scheduleTick();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;

      targetX = event.clientX;
      targetY = event.clientY;
      mainX = targetX;
      mainY = targetY;

      setIsPressed(true);
      if (releaseTimerId !== null) {
        window.clearTimeout(releaseTimerId);
      }
      releaseTimerId = window.setTimeout(() => {
        setIsPressed(false);
      }, 150);

      const pulseId = ++nextPulseIdRef.current;
      setClickPulses((prev) => [
        ...prev.slice(-3),
        { id: pulseId, x: event.clientX, y: event.clientY },
      ]);

      renderArrows(false);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      setIsPressed(false);
    };

    const handleScroll = () => {
      if (!visible || scrollRafId !== null) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        if (!visible) return;
        const elementUnderPointer = document.elementFromPoint(targetX, targetY);
        setHoverModeIfChanged(resolveHoverMode(elementUnderPointer));
      });
    };

    const hideCursor = () => {
      if (!visible) return;
      visible = false;
      syncNativeCursorClass(false);
      setHoverModeIfChanged('default');
      setIsPressed(false);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      renderArrows(false);
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    window.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    });
    window.addEventListener('pointerup', handlePointerUp, {
      passive: true,
    });
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });
    document.documentElement.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
      syncNativeCursorClass(false);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      if (releaseTimerId !== null) window.clearTimeout(releaseTimerId);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  const isHovering = hoverMode !== 'default';
  const showViewLabel = hoverMode === 'project';

  const arrowScale = isPressed ? 0.84 : isHovering ? 1.16 : 1;
  const arrowNudge = isPressed ? 0 : isHovering ? -1.5 : 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden motion-reduce:hidden"
    >
      {/* Shared SVG gradient definitions */}
      <svg className="absolute h-0 w-0" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8F2E6" />
            <stop offset="55%" stopColor="#A7F3D0" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient
            id={brightGradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#B8F2E6" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#00D2FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Expanding arrow-outline click ripples */}
      {clickPulses.map((pulse) => (
        <motion.div
          key={pulse.id}
          initial={{ scale: 0.9, opacity: 0.85 }}
          animate={{ scale: 2.05, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            setClickPulses((prev) =>
              prev.filter((item) => item.id !== pulse.id),
            );
          }}
          style={{
            left: pulse.x - TIP_OFFSET_X,
            top: pulse.y - TIP_OFFSET_Y,
            transformOrigin: `${TIP_OFFSET_X}px ${TIP_OFFSET_Y}px`,
          }}
          className="absolute h-7 w-7 will-change-transform"
        >
          <svg viewBox="0 0 28 28" className="h-7 w-7 overflow-visible">
            <path
              d={ARROW_PATH}
              fill="none"
              stroke={`url(#${brightGradientId})`}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}

      {/* Fading arrow-outline trail echoes */}
      <div
        ref={trailTwoRef}
        className="absolute left-0 top-0 h-7 w-7 opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <svg viewBox="0 0 28 28" className="h-7 w-7 overflow-visible">
          <path
            d={ARROW_PATH}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.15"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div
        ref={trailOneRef}
        className="absolute left-0 top-0 h-7 w-7 opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <svg viewBox="0 0 28 28" className="h-7 w-7 overflow-visible">
          <path
            d={ARROW_PATH}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Primary outlined arrow pointer */}
      <div
        ref={primaryRef}
        className="absolute left-0 top-0 flex items-center gap-2 opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <div
          style={{
            transform: `translate3d(${arrowNudge}px, ${arrowNudge}px, 0) scale(${arrowScale})`,
            transformOrigin: `${TIP_OFFSET_X}px ${TIP_OFFSET_Y}px`,
            filter: isHovering
              ? 'drop-shadow(0 0 8px rgba(184, 242, 230, 0.35)) drop-shadow(0 2px 6px rgba(56, 189, 248, 0.28))'
              : 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 4px rgba(184, 242, 230, 0.22))',
          }}
          className="h-7 w-7 transition-[transform,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <svg viewBox="0 0 28 28" className="h-7 w-7 overflow-visible">
            <path
              d={ARROW_PATH}
              fill="rgba(26, 26, 26, 0.42)"
              stroke={`url(#${isHovering ? brightGradientId : gradientId})`}
              strokeWidth={isHovering ? '1.9' : '1.7'}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <AnimatePresence>
          {showViewLabel && (
            <motion.span
              initial={{ opacity: 0, x: -4, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.92 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-full border border-[#B8F2E6]/45 bg-[#181818]/92 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8F2E6] shadow-[0_6px_16px_-4px_rgba(0,0,0,0.55)] backdrop-blur-md"
            >
              VIEW
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
