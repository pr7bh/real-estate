import { useState } from 'react';

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

export default function Avatar({ src, name = '', size = 'md', className = '' }) {
  const [failed, setFailed] = useState(false);

  const sizes = {
    sm:  'w-8 h-8 text-xs',
    md:  'w-10 h-10 text-sm',
    lg:  'w-16 h-16 text-xl',
    xl:  'w-20 h-20 text-2xl',
  };

  const base = `${sizes[size] ?? sizes.md} rounded-full shrink-0 object-cover ${className}`;

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        className={base}
        onError={() => setFailed(true)}
      />
    );
  }

  const initials = getInitials(name) || '?';

  return (
    <span
      className={`${sizes[size] ?? sizes.md} rounded-full shrink-0 inline-flex items-center justify-center bg-gradient-to-br from-gold to-gold-dark font-serif font-semibold text-white select-none ${className}`}
      aria-label={name}
    >
      {initials}
    </span>
  );
}
