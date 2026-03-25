'use client';

import { type ReactNode, forwardRef } from 'react';
import { cn } from '../utils';

export interface XQLabeledIconButtonProps {
  /** The icon to display inside the circle */
  icon: ReactNode;
  /** Text label displayed below the button */
  label: string;
  /** Visual style variant */
  variant?: 'brand' | 'primary' | 'secondary' | 'tertiary';
  /** Button circle size */
  size?: 'lg' | 'md' | 'sm';
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

const sizeClasses = {
  lg: 'w-[80px] h-[80px]',
  md: 'w-[56px] h-[56px]',
  sm: 'w-[40px] h-[40px]',
} as const;

const iconSizeClasses = {
  lg: '[&>svg]:w-8 [&>svg]:h-8',
  md: '[&>svg]:w-6 [&>svg]:h-6',
  sm: '[&>svg]:w-5 [&>svg]:h-5',
} as const;

const getVariantClasses = (inverse: boolean) => ({
  brand: 'xq-bg-brand xq-text-primary',
  primary: inverse ? 'xq-bg-primary xq-text-primary' : 'xq-bg-primary-inverse xq-text-primary-inverse',
  secondary: cn(
    'bg-transparent border xq-stroke-base',
    inverse ? 'xq-border-alpha-inverse xq-text-primary-inverse' : 'xq-border-primary xq-text-primary',
  ),
  tertiary: cn('bg-transparent', inverse ? 'xq-text-primary-inverse' : 'xq-text-primary'),
});

const getHoverClasses = (inverse: boolean) => ({
  brand: 'hover:brightness-110',
  primary: 'hover:brightness-125',
  secondary: inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:xq-bg-tertiary',
  tertiary: inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:xq-bg-tertiary',
});

const getActiveClasses = (_inverse: boolean) => ({
  brand: 'active:brightness-90',
  primary: 'active:brightness-75',
  secondary: 'active:brightness-90',
  tertiary: 'active:brightness-90',
});

/**
 * XQ Design System Labeled Icon Button Component
 *
 * A circular icon button with a text label below it.
 *
 * @example
 * ```tsx
 * <XQLabeledIconButton icon={<IconPlus />} label="Add" onClick={() => {}} />
 * <XQLabeledIconButton icon={<IconPlus />} label="Add" inverse />
 * ```
 */
export const XQLabeledIconButton = forwardRef<HTMLDivElement, XQLabeledIconButtonProps>(function XQLabeledIconButton(
  { icon, label, variant = 'brand', size = 'md', inverse = false, onClick, disabled = false, className },
  ref,
) {
  const variantCls = getVariantClasses(inverse);
  const hoverCls = getHoverClasses(inverse);
  const activeCls = getActiveClasses(inverse);

  return (
    <div ref={ref} className={cn('inline-flex flex-col items-center gap-2', className)}>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        className={cn(
          'inline-flex items-center justify-center rounded-full',
          'xq-transition-fast',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)] focus-visible:ring-offset-2',
          sizeClasses[size],
          iconSizeClasses[size],
          variantCls[variant],
          !disabled && hoverCls[variant],
          !disabled && activeCls[variant],
          disabled && 'opacity-40 cursor-not-allowed',
        )}
      >
        {icon}
      </button>
      <span
        className={cn(
          'xq-annotation-14 whitespace-nowrap',
          disabled
            ? inverse
              ? 'xq-text-disabled-inverse'
              : 'xq-text-disabled'
            : inverse
              ? 'xq-text-primary-inverse'
              : 'xq-text-primary',
        )}
      >
        {label}
      </span>
    </div>
  );
});
