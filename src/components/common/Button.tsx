import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn, isSafeUrl } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: never;
};

type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: never;
  download?: string | boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-emerald-500 text-slate-950 hover:bg-emerald-400 dark:bg-[#22ff88] dark:text-slate-950 dark:hover:bg-[#4bff9f] shadow-glowGreen font-semibold',
  secondary:
    'bg-violet-600 text-white hover:bg-violet-500 dark:bg-violet-500/90 dark:hover:bg-violet-400 shadow-glowPurple font-semibold',
  outline:
    'glass-panel text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] font-medium',
  ghost:
    'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-slate-500/10 font-medium',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', children, className } = props;
  const classes = cn(
    'inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:pointer-events-none select-none',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const safeHref = isSafeUrl(props.href) ? props.href : '#';
    const resolvedRel =
      props.target === '_blank'
        ? props.rel || 'noopener noreferrer'
        : props.rel;

    return (
      <a
        href={safeHref}
        download={props.download}
        target={props.target}
        rel={resolvedRel}
        onClick={props.onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    children: _c,
    className: _cn,
    type = 'button',
    ...rest
  } = props;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
