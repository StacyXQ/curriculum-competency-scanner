'use client';

import { type ReactNode, forwardRef } from 'react';
import { cn } from '../utils';

export type XQBadgeSize = 'sm' | 'md';

const BADGE_SIZES = {
  sm: {
    container: 'h-6 px-2 py-1',
    icon: '[&_svg]:size-4',
    text: 'xq-body-12',
  },
  md: {
    container: 'h-8 px-2.5 py-1.5',
    icon: '[&_svg]:size-5',
    text: 'xq-badge-text',
  },
} as const;

export interface XQBadgeProps {
  /** Badge label text */
  children: ReactNode;
  /**
   * Visual style variant.
   * @deprecated 'outlined' is deprecated, use 'outline' instead.
   */
  variant?: 'filled' | 'outline' | 'outlined';
  /** Size variant */
  size?: XQBadgeSize;
  /** Optional icon displayed on the left */
  icon?: ReactNode;
  /** Inverse color scheme for dark backgrounds */
  inverse?: boolean;
  /** Additional className */
  className?: string;
}

/**
 * XQ Design System Badge Component
 *
 * A label badge with optional icon for categorization and tagging.
 *
 * @example
 * ```tsx
 * <XQBadge>Label</XQBadge>
 * <XQBadge icon={<IconPin size={24} />}>Label</XQBadge>
 * <XQBadge variant="outline">Label</XQBadge>
 * <XQBadge inverse>Label</XQBadge>
 * ```
 */
export const XQBadge = forwardRef<HTMLSpanElement, XQBadgeProps>(function XQBadge(
  { children, variant = 'filled', size = 'md', icon, inverse = false, className },
  ref,
) {
  const normalizedVariant = variant === 'outlined' ? 'outline' : variant;
  const sizeConfig = BADGE_SIZES[size];

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5',
        sizeConfig.container,
        sizeConfig.text,
        'xq-rounded-badge',
        normalizedVariant === 'filled' && [
          inverse
            ? 'bg-[var(--xq-bg-secondary)] text-[color:var(--xq-content-primary)]'
            : 'bg-[var(--xq-bg-primary-inverse)] text-[color:var(--xq-content-primary-inverse)]',
        ],
        normalizedVariant === 'outline' && [
          'bg-transparent border-solid xq-stroke-base',
          inverse
            ? 'border-[var(--xq-line-alpha-inverse)] text-[color:var(--xq-content-primary-inverse)]'
            : 'border-[var(--xq-line-alpha)] text-[color:var(--xq-content-primary)]',
        ],
        className,
      )}
    >
      {icon && <span className={cn('inline-flex items-center justify-center shrink-0', sizeConfig.icon)}>{icon}</span>}
      <span>{children}</span>
    </span>
  );
});

export interface XQCountBadgeProps {
  /** The count to display */
  count: number;
  /** Maximum count before showing "+" suffix (default: 99) */
  max?: number;
  /** Additional className */
  className?: string;
}

/**
 * XQ Design System Count Badge Component
 *
 * A numeric badge for displaying counts, typically used for notifications.
 * Always uses brand green background regardless of theme.
 *
 * @example
 * ```tsx
 * <XQCountBadge count={5} />
 * <XQCountBadge count={150} />
 * <XQCountBadge count={150} max={999} />
 * ```
 */
export const XQCountBadge = forwardRef<HTMLSpanElement, XQCountBadgeProps>(function XQCountBadge(
  { count, max = 99, className },
  ref,
) {
  const displayCount = count > max ? `${max}+` : count;

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center',
        'h-6 min-w-6 px-2',
        'rounded-full',
        'xq-count-badge-text',
        'bg-[var(--xq-bg-brand)] text-[color:var(--xq-content-fixed-primary)]',
        className,
      )}
    >
      {displayCount}
    </span>
  );
});
