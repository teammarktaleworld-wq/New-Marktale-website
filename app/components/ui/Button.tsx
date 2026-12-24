import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'sun' | 'white';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: '',
  secondary: 'btn-white',
  outline: 'btn-white',
  sun: 'btn-sun',
  white: 'btn-white',
};

const classes = (variant: Variant, size: Size, fullWidth?: boolean, className?: string) =>
  cn('btn', variants[variant], size === 'sm' && 'btn-sm', fullWidth && 'w-full', className);

const Dot = () => (
  <span className="btn-dot" aria-hidden="true">
    <ArrowRight size={18} strokeWidth={2.5} />
  </span>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export function Button({ variant = 'primary', size = 'md', fullWidth, className, children, ...props }: ButtonProps) {
  return (
    <button className={classes(variant, size, fullWidth, className)} {...props}>
      <span>{children}</span>
      <Dot />
    </button>
  );
}

interface ButtonLinkProps extends React.ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export function ButtonLink({ variant = 'primary', size = 'md', fullWidth, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={classes(variant, size, fullWidth, className)} {...props}>
      <span>{children}</span>
      <Dot />
    </Link>
  );
}
