import { ReactNode } from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  children,
  align = 'center',
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const textColor = dark ? 'text-ivory' : 'text-charcoal';
  const subtitleColor = dark ? 'text-sand-light' : 'text-coffee-light';

  return (
    <div className={`max-w-2xl ${alignClass} mb-12 md:mb-16`}>
      {badge && (
        <span className="badge badge-gold mb-4 inline-block">{badge}</span>
      )}
      <h2 className={`font-heading text-3xl md:text-4xl lg:text-5xl font-semibold ${textColor} mb-4 text-balance`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg ${subtitleColor} leading-relaxed`}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
