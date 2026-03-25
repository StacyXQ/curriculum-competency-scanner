'use client';

import { type ReactNode, forwardRef } from 'react';
import { cn } from '../utils';

export type XQChipSize = 'sm' | 'md' | 'lg';

export interface XQChipProps {
  children: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  selected?: boolean;
  inverse?: boolean;
  /** Size variant */
  size?: XQChipSize;
  onClick?: () => void;
  className?: string;
}

const CHIP_SIZES = {
  sm: {
    padding: 'px-3 py-2',
    iconSize: '[&>svg]:size-4',
  },
  md: {
    padding: 'px-5 py-4',
    iconSize: '[&>svg]:size-6',
  },
  lg: {
    padding: 'px-6 py-5',
    iconSize: '[&>svg]:size-6',
  },
} as const;

/**
 * XQ Design System Chip Component
 *
 * An interactive chip/tag component. Renders as a `<button>` when `onClick`
 * is provided, otherwise renders as a `<span>`.
 *
 * @example
 * ```tsx
 * <XQChip>Label</XQChip>
 * <XQChip selected onClick={() => {}}>Selected</XQChip>
 * <XQChip iconLeft={<IconCheck />} selected>With icon</XQChip>
 * ```
 */
export const XQChip = forwardRef<HTMLElement, XQChipProps>(function XQChip(
  { children, iconLeft, iconRight, selected = false, inverse = false, size = 'md', onClick, className },
  ref,
) {
  const isInteractive = !!onClick;
  const sizeConfig = CHIP_SIZES[size];

  const baseClasses = cn(
    'inline-flex items-center justify-center gap-2',
    sizeConfig.padding,
    'xq-chip-text',
    inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary',
    'rounded-[100px]',
    inverse ? 'xq-bg-secondary-inverse' : 'xq-bg-secondary',
    selected && [
      inverse ? 'xq-text-primary-inverse' : 'xq-text-primary',
      inverse ? 'bg-[var(--xq-state-active-inverse)]' : 'bg-[var(--xq-state-hover)]',
    ],
    className,
  );

  const interactiveClasses = cn(
    'cursor-pointer',
    'transition-colors duration-150 ease-out',
    inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]',
    inverse ? 'active:bg-[var(--xq-state-press-inverse)]' : 'active:bg-[var(--xq-state-press)]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)] focus-visible:ring-offset-2',
  );

  const content = (
    <>
      {iconLeft && (
        <span className={cn('inline-flex items-center justify-center shrink-0', sizeConfig.iconSize)}>{iconLeft}</span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className={cn('inline-flex items-center justify-center shrink-0', sizeConfig.iconSize)}>{iconRight}</span>
      )}
    </>
  );

  if (isInteractive) {
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        className={cn(baseClasses, interactiveClasses)}
      >
        {content}
      </button>
    );
  }

  return (
    <span ref={ref as React.Ref<HTMLSpanElement>} className={baseClasses}>
      {content}
    </span>
  );
});
