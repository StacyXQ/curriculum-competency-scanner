'use client';

import { IconInfoCircle, IconX } from '@tabler/icons-react';
import { type AriaRole, forwardRef } from 'react';
import type * as React from 'react';

import { cn } from '../utils';
import { XQButton } from './Button';

/* ==========================================================================
   XQ TEXT ALERT
   Inline text alert with icon and message on a single line
   Per Figma: Icon (24px) + body-18 text, 12px gap
   ========================================================================== */

export interface XQTextAlertProps {
  /** Alert message text */
  message: string;
  /** Icon to display before message (defaults to info-circle) */
  icon?: React.ReactNode;
  /**
   * ARIA role for the alert container.
   * - "status" (default): Polite live region, appropriate for informational messages
   * - "alert": Assertive live region, interrupts screen readers. Use for urgent/error messages only
   */
  role?: Extract<AriaRole, 'alert' | 'status'>;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Text Alert Component
 *
 * An inline text alert with icon and message on a single line.
 * Per Figma: Icon (24px) + body text, no background.
 *
 * @example
 * ```tsx
 * <XQTextAlert message="Something about the info" />
 * <XQTextAlert message="Something about the info" inverse />
 * <XQTextAlert message="Error occurred" role="alert" />
 * ```
 */
export const XQTextAlert = forwardRef<HTMLDivElement, XQTextAlertProps>(function XQTextAlert(
  { message, icon, role = 'status', inverse = false, className },
  ref,
) {
  const textColorClass = inverse ? 'xq-text-primary-inverse' : 'xq-text-primary';

  return (
    <div ref={ref} className={cn('inline-flex items-center gap-3', textColorClass, className)} role={role}>
      <span className="shrink-0 [&_svg]:size-6" aria-hidden="true">
        {icon || <IconInfoCircle size={24} stroke={1.5} />}
      </span>
      <span className="xq-body-16">{message}</span>
    </div>
  );
});

/* ==========================================================================
   XQ CARD ALERT
   Card-style alert with icon, title, description, and close button
   Per Figma: Icon (24px) + content + close button, with styled backgrounds
   ========================================================================== */

export interface XQCardAlertProps {
  /** Alert title (bold) */
  title: string;
  /** Optional description text */
  description?: string;
  /** Visual style variant - default (beige/olive) or brand (green) */
  variant?: 'default' | 'brand';
  /** Icon to display (defaults to info-circle) */
  icon?: React.ReactNode;
  /** Callback when close button is clicked */
  onClose?: () => void;
  /**
   * ARIA role for the alert container.
   * - "status" (default): Polite live region, appropriate for informational messages
   * - "alert": Assertive live region, interrupts screen readers. Use for urgent/error messages only
   */
  role?: Extract<AriaRole, 'alert' | 'status'>;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Card Alert Component
 *
 * A card-style alert with icon, close button, title and description.
 * Per Figma:
 * - Default: beige background (non-inverse), olive background (inverse)
 * - Brand: green background
 * - No border radius (per design system)
 *
 * @example
 * ```tsx
 * <XQCardAlert
 *   title="Message - Something about the info"
 *   description="Lorem ipsum dolor sit amet consectetur."
 *   onClose={() => console.log('closed')}
 * />
 *
 * <XQCardAlert
 *   title="Error occurred"
 *   role="alert"
 *   onClose={() => console.log('closed')}
 * />
 * ```
 */
export const XQCardAlert = forwardRef<HTMLDivElement, XQCardAlertProps>(function XQCardAlert(
  { title, description, variant = 'default', icon, onClose, role = 'status', inverse = false, className },
  ref,
) {
  const getBgClass = () => {
    if (variant === 'brand') {
      return 'xq-bg-brand';
    }
    return inverse ? 'bg-[var(--xq-bg-tertiary-inverse)]' : 'xq-bg-secondary';
  };

  const getTitleColorClass = () => {
    if (variant === 'brand') {
      return 'text-[var(--xq-content-fixed-primary)]';
    }
    return inverse ? 'xq-text-primary-inverse' : 'xq-text-primary';
  };

  const getDescColorClass = () => {
    if (variant === 'brand') {
      return 'text-[var(--xq-content-fixed-secondary)]';
    }
    return inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary';
  };

  const getIconColorClass = () => {
    if (variant === 'brand') {
      return 'text-[var(--xq-content-fixed-primary)]';
    }
    return inverse ? 'xq-text-primary-inverse' : 'xq-text-primary';
  };

  const getCloseButtonClasses = () => {
    if (variant === 'brand') {
      return cn('text-[var(--xq-content-fixed-primary)]', 'hover:bg-[var(--xq-state-hover)]', 'xq-state-focus');
    }
    return cn(
      inverse ? 'xq-text-primary-inverse' : 'xq-text-primary',
      inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]',
      inverse ? 'xq-state-focus-inverse' : 'xq-state-focus',
    );
  };

  return (
    <div ref={ref} className={cn('flex items-start gap-3 p-4', 'xq-rounded-card', getBgClass(), className)} role={role}>
      <span className={cn('shrink-0 [&_svg]:size-6', getIconColorClass())} aria-hidden="true">
        {icon || <IconInfoCircle size={24} stroke={1.5} />}
      </span>

      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <p className={cn('xq-body-16-bold', getTitleColorClass())}>{title}</p>
        {description && <p className={cn('xq-body-16', getDescColorClass())}>{description}</p>}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className={cn(
            'shrink-0 p-1',
            'xq-rounded-card',
            'xq-transition-fast transition-colors',
            'outline-none',
            getCloseButtonClasses(),
          )}
          aria-label="Close alert"
        >
          <IconX size={24} stroke={1.5} />
        </button>
      )}
    </div>
  );
});

/* ==========================================================================
   XQ BANNER ALERT
   Full-width banner with icon, title, description, and action buttons
   Per Figma: Icon + content + buttons (tertiary + primary)
   ========================================================================== */

export interface XQBannerAlertProps {
  /** Banner title */
  title: string;
  /** Optional description text */
  description?: string;
  /** Visual style variant - default (beige/olive) or brand (green) */
  variant?: 'default' | 'brand';
  /** Icon to display (defaults to info-circle) */
  icon?: React.ReactNode;
  /** Primary action button */
  primaryAction?: { label: string; onClick: () => void };
  /** Secondary/tertiary action button */
  secondaryAction?: { label: string; onClick: () => void };
  /**
   * ARIA role for the alert container.
   * - "alert" (default): Assertive live region for important banners
   * - "status": Polite live region for informational banners
   */
  role?: Extract<AriaRole, 'alert' | 'status'>;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Banner Alert Component
 *
 * A full-width banner with icon, title, description, and action buttons.
 * Per Figma:
 * - Layout: Icon + content (title/description) + buttons (tertiary + primary)
 * - Default: beige background (non-inverse), olive background (inverse)
 * - Brand: green background
 * - Buttons: Tertiary on left, Primary on right
 *
 * @example
 * ```tsx
 * <XQBannerAlert
 *   title="Message - Something about the info"
 *   description="Lorem ipsum dolor sit amet consectetur."
 *   primaryAction={{ label: 'Button', onClick: () => {} }}
 *   secondaryAction={{ label: 'Button', onClick: () => {} }}
 * />
 * ```
 */
export const XQBannerAlert = forwardRef<HTMLDivElement, XQBannerAlertProps>(function XQBannerAlert(
  {
    title,
    description,
    variant = 'default',
    icon,
    primaryAction,
    secondaryAction,
    role = 'alert',
    inverse = false,
    className,
  },
  ref,
) {
  const getBgClass = () => {
    if (variant === 'brand') {
      return 'xq-bg-brand';
    }
    return inverse ? 'bg-[var(--xq-bg-tertiary-inverse)]' : 'xq-bg-secondary';
  };

  const getTitleColorClass = () => {
    if (variant === 'brand') {
      return 'text-[var(--xq-content-fixed-primary)]';
    }
    return inverse ? 'xq-text-primary-inverse' : 'xq-text-primary';
  };

  const getDescColorClass = () => {
    if (variant === 'brand') {
      return 'text-[var(--xq-content-fixed-secondary)]';
    }
    return inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary';
  };

  const getIconColorClass = () => {
    if (variant === 'brand') {
      return 'text-[var(--xq-content-fixed-primary)]';
    }
    return inverse ? 'xq-text-primary-inverse' : 'xq-text-primary';
  };

  const buttonInverse = variant === 'brand' || inverse;

  return (
    <div
      ref={ref}
      className={cn('flex items-start gap-3 p-4', 'w-full', 'xq-rounded-card', getBgClass(), className)}
      role={role}
    >
      <span className={cn('shrink-0 [&_svg]:size-6', getIconColorClass())} aria-hidden="true">
        {icon || <IconInfoCircle size={24} stroke={1.5} />}
      </span>

      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <p className={cn('xq-body-16-bold', getTitleColorClass())}>{title}</p>
        {description && <p className={cn('xq-body-16', getDescColorClass())}>{description}</p>}
      </div>

      {(primaryAction || secondaryAction) && (
        <div className="flex items-center gap-2 shrink-0">
          {secondaryAction && (
            <XQButton variant="tertiary" size="md" onClick={secondaryAction.onClick} inverse={buttonInverse}>
              {secondaryAction.label}
            </XQButton>
          )}
          {primaryAction && (
            <XQButton variant="primary" size="md" onClick={primaryAction.onClick} inverse={buttonInverse}>
              {primaryAction.label}
            </XQButton>
          )}
        </div>
      )}
    </div>
  );
});
