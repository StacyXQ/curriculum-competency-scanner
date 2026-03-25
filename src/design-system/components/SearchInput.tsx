'use client';

import { IconSearch, IconX } from '@tabler/icons-react';
import { forwardRef, useCallback, useState } from 'react';
import { cn } from '../utils';

/**
 * Search input size configurations
 */
const SEARCH_SIZES = {
  lg: {
    height: 'xq-h-search-lg',
    text: 'xq-input-text-md',
    padding: 'px-6',
    iconSize: 20,
    clearButtonSize: 24,
    gap: 'gap-3',
  },
  md: {
    height: 'xq-h-search-md',
    text: 'xq-input-text-md',
    padding: 'px-4',
    iconSize: 18,
    clearButtonSize: 20,
    gap: 'gap-2.5',
  },
  sm: {
    height: 'xq-h-search-sm',
    text: 'xq-input-text-sm',
    padding: 'px-3',
    iconSize: 16,
    clearButtonSize: 18,
    gap: 'gap-2',
  },
} as const;

export type XQSearchInputSize = keyof typeof SEARCH_SIZES;

export interface XQSearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Size variant (lg: 60px, md: 40px, sm: 32px) */
  size?: XQSearchInputSize;
  /** Callback when clear button is clicked */
  onClear?: () => void;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
}

/**
 * XQ Design System Search Input Component
 *
 * A search input field with a magnifying glass icon and clear button.
 * Features pill shape (rounded-full) styling with the XQ Design System tokens.
 *
 * @example
 * ```tsx
 * // Basic search input
 * <XQSearchInput placeholder="Search..." />
 *
 * // Controlled with clear handler
 * const [search, setSearch] = useState('')
 * <XQSearchInput
 *   value={search}
 *   onChange={(e) => setSearch(e.target.value)}
 *   onClear={() => setSearch('')}
 *   placeholder="Search competencies..."
 * />
 *
 * // Different sizes
 * <XQSearchInput size="lg" placeholder="Large search" />
 * <XQSearchInput size="md" placeholder="Medium search" />
 * <XQSearchInput size="sm" placeholder="Small search" />
 *
 * // Inverse for dark backgrounds
 * <XQSearchInput inverse placeholder="Search..." />
 * ```
 */
export const XQSearchInput = forwardRef<HTMLInputElement, XQSearchInputProps>(
  ({ size = 'md', onClear, inverse = false, disabled, className, value, defaultValue, onChange, ...props }, ref) => {
    const sizeConfig = SEARCH_SIZES[size];

    // Track internal value for uncontrolled mode
    const [internalValue, setInternalValue] = useState(defaultValue ?? '');
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;
    const hasValue = String(currentValue).length > 0;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) {
          setInternalValue(e.target.value);
        }
        onChange?.(e);
      },
      [isControlled, onChange],
    );

    const handleClear = useCallback(() => {
      if (!isControlled) {
        setInternalValue('');
      }
      onClear?.();
    }, [isControlled, onClear]);

    return (
      <div
        className={cn(
          // Layout
          'relative flex items-center w-full',
          sizeConfig.height,
          sizeConfig.padding,
          sizeConfig.gap,
          // Shape - pill
          'xq-rounded-search',
          // Border - hidden by default, visible on focus
          'border border-transparent',
          'has-[:focus]:border-[var(--xq-border-input)]',
          inverse && 'has-[:focus]:border-[var(--xq-border-input-inverse)]',
          // Background
          disabled
            ? inverse
              ? 'xq-state-disabled-inverse'
              : 'xq-state-disabled'
            : inverse
              ? 'xq-bg-primary-inverse'
              : 'xq-bg-primary',
          // Focus state (ring around container)
          'has-[:focus]:ring-2 has-[:focus]:ring-[var(--xq-color-brand)] has-[:focus]:ring-offset-1',
          // Disabled cursor
          disabled && 'cursor-not-allowed',
          // Transition
          'xq-transition-fast transition-all',
          className,
        )}
      >
        {/* Search icon */}
        <span
          className={cn(
            'flex items-center justify-center shrink-0',
            disabled
              ? inverse
                ? 'xq-text-disabled-inverse'
                : 'xq-text-disabled'
              : inverse
                ? 'xq-text-tertiary-inverse'
                : 'xq-text-tertiary',
          )}
          style={{ width: sizeConfig.iconSize, height: sizeConfig.iconSize }}
        >
          <IconSearch size={sizeConfig.iconSize} stroke={1.5} />
        </span>

        {/* Input element */}
        <input
          ref={ref}
          type="search"
          disabled={disabled}
          value={currentValue}
          onChange={handleChange}
          className={cn(
            // Layout
            'flex-1 w-full h-full min-w-0',
            // Typography
            sizeConfig.text,
            // Colors
            disabled
              ? inverse
                ? 'xq-text-disabled-inverse'
                : 'xq-text-disabled'
              : inverse
                ? 'xq-text-primary-inverse'
                : 'xq-text-primary',
            // Placeholder
            inverse ? 'placeholder:xq-text-tertiary-inverse' : 'placeholder:xq-text-tertiary',
            // Remove default styles
            'bg-transparent border-none outline-none',
            // Remove default search styling (cancel button, etc.)
            '[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden',
            // Disabled
            disabled && 'cursor-not-allowed',
          )}
          {...props}
        />

        {/* Clear button - only visible when there's a value */}
        {hasValue && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className={cn(
              'flex items-center justify-center shrink-0',
              'rounded-full',
              'xq-transition-fast transition-colors',
              inverse
                ? 'xq-text-tertiary-inverse hover:xq-text-primary-inverse'
                : 'xq-text-tertiary hover:xq-text-primary',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)]',
            )}
            style={{ width: sizeConfig.clearButtonSize, height: sizeConfig.clearButtonSize }}
            aria-label="Clear search"
          >
            <IconX size={sizeConfig.clearButtonSize - 4} stroke={1.5} />
          </button>
        )}
      </div>
    );
  },
);

XQSearchInput.displayName = 'XQSearchInput';

export default XQSearchInput;
