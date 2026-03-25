'use client';

import type { IconProps } from '@tabler/icons-react';
import type { ComponentType } from 'react';

/**
 * Type for Tabler icon components
 * Tabler icons are ComponentType<IconProps> that render SVG elements
 */
export type TablerIcon = ComponentType<IconProps>;

/**
 * XQ Design System Icon Sizes
 * Maps semantic sizes to pixel values
 */
export const XQ_ICON_SIZES = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
} as const;

export type XQIconSize = keyof typeof XQ_ICON_SIZES | number;

/**
 * XQ Design System Icon Colors
 * Maps to XQ content color tokens
 */
export const XQ_ICON_COLORS = {
  primary: 'var(--xq-content-primary)',
  secondary: 'var(--xq-content-secondary)',
  tertiary: 'var(--xq-content-tertiary)',
  brand: 'var(--xq-content-brand-primary)',
  success: 'var(--xq-content-success)',
  error: 'var(--xq-content-error)',
  warning: 'var(--xq-content-warning)',
  inverse: 'var(--xq-content-primary-inverse)',
  disabled: 'var(--xq-content-disabled)',
  current: 'currentColor',
} as const;

export type XQIconColor = keyof typeof XQ_ICON_COLORS | string;

/**
 * XQ Icon Props
 * Extends Tabler's IconProps with XQ design system options
 */
export interface XQIconProps extends Omit<IconProps, 'size' | 'color'> {
  /** Icon component from @tabler/icons-react */
  icon: TablerIcon;
  /** Size of the icon (semantic or pixel value) */
  size?: XQIconSize;
  /** Color of the icon (semantic or CSS value) */
  color?: XQIconColor;
  /** Additional CSS class names */
  className?: string;
  /** Accessibility label for screen readers */
  'aria-label'?: string;
}

/**
 * Resolves the icon size to a pixel value
 */
function resolveSize(size: XQIconSize): number {
  if (typeof size === 'number') return size;
  return XQ_ICON_SIZES[size] ?? XQ_ICON_SIZES.md;
}

/**
 * Resolves the icon color to a CSS value
 */
function resolveColor(color: XQIconColor): string {
  if (color in XQ_ICON_COLORS) {
    return XQ_ICON_COLORS[color as keyof typeof XQ_ICON_COLORS];
  }
  return color;
}

/**
 * XQ Design System Icon Component
 *
 * A wrapper around Tabler icons that applies XQ design system styling.
 *
 * @example
 * ```tsx
 * import { XQIcon } from '@/lib/xq-design-system/icons';
 * import { IconSearch, IconUser } from '@tabler/icons-react';
 *
 * // Basic usage
 * <XQIcon icon={IconSearch} />
 *
 * // With size and color
 * <XQIcon icon={IconUser} size="lg" color="brand" />
 *
 * // With custom size and color
 * <XQIcon icon={IconSearch} size={28} color="#FF5722" />
 * ```
 */
export function XQIcon({
  icon: IconComponent,
  size = 'md',
  color = 'current',
  className = '',
  stroke = 1.5,
  'aria-label': ariaLabel,
  ...props
}: XQIconProps) {
  const resolvedSize = resolveSize(size);
  const resolvedColor = resolveColor(color);

  return (
    <IconComponent
      size={resolvedSize}
      color={resolvedColor}
      stroke={stroke}
      className={className}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
      {...props}
    />
  );
}

/**
 * Creates a pre-configured icon component with default XQ styling
 *
 * @example
 * ```tsx
 * import { createXQIcon } from '@/lib/xq-design-system/icons';
 * import { IconSearch } from '@tabler/icons-react';
 *
 * const SearchIcon = createXQIcon(IconSearch);
 *
 * // Use like a regular component
 * <SearchIcon size="lg" color="brand" />
 * ```
 */
export function createXQIcon(IconComponent: TablerIcon, defaultProps?: Partial<Omit<XQIconProps, 'icon'>>) {
  return function XQIconPreset(props: Omit<XQIconProps, 'icon'>) {
    return <XQIcon icon={IconComponent} {...defaultProps} {...props} />;
  };
}
