import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';
import { ArrowRight } from 'lucide-react';

interface BaseArrowSlideProps {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

type ArrowSlideAsButton = BaseArrowSlideProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: never;
  };

type ArrowSlideAsLink = BaseArrowSlideProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

export type ArrowSlideButtonProps = ArrowSlideAsButton | ArrowSlideAsLink;

const BASE_CLASSES =
  'group relative inline-flex w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818]/90 px-4 py-2.5 text-sm font-semibold text-[#F1F5F9] transition-[border-color,color,box-shadow,background-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#B8F2E6]/45 hover:bg-[#202225] hover:text-[#B8F2E6] hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.65)] focus-visible:border-[#B8F2E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none';

function ArrowSlideContent({
  icon,
  children,
}: {
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {icon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="inline-block transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0">
        {children}
      </span>
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-[#94A3B8] transition-[transform,color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:text-[#B8F2E6] group-focus-visible:translate-x-1.5 group-focus-visible:text-[#B8F2E6] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0"
      />
    </>
  );
}

export function ArrowSlideButton(props: ArrowSlideButtonProps) {
  if (typeof props.href === 'string') {
    const { children, icon, className, href, ...anchorProps } = props;
    const classes = [BASE_CLASSES, className].filter(Boolean).join(' ');

    return (
      <a href={href} className={classes} {...anchorProps}>
        <ArrowSlideContent icon={icon}>{children}</ArrowSlideContent>
      </a>
    );
  }

  const { children, icon, className, type = 'button', ...buttonProps } = props;
  const classes = [BASE_CLASSES, className].filter(Boolean).join(' ');

  return (
    <button type={type} className={classes} {...buttonProps}>
      <ArrowSlideContent icon={icon}>{children}</ArrowSlideContent>
    </button>
  );
}
