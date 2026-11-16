import { useState } from 'react';

const DEFAULT_AVATARS = [
  'cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture',
  'gravatar.com/avatar',
  'lh3.googleusercontent.com/a/default',
];

const isDefaultAvatar = (url) =>
  !url || DEFAULT_AVATARS.some((pattern) => url.includes(pattern));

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

  if (src && !failed && !isDefaultAvatar(src)) {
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
