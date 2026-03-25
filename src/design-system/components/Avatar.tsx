'use client';

import { IconUser } from '@tabler/icons-react';
import { forwardRef, useEffect, useState } from 'react';
import { cn } from '../utils';

const AVATAR_SIZES = {
  lg: 48,
  md: 40,
  sm: 32,
} as const;

const INITIALS_FONT_SIZES = {
  lg: 18,
  md: 16,
  sm: 14,
} as const;

const ICON_SIZES = {
  lg: 24,
  md: 20,
  sm: 16,
} as const;

export type XQAvatarSize = keyof typeof AVATAR_SIZES;

export interface XQAvatarProps {
  /** Image source URL */
  src?: string;
  /** Alt text for the image (also used as aria-label for fallback states) */
  alt?: string;
  /** Fallback text initials (2-3 letters) */
  initials?: string;
  /** Icon to show instead of initials */
  icon?: React.ReactNode;
  /** Size variant */
  size?: XQAvatarSize;
  /** Use inverse (dark) styling */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Design System Avatar Component
 *
 * Displays a user avatar with support for images, initials, or icons.
 * Falls back gracefully: image -> initials -> icon -> default user icon.
 *
 * @example
 * ```tsx
 * <XQAvatar src="/avatar.jpg" alt="John Doe" size="lg" />
 * <XQAvatar initials="JD" alt="John Doe" size="md" />
 * <XQAvatar icon={<XQIcon icon={IconStar} />} size="sm" />
 * <XQAvatar initials="SIE" inverse />
 * ```
 */
export const XQAvatar = forwardRef<HTMLDivElement, XQAvatarProps>(function XQAvatar(
  { src, alt = '', initials, icon, size = 'md', inverse = false, className },
  ref,
) {
  const [imageError, setImageError] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset error state when src changes
  useEffect(() => {
    setImageError(false);
  }, [src]);

  const sizeValue = AVATAR_SIZES[size];
  const initialsFontSize = INITIALS_FONT_SIZES[size];
  const iconSize = ICON_SIZES[size];

  const showImage = src && !imageError;
  const showInitials = !showImage && initials;
  const showIcon = !showImage && !showInitials && icon;
  const showDefaultIcon = !showImage && !showInitials && !showIcon;

  // When not showing an image, use role="img" + aria-label so screen readers
  // can still identify the avatar by its alt text
  const a11yProps = showImage
    ? {}
    : {
        role: 'img' as const,
        'aria-label': alt || initials || 'Avatar',
      };

  const containerClasses = cn(
    'inline-flex items-center justify-center rounded-full overflow-hidden',
    'border',
    inverse
      ? 'xq-bg-tertiary-inverse xq-text-primary-inverse xq-border-alpha-inverse'
      : 'xq-bg-tertiary xq-text-primary xq-border-alpha',
    className,
  );

  const containerStyle = {
    width: sizeValue,
    height: sizeValue,
    minWidth: sizeValue,
    minHeight: sizeValue,
  };

  return (
    <div ref={ref} className={containerClasses} style={containerStyle} {...a11yProps}>
      {showImage && (
        <img src={src} alt={alt} onError={() => setImageError(true)} className="w-full h-full object-cover" />
      )}

      {showInitials && (
        <span
          className="font-body font-medium uppercase leading-none select-none"
          style={{ fontSize: initialsFontSize }}
          aria-hidden="true"
        >
          {initials.slice(0, 3)}
        </span>
      )}

      {showIcon && (
        <span className="flex items-center justify-center" aria-hidden="true">
          {icon}
        </span>
      )}

      {showDefaultIcon && (
        <IconUser
          size={iconSize}
          stroke={1.5}
          className={inverse ? 'xq-text-primary-inverse' : 'xq-text-primary'}
          aria-hidden="true"
        />
      )}
    </div>
  );
});
