import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  serifEmphasis?: string;
  description?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  serifEmphasis,
  description,
  dark = false,
  align = 'left',
}) => {
  return (
    <div
      className={`${
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'
      }`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widestCaps ${
          dark ? 'text-brand-lime' : 'text-forest'
        }`}
      >
        <span
          className={`inline-block h-[1px] w-6 ${
            dark ? 'bg-brand-lime' : 'bg-brand'
          }`}
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${
          dark ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}{' '}
        {serifEmphasis && (
          <span
            className={`font-serif font-normal italic ${
              dark ? 'text-brand-lime' : 'text-forest'
            }`}
          >
            {serifEmphasis}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-white/75' : 'text-charcoal-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
