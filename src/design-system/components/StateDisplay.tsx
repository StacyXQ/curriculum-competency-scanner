'use client';

import { forwardRef } from 'react';
import type * as React from 'react';

import { cn } from '../utils';

import { XQButton } from './Button';

/* ==========================================================================
   TYPE DEFINITIONS
   ========================================================================== */

export interface XQEmptyStateProps {
  /** Icon to display at the top (rendered inside circular background) */
  icon?: React.ReactNode;
  /** Title text (displayed in headline style, uppercase) */
  title: string;
  /** Description text below the title */
  description?: string;
  /** Primary action button configuration */
  primaryAction?: { label: string; onClick: () => void };
  /** Secondary action button configuration */
  secondaryAction?: { label: string; onClick: () => void };
  /** Heading level for the title (default: "h3") */
  headingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export interface XQLoadingDotsProps {
  /** Size of the dots */
  size?: 'sm' | 'md' | 'lg';
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export interface XQLoadingStateProps {
  /** Optional loading text (e.g., "Loading...") */
  text?: string;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/* ==========================================================================
   XQLoadingDots COMPONENT
   ========================================================================== */

/**
 * XQ Design System Loading Dots Component
 *
 * Animated loading indicator with 5 dots that animate in sequence.
 *
 * @example
 * ```tsx
 * <XQLoadingDots />
 * <XQLoadingDots size="sm" inverse />
 * <XQLoadingDots size="lg" />
 * ```
 */
export const XQLoadingDots = forwardRef<HTMLSpanElement, XQLoadingDotsProps>(function XQLoadingDots(
  { size = 'md', inverse = false, className },
  ref,
) {
  const dotSizeClasses: Record<string, string> = {
    sm: 'size-1.5',
    md: 'size-2',
    lg: 'size-3',
  };

  const gapClasses: Record<string, string> = {
    sm: 'gap-1',
    md: 'gap-1.5',
    lg: 'gap-2',
  };

  const colorClass = inverse ? 'bg-[var(--xq-color-white-a70)]' : 'bg-[var(--xq-color-black-a60)]';

  return (
    <span
      ref={ref}
      role="status"
      aria-label="Loading"
      className={cn('inline-flex items-center', gapClasses[size], className)}
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <span
          key={index}
          className={cn('rounded-full', dotSizeClasses[size], colorClass, 'animate-xq-loading-dot')}
          style={{
            animationDelay: `${index * 100}ms`,
          }}
        />
      ))}
    </span>
  );
});

/* ==========================================================================
   XQLoadingState COMPONENT
   ========================================================================== */

/**
 * XQ Design System Loading State Component
 *
 * Full loading state with animated dots and optional text.
 * Centered in its container.
 *
 * @example
 * ```tsx
 * <XQLoadingState />
 * <XQLoadingState text="Loading..." />
 * <XQLoadingState text="Please wait" inverse />
 * ```
 */
export const XQLoadingState = forwardRef<HTMLDivElement, XQLoadingStateProps>(function XQLoadingState(
  { text, inverse = false, className },
  ref,
) {
  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      className={cn('flex flex-col items-center justify-center gap-4', 'py-12', className)}
    >
      <XQLoadingDots size="md" inverse={inverse} />
      {text && <p className={cn('xq-body-18', inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary')}>{text}</p>}
    </div>
  );
});

/* ==========================================================================
   XQEmptyState COMPONENT
   ========================================================================== */

/**
 * XQ Design System Empty State Component
 *
 * Empty state placeholder with icon, title, description, and action buttons.
 *
 * @example
 * ```tsx
 * <XQEmptyState
 *   title="Title of message"
 *   description="Details about the message will go here."
 * />
 *
 * <XQEmptyState
 *   icon={<IconMailbox />}
 *   title="No results"
 *   headingLevel="h2"
 *   primaryAction={{ label: "Retry", onClick: handleRetry }}
 * />
 * ```
 */
export const XQEmptyState = forwardRef<HTMLDivElement, XQEmptyStateProps>(function XQEmptyState(
  { icon, title, description, primaryAction, secondaryAction, headingLevel = 'h3', inverse = false, className },
  ref,
) {
  const Heading = headingLevel;

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        'py-12 px-6',
        'max-w-md mx-auto',
        className,
      )}
    >
      {icon && (
        <div
          className={cn(
            'flex items-center justify-center',
            'size-20 rounded-full mb-8',
            inverse ? 'bg-[var(--xq-bg-tertiary-inverse)]' : 'xq-bg-secondary',
            '[&_svg]:size-8',
            inverse ? 'text-[var(--xq-content-primary-inverse)]' : 'text-[var(--xq-content-primary)]',
          )}
        >
          {icon}
        </div>
      )}

      <Heading
        className={cn(
          'font-[family-name:var(--xq-font-display)] font-[800] uppercase',
          'text-[28px] leading-[1.0] tracking-[-0.02em]',
          inverse ? 'text-[var(--xq-content-primary-inverse)]' : 'text-[var(--xq-content-primary)]',
        )}
      >
        {title}
      </Heading>

      {description && (
        <p
          className={cn(
            'font-[family-name:var(--xq-font-body)] font-normal',
            'text-[16px] leading-[1.32] tracking-[-0.01em]',
            'mt-3',
            inverse ? 'text-[var(--xq-content-secondary-inverse)]' : 'text-[var(--xq-content-secondary)]',
          )}
        >
          {description}
        </p>
      )}

      {(primaryAction || secondaryAction) && (
        <div className="flex items-center gap-3 mt-6">
          {secondaryAction && (
            <XQButton variant="secondary" size="sm" inverse={inverse} onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </XQButton>
          )}
          {primaryAction && (
            <XQButton variant="brand" size="sm" onClick={primaryAction.onClick}>
              {primaryAction.label}
            </XQButton>
          )}
        </div>
      )}
    </div>
  );
});
