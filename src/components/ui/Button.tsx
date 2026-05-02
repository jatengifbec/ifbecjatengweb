import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  id?: string;
}

const variants = {
  primary:
    'bg-gold text-white hover:bg-gold-dark active:bg-gold-dark/90 shadow-sm hover:shadow-md',
  secondary:
    'bg-charcoal text-ivory hover:bg-charcoal-light active:bg-charcoal-light/90',
  outline:
    'border-2 border-gold text-gold hover:bg-gold hover:text-white active:bg-gold-dark',
  ghost:
    'text-charcoal hover:text-gold hover:bg-gold/5 active:bg-gold/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export default function Button({
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  external = false,
  children,
  className = '',
  ariaLabel,
  id,
}: ButtonProps) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          id={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link id={id} href={href} className={baseClasses} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      id={id}
      type="button"
      onClick={onClick}
      className={baseClasses}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
