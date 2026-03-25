'use client';

import { IconCheck, IconChevronRight } from '@tabler/icons-react';
import { type ReactNode, forwardRef } from 'react';
import { cn } from '../utils';

export interface XQMenuRowProps {
  /** Label text */
  children: ReactNode;
  /** Type of menu row */
  type?: 'single-select' | 'multi-select';
  /** Icon to display on the left side (for single-select) */
  iconLeft?: ReactNode;
  /** Show chevron on right side (for navigation) */
  showChevron?: boolean;
  /** Count badge to display on the right */
  badge?: number;
  /** Secondary text below the label */
  description?: string;
  /** Whether this row is selected */
  selected?: boolean;
  /** Whether this row is disabled */
  disabled?: boolean;
  /** Inverse color scheme for dark backgrounds */
  inverse?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** ARIA role - use 'menuitem' when inside XQMenu, 'option' for listbox contexts */
  role?: 'menuitem' | 'option' | 'checkbox' | 'menuitemcheckbox';
  /** Additional className */
  className?: string;
}

/**
 * XQ Design System MenuRow Component
 *
 * A menu row item supporting single-select and multi-select modes.
 *
 * @example
 * ```tsx
 * <XQMenuRow showChevron onClick={() => navigate('/settings')}>Settings</XQMenuRow>
 * <XQMenuRow type="multi-select" selected={isChecked} onClick={toggle}>
 *   Enable notifications
 * </XQMenuRow>
 * ```
 */
export const XQMenuRow = forwardRef<HTMLButtonElement, XQMenuRowProps>(function XQMenuRow(
  {
    children,
    type = 'single-select',
    iconLeft,
    showChevron = false,
    badge,
    description,
    selected = false,
    disabled = false,
    inverse = false,
    onClick,
    role,
    className,
  },
  ref,
) {
  const isMultiSelect = type === 'multi-select';
  const isInteractive = !!onClick && !disabled;

  const computedRole = role ?? (isMultiSelect ? 'menuitemcheckbox' : 'menuitem');

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled || !onClick}
      role={computedRole}
      aria-checked={isMultiSelect ? selected : undefined}
      aria-selected={!isMultiSelect && selected ? true : undefined}
      tabIndex={-1}
      className={cn(
        'w-full flex items-center gap-3 p-3',
        isMultiSelect ? 'h-[var(--xq-density-row-md)]' : description ? 'min-h-[var(--xq-density-row-md)]' : '',
        'xq-rounded-row',
        'bg-transparent',
        'text-left',
        isInteractive && [
          'cursor-pointer',
          'transition-colors duration-150 ease-out',
          inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]',
          inverse ? 'active:bg-[var(--xq-state-press-inverse)]' : 'active:bg-[var(--xq-state-press)]',
          'focus:outline-none',
          inverse
            ? 'focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--xq-bg-primary-inverse)]'
            : 'focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)] focus-visible:ring-offset-2',
        ],
        disabled && [
          'cursor-not-allowed',
          inverse ? 'xq-text-disabled-inverse' : 'xq-text-disabled',
          inverse ? 'bg-[var(--xq-state-disabled-inverse)]' : 'bg-[var(--xq-state-disabled)]',
        ],
        className,
      )}
    >
      {isMultiSelect && (
        <span
          className={cn(
            'inline-flex items-center justify-center shrink-0',
            'size-6',
            'xq-rounded-checkbox',
            'border-solid',
            'transition-colors duration-150 ease-out',
            !selected &&
              !disabled &&
              (inverse
                ? 'border border-[var(--xq-line-input-inverse)] bg-[var(--xq-bg-primary-inverse)]'
                : 'border border-[var(--xq-line-input)] bg-[var(--xq-bg-primary)]'),
            selected &&
              !disabled &&
              (inverse
                ? 'bg-[var(--xq-bg-primary-inverse)] border border-[var(--xq-line-alpha-inverse)]'
                : 'bg-[var(--xq-bg-primary-inverse)] border border-[var(--xq-line-alpha)]'),
            disabled &&
              !selected &&
              (inverse ? 'border-[var(--xq-line-disabled-inverse)]' : 'border-[var(--xq-line-disabled)]'),
            disabled && selected && 'bg-[var(--xq-content-disabled)] border-[var(--xq-content-disabled)]',
          )}
        >
          {selected && (
            <IconCheck
              size={14}
              stroke={2.5}
              className={cn(disabled ? 'text-[var(--xq-color-white-a100)]/50' : 'text-white')}
            />
          )}
        </span>
      )}

      {!isMultiSelect && iconLeft && (
        <span
          className={cn(
            'inline-flex items-center justify-center shrink-0',
            '[&_svg]:size-6',
            disabled
              ? inverse
                ? 'xq-text-disabled-inverse'
                : 'xq-text-disabled'
              : inverse
                ? 'xq-text-primary-inverse'
                : 'xq-text-primary',
          )}
        >
          {iconLeft}
        </span>
      )}

      <span className="flex-1 flex flex-col justify-center min-w-0 gap-[3px]">
        <span
          className={cn(
            'font-[family-name:var(--xq-font-body)] font-normal',
            'text-[16px] leading-[1.48]',
            'truncate',
            disabled
              ? inverse
                ? 'text-[color:var(--xq-content-disabled-inverse)]'
                : 'text-[color:var(--xq-content-disabled)]'
              : inverse
                ? 'text-[color:var(--xq-content-primary-inverse)]'
                : 'text-[color:var(--xq-content-primary)]',
          )}
        >
          {children}
        </span>
        {description && (
          <span
            className={cn(
              'font-[family-name:var(--xq-font-body)] font-normal',
              'text-[14px] leading-[1.32] tracking-[-0.14px]',
              'truncate',
              disabled
                ? inverse
                  ? 'text-[color:var(--xq-content-disabled-inverse)]'
                  : 'text-[color:var(--xq-content-disabled)]'
                : inverse
                  ? 'text-[color:var(--xq-content-secondary-inverse)]'
                  : 'text-[color:var(--xq-content-secondary)]',
            )}
          >
            {description}
          </span>
        )}
      </span>

      {typeof badge === 'number' && (
        <span
          className={cn(
            'inline-flex items-center justify-center shrink-0',
            'min-w-6 h-6 px-2',
            'rounded-full',
            'xq-badge-text',
            disabled
              ? 'bg-[var(--xq-content-disabled)] text-[var(--xq-color-white-a100)]/50'
              : 'xq-bg-brand text-[color:var(--xq-content-fixed-primary)]',
          )}
        >
          {badge}
        </span>
      )}

      {showChevron && (
        <span
          className={cn(
            'inline-flex items-center justify-center shrink-0',
            '[&_svg]:size-6',
            disabled
              ? inverse
                ? 'xq-text-disabled-inverse'
                : 'xq-text-disabled'
              : inverse
                ? 'xq-text-primary-inverse'
                : 'xq-text-primary',
          )}
        >
          <IconChevronRight size={24} stroke={1.5} />
        </span>
      )}
    </button>
  );
});
