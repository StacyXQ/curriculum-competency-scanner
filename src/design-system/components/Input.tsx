'use client';

import { forwardRef, useId } from 'react';
import { cn } from '../utils';

/**
 * Input size configurations
 */
const INPUT_SIZES = {
  lg: {
    height: 'xq-h-input-lg',
    label: 'xq-form-label-lg',
    text: 'xq-input-text-lg',
    padding: 'px-6',
    iconSize: 24,
    gap: 'gap-3',
  },
  md: {
    height: 'xq-h-input-md',
    label: 'xq-form-label-md',
    text: 'xq-input-text-md',
    padding: 'px-5',
    iconSize: 20,
    gap: 'gap-2.5',
  },
  sm: {
    height: 'xq-h-input-sm',
    label: 'xq-form-label-sm',
    text: 'xq-input-text-sm',
    padding: 'px-4',
    iconSize: 16,
    gap: 'gap-2',
  },
} as const;

export type XQInputSize = keyof typeof INPUT_SIZES;

export interface XQInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text displayed above the input */
  label?: string;
  /** Shows a red asterisk after the label */
  required?: boolean;
  /** Icon displayed on the left side of the input */
  iconLeft?: React.ReactNode;
  /** Icon displayed on the right side of the input */
  iconRight?: React.ReactNode;
  /** Helper text displayed below the input */
  helperText?: string;
  /** Shows error styling (red border and helper text) */
  error?: boolean;
  /** Size variant (lg: 80px, md: 60px, sm: 40px) */
  size?: XQInputSize;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
}

/**
 * XQ Design System Input Component
 *
 * A text input field with support for labels, icons, helper text, and error states.
 *
 * @example
 * ```tsx
 * // Basic input
 * <XQInput label="Email" placeholder="Enter your email" />
 *
 * // With icons
 * <XQInput
 *   label="Search"
 *   iconLeft={<XQIcon icon={IconSearch} size="sm" />}
 *   iconRight={<XQIcon icon={IconX} size="sm" />}
 * />
 *
 * // With error state
 * <XQInput
 *   label="Password"
 *   type="password"
 *   error
 *   helperText="Password must be at least 8 characters"
 * />
 *
 * // Different sizes
 * <XQInput label="Large" size="lg" />
 * <XQInput label="Medium" size="md" />
 * <XQInput label="Small" size="sm" />
 * ```
 */
export const XQInput = forwardRef<HTMLInputElement, XQInputProps>(
  (
    {
      label,
      required,
      iconLeft,
      iconRight,
      helperText,
      error = false,
      size = 'md',
      inverse = false,
      disabled,
      className,
      id: providedId,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = providedId || generatedId;
    const helperId = `${inputId}-helper`;
    const sizeConfig = INPUT_SIZES[size];

    return (
      <div className={cn('flex flex-col', className)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              sizeConfig.label,
              'mb-2',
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
            {required && (
              <span className="xq-text-error ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        {/* Input container */}
        <div
          className={cn(
            // Layout
            'relative flex items-center w-full',
            sizeConfig.height,
            sizeConfig.padding,
            sizeConfig.gap,
            // Shape
            'xq-rounded-input',
            // Border
            'border xq-stroke-base',
            error ? 'xq-border-error' : inverse ? 'xq-border-alpha-inverse' : 'xq-border-input',
            // Background
            disabled
              ? inverse
                ? 'bg-[var(--xq-state-disabled-inverse)]'
                : 'xq-state-disabled'
              : inverse
                ? 'xq-bg-primary-inverse'
                : 'xq-bg-primary',
            // Focus state (ring around container)
            inverse
              ? 'has-[:focus]:ring-2 has-[:focus]:ring-white/50 has-[:focus]:ring-offset-1 has-[:focus]:ring-offset-[var(--xq-bg-primary-inverse)]'
              : 'has-[:focus]:ring-2 has-[:focus]:ring-[var(--xq-color-brand)] has-[:focus]:ring-offset-1',
            // Disabled cursor
            disabled && 'cursor-not-allowed',
          )}
        >
          {/* Left icon */}
          {iconLeft && (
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
              {iconLeft}
            </span>
          )}

          {/* Input element */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-required={required}
            aria-invalid={error}
            aria-describedby={helperText ? helperId : undefined}
            className={cn(
              // Layout
              'flex-1 w-full h-full',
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
              // Disabled
              disabled && 'cursor-not-allowed',
            )}
            {...props}
          />

          {/* Right icon */}
          {iconRight && (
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
              {iconRight}
            </span>
          )}
        </div>

        {/* Helper text */}
        {helperText && (
          <p
            id={helperId}
            className={cn(
              'xq-annotation-14 mt-2',
              error ? 'xq-text-error' : inverse ? 'xq-text-tertiary-inverse' : 'xq-text-tertiary',
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

XQInput.displayName = 'XQInput';

export default XQInput;
