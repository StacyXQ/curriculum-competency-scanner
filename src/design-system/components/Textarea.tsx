'use client';

import { forwardRef, useCallback, useId, useState } from 'react';
import { cn } from '../utils';

export interface XQTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label text displayed above the textarea */
  label?: string;
  /** Shows a red asterisk after the label */
  required?: boolean;
  /** Helper text displayed below the textarea */
  helperText?: string;
  /** Shows error styling (red border and helper text) */
  error?: boolean;
  /** Maximum character count (also used for character counter) */
  maxLength?: number;
  /** Shows character count below textarea (requires maxLength to be set) */
  showCharCount?: boolean;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
}

/**
 * XQ Design System Textarea Component
 *
 * A multi-line text input with support for labels, helper text, error states,
 * and character counting.
 *
 * @example
 * ```tsx
 * // Basic textarea
 * <XQTextarea label="Description" placeholder="Enter a description..." />
 *
 * // With character count
 * <XQTextarea
 *   label="Bio"
 *   maxLength={300}
 *   showCharCount
 *   placeholder="Tell us about yourself..."
 * />
 *
 * // With error state
 * <XQTextarea
 *   label="Comments"
 *   error
 *   helperText="This field is required"
 * />
 *
 * // Required field
 * <XQTextarea
 *   label="Feedback"
 *   required
 *   helperText="Please provide your feedback"
 * />
 * ```
 */
export const XQTextarea = forwardRef<HTMLTextAreaElement, XQTextareaProps>(
  (
    {
      label,
      required,
      helperText,
      error = false,
      maxLength,
      showCharCount = false,
      inverse = false,
      disabled,
      className,
      id: providedId,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = providedId || generatedId;
    const helperId = `${textareaId}-helper`;

    // Track character count for controlled and uncontrolled inputs
    const [internalValue, setInternalValue] = useState((value as string) ?? (defaultValue as string) ?? '');

    const currentLength = value !== undefined ? String(value).length : internalValue.length;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (value === undefined) {
          setInternalValue(e.target.value);
        }
        onChange?.(e);
      },
      [value, onChange],
    );

    // Show character count if explicitly enabled and maxLength is set
    const shouldShowCharCount = showCharCount && maxLength !== undefined;

    return (
      <div className={cn('flex flex-col', className)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              'xq-form-label-md mb-2',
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

        {/* Textarea */}
        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          required={required}
          aria-required={required}
          aria-invalid={error}
          aria-describedby={helperText ? helperId : undefined}
          maxLength={maxLength}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          onChange={handleChange}
          className={cn(
            // Layout
            'w-full min-h-[120px] px-5 py-4',
            // Typography
            'xq-input-text-md',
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
            // Focus state
            inverse
              ? 'focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-1 focus:ring-offset-[var(--xq-bg-primary-inverse)]'
              : 'focus:outline-none focus:ring-2 focus:ring-[var(--xq-color-brand)] focus:ring-offset-1',
            // Resize behavior
            'resize-y',
            // Disabled
            disabled && 'cursor-not-allowed',
          )}
          {...props}
        />

        {/* Helper text and character count row */}
        {(helperText || shouldShowCharCount) && (
          <div className="flex items-start justify-between gap-4 mt-2">
            {/* Helper text */}
            {helperText && (
              <p
                id={helperId}
                className={cn(
                  'xq-annotation-14 flex-1',
                  error ? 'xq-text-error' : inverse ? 'xq-text-tertiary-inverse' : 'xq-text-tertiary',
                )}
              >
                {helperText}
              </p>
            )}

            {/* Character count */}
            {shouldShowCharCount && (
              <p
                className={cn(
                  'xq-annotation-14 shrink-0',
                  currentLength > maxLength
                    ? 'xq-text-error'
                    : inverse
                      ? 'xq-text-tertiary-inverse'
                      : 'xq-text-tertiary',
                )}
              >
                {currentLength}/{maxLength} characters
              </p>
            )}
          </div>
        )}
      </div>
    );
  },
);

XQTextarea.displayName = 'XQTextarea';

export default XQTextarea;
