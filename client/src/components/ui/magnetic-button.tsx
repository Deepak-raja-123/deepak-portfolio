import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from 'react';

interface BaseMagneticProps {
  children: ReactNode;
  className?: string;
}

type MagneticAsButton = BaseMagneticProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: never;
  };

type MagneticAsLink = BaseMagneticProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

export type MagneticButtonProps = MagneticAsButton | MagneticAsLink;

const BASE_CLASSES =
  'group relative inline-flex w-auto items-center justify-center rounded-xl border border-white/[0.12] bg-[rgba(32,34,37,0.78)] px-6 py-3 text-sm font-semibold text-[#F1F5F9] backdrop-blur-md transition-[border-color,color,box-shadow,background-color] duration-200 hover:border-[#B8F2E6]/45 hover:bg-[#202225] hover:text-[#B8F2E6] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] focus-visible:border-[#B8F2E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] will-change-transform motion-reduce:transform-none';

const MAX_TRANSLATE_X = 9;
const MAX_TRANSLATE_Y = 7;
const MAX_TILT_DEG = 7;
const MAX_INNER_X = 5;
const MAX_INNER_Y = 4;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function canUseMagneticEffect(pointerType: string): boolean {
  if (pointerType !== 'mouse' || typeof window === 'undefined') {
    return false;
  }

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  if (reducedMotion) {
    return false;
  }

  return window.matchMedia('(pointer: fine)').matches;
}

export function MagneticButton(props: MagneticButtonProps) {
  const outerRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const resetTransforms = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const outer = outerRef.current;
    const inner = innerRef.current;

    if (outer) {
      outer.style.transition =
        'transform 400ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease, color 200ms ease, box-shadow 200ms ease';
      outer.style.transform =
        'perspective(600px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
    }

    if (inner) {
      inner.style.transition = 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)';
      inner.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    if (!canUseMagneticEffect(event.pointerType)) {
      return;
    }

    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const { clientX, clientY } = event;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
      const rect = outer.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = clamp((clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
      const relY = clamp((clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);

      const outerX = clamp(relX * 2 * MAX_TRANSLATE_X, -MAX_TRANSLATE_X, MAX_TRANSLATE_X);
      const outerY = clamp(relY * 2 * MAX_TRANSLATE_Y, -MAX_TRANSLATE_Y, MAX_TRANSLATE_Y);
      const tiltX = clamp(-relY * 2 * MAX_TILT_DEG, -MAX_TILT_DEG, MAX_TILT_DEG);
      const tiltY = clamp(relX * 2 * MAX_TILT_DEG, -MAX_TILT_DEG, MAX_TILT_DEG);

      const innerX = clamp(relX * 2 * MAX_INNER_X, -MAX_INNER_X, MAX_INNER_X);
      const innerY = clamp(relY * 2 * MAX_INNER_Y, -MAX_INNER_Y, MAX_INNER_Y);

      outer.style.transition =
        'transform 90ms cubic-bezier(0.2, 0, 0, 1), border-color 200ms ease, color 200ms ease, box-shadow 200ms ease';
      outer.style.transform = `perspective(600px) translate3d(${outerX.toFixed(2)}px, ${outerY.toFixed(2)}px, 0px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

      inner.style.transition = 'transform 90ms cubic-bezier(0.2, 0, 0, 1)';
      inner.style.transform = `translate3d(${innerX.toFixed(2)}px, ${innerY.toFixed(2)}px, 0px)`;
    });
  };

  if (typeof props.href === 'string') {
    const {
      children,
      className,
      href,
      onPointerMove,
      onPointerLeave,
      onPointerCancel,
      onBlur,
      ...anchorProps
    } = props;
    const classes = [BASE_CLASSES, className].filter(Boolean).join(' ');

    return (
      <a
        ref={outerRef}
        href={href}
        className={classes}
        onPointerMove={(event) => {
          handlePointerMove(event);
          onPointerMove?.(event);
        }}
        onPointerLeave={(event) => {
          resetTransforms();
          onPointerLeave?.(event);
        }}
        onPointerCancel={(event) => {
          resetTransforms();
          onPointerCancel?.(event);
        }}
        onBlur={(event) => {
          resetTransforms();
          onBlur?.(event);
        }}
        {...anchorProps}
      >
        <span
          ref={innerRef}
          className="inline-flex items-center justify-center gap-2 will-change-transform motion-reduce:transform-none"
        >
          {children}
        </span>
      </a>
    );
  }

  const {
    children,
    className,
    type = 'button',
    onPointerMove,
    onPointerLeave,
    onPointerCancel,
    onBlur,
    ...buttonProps
  } = props;
  const classes = [BASE_CLASSES, className].filter(Boolean).join(' ');

  return (
    <button
      ref={outerRef}
      type={type}
      className={classes}
      onPointerMove={(event) => {
        handlePointerMove(event);
        onPointerMove?.(event);
      }}
      onPointerLeave={(event) => {
        resetTransforms();
        onPointerLeave?.(event);
      }}
      onPointerCancel={(event) => {
        resetTransforms();
        onPointerCancel?.(event);
      }}
      onBlur={(event) => {
        resetTransforms();
        onBlur?.(event);
      }}
      {...buttonProps}
    >
      <span
        ref={innerRef}
        className="inline-flex items-center justify-center gap-2 will-change-transform motion-reduce:transform-none"
      >
        {children}
      </span>
    </button>
  );
}
