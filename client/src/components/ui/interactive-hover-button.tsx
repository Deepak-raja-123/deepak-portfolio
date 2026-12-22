import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';
import { ArrowRight } from 'lucide-react';

interface BaseInteractiveHoverProps {
  children: ReactNode;
  className?: string;
}

type InteractiveHoverAsButton = BaseInteractiveHoverProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: never;
  };

type InteractiveHoverAsLink = BaseInteractiveHoverProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

export type InteractiveHoverButtonProps =
  | InteractiveHoverAsButton
  | InteractiveHoverAsLink;

const BASE_CLASSES =
  'group relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-[#B8F2E6]/40 bg-[rgba(32,34,37,0.85)] px-6 py-3 text-center text-sm font-semibold text-[#F1F5F9] shadow-[0_8px_22px_-10px_rgba(0,0,0,0.65)] transition-[border-color,color,box-shadow,background-color] duration-300 hover:border-[#B8F2E6] hover:shadow-[0_12px_28px_-10px_rgba(184,242,230,0.22)] focus-visible:border-[#B8F2E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:bg-[#B8F2E6] motion-reduce:hover:text-[#181818]';

function InteractiveHoverContent({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex items-center justify-center gap-2">
        <div
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[#B8F2E6] transition-all duration-300 group-hover:scale-[100.8] group-focus-visible:scale-[100.8] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
        />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0 group-focus-visible:translate-x-12 group-focus-visible:opacity-0 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:opacity-100 motion-reduce:group-focus-visible:translate-x-0 motion-reduce:group-focus-visible:opacity-100">
          {children}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 text-[#181818] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:hidden"
      >
        <span>{children}</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </div>
    </>
  );
}

export function InteractiveHoverButton(props: InteractiveHoverButtonProps) {
  if (typeof props.href === 'string') {
    const { children, className, href, ...anchorProps } = props;
    const classes = [BASE_CLASSES, className].filter(Boolean).join(' ');

    return (
      <a href={href} className={classes} {...anchorProps}>
        <InteractiveHoverContent>{children}</InteractiveHoverContent>
      </a>
    );
  }

  const { children, className, type = 'button', ...buttonProps } = props;
  const classes = [BASE_CLASSES, className].filter(Boolean).join(' ');

  return (
    <button type={type} className={classes} {...buttonProps}>
      <InteractiveHoverContent>{children}</InteractiveHoverContent>
    </button>
  );
}
