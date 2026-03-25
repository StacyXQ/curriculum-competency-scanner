'use client';

import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';

import { cn } from '../utils';

export type XQButtonVariant = 'brand' | 'primary' | 'secondary' | 'tertiary';
export type XQButtonSize = 'lg' | 'md' | 'sm';

export interface XQButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant */
  variant?: XQButtonVariant;
  /** Size of the button */
  size?: XQButtonSize;
  /** Icon to display on the left side */
  iconLeft?: React.ReactNode;
  /** Icon to display on the right side */
  iconRight?: React.ReactNode;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Render as child element (for use with Next.js Link, etc.) */
  asChild?: boolean;
  /** Show loading spinner and disable button */
  isLoading?: boolean;
  /** Text to show while loading (defaults to children) */
  loadingText?: string;
}

/**
 * XQ Design System Button Component
 *
 * A flexible button component supporting multiple variants, sizes, and icons.
 * Built with the XQ Design System tokens for consistent styling.
 *
 * @example
 * ```tsx
 * // Brand button (green background)
 * <XQButton variant="brand" size="lg">Get Started</XQButton>
 *
 * // Primary button with icon
 * <XQButton variant="primary" iconRight={<IconArrowRight />}>Continue</XQButton>
 *
 * // Icon-only button
 * <XQButton variant="secondary" size="sm" iconLeft={<IconSearch />} />
 *
 * // As a link
 * <XQButton asChild variant="brand">
 *   <Link href="/signup">Sign Up</Link>
 * </XQButton>
 * ```
 */
/** Loading spinner component for button */
const LoadingSpinner = ({ size }: { size: XQButtonSize }) => {
  const spinnerSizes: Record<XQButtonSize, string> = {
    lg: 'size-5',
    md: 'size-4',
    sm: 'size-3.5',
  };
  return (
    <svg
      className={cn('animate-spin', spinnerSizes[size])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};

const XQButton = React.forwardRef<HTMLButtonElement, XQButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      iconLeft,
      iconRight,
      inverse = false,
      asChild = false,
      isLoading = false,
      loadingText,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';

    // Button is effectively disabled when loading
    const isDisabled = disabled || isLoading;

    // Determine if this is an icon-only button
    const isIconOnly = !children && !loadingText && (iconLeft || iconRight);
    const icon = iconLeft || iconRight;

    // Height classes based on size
    const heightClasses: Record<XQButtonSize, string> = {
      lg: 'xq-h-button-lg',
      md: 'xq-h-button-md',
      sm: 'xq-h-button-sm',
    };

    // Typography classes based on size
    const textClasses: Record<XQButtonSize, string> = {
      lg: 'xq-button-lg-text',
      md: 'xq-button-md-text',
      sm: 'xq-button-sm-text',
    };

    // Horizontal padding based on size (for non-icon-only buttons)
    const paddingClasses: Record<XQButtonSize, string> = {
      lg: 'px-10',
      md: 'px-8',
      sm: 'px-5',
    };

    // Icon-only uses aspect-square to ensure circular shape
    const iconOnlyClasses = 'aspect-square p-0';

    // Icon size classes
    const iconSizeClasses: Record<XQButtonSize, string> = {
      lg: '[&_svg]:size-6',
      md: '[&_svg]:size-5',
      sm: '[&_svg]:size-4',
    };

    const overlayBase =
      "relative overflow-hidden before:pointer-events-none before:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity hover:before:opacity-100 hover:before:bg-[var(--xq-btn-hover)] active:before:opacity-100 active:before:bg-[var(--xq-btn-press)]";

    // Variant styles - base backgrounds and text colors
    const getVariantClasses = () => {
      if (isDisabled) {
        switch (variant) {
          case 'brand':
            return cn(
              inverse ? 'bg-[var(--xq-state-disabled-inverse)]' : 'bg-[var(--xq-state-disabled)]',
              inverse ? 'xq-text-disabled-inverse' : 'xq-text-disabled',
              'cursor-not-allowed',
            );
          case 'primary':
            return cn(
              inverse
                ? cn('xq-bg-primary', overlayBase, 'before:bg-[var(--xq-state-disabled)]', 'before:opacity-100')
                : 'bg-[var(--xq-state-disabled)]',
              'xq-text-disabled',
              'cursor-not-allowed',
            );
          case 'secondary':
            return cn(
              inverse ? 'bg-[var(--xq-state-disabled-inverse)]' : 'bg-[var(--xq-state-disabled)]',
              'border-solid xq-stroke-base',
              inverse ? 'xq-border-disabled-inverse' : 'xq-border-disabled',
              inverse ? 'xq-text-disabled-inverse' : 'xq-text-disabled',
              'cursor-not-allowed',
            );
          case 'tertiary':
            return cn(
              inverse ? 'bg-[var(--xq-state-disabled-inverse)]' : 'bg-[var(--xq-state-disabled)]',
              inverse ? 'xq-text-disabled-inverse' : 'xq-text-disabled',
              'cursor-not-allowed',
            );
          default:
            return '';
        }
      }

      switch (variant) {
        case 'brand':
          return cn(
            'xq-bg-brand',
            'xq-text-primary', // Dark text on green
            overlayBase,
          );
        case 'primary':
          return cn(
            inverse ? 'xq-bg-primary' : 'xq-bg-primary-inverse',
            inverse ? 'xq-text-primary' : 'xq-text-primary-inverse',
            overlayBase,
          );
        case 'secondary':
          return cn(
            'bg-transparent',
            'border-solid xq-stroke-base',
            inverse ? 'xq-border-alpha-inverse' : 'xq-border-alpha',
            inverse ? 'xq-text-primary-inverse' : 'xq-text-primary',
            inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]',
            inverse ? 'active:bg-[var(--xq-state-press-inverse)]' : 'active:bg-[var(--xq-state-press)]',
          );
        case 'tertiary':
          return cn(
            'bg-transparent',
            inverse ? 'xq-text-primary-inverse' : 'xq-text-primary',
            inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]',
            inverse ? 'active:bg-[var(--xq-state-press-inverse)]' : 'active:bg-[var(--xq-state-press)]',
          );
        default:
          return '';
      }
    };

    // Focus state classes
    const focusClasses = inverse ? 'xq-state-focus-inverse' : 'xq-state-focus';

    // Overlay hover/press CSS custom properties for brand/primary variants
    const getOverlayStyle = (): React.CSSProperties | undefined => {
      if (isDisabled) return undefined;
      if (variant === 'brand') {
        return {
          '--xq-btn-hover': inverse ? 'var(--xq-state-hover-inverse)' : 'var(--xq-state-hover)',
          '--xq-btn-press': inverse ? 'var(--xq-state-press-inverse)' : 'var(--xq-state-press)',
        } as React.CSSProperties;
      }
      if (variant === 'primary') {
        return {
          '--xq-btn-hover': inverse ? 'var(--xq-state-hover)' : 'var(--xq-state-hover-inverse)',
          '--xq-btn-press': inverse ? 'var(--xq-state-press)' : 'var(--xq-state-press-inverse)',
        } as React.CSSProperties;
      }
      return undefined;
    };

    // Build the content - when asChild, we need to pass a single child to Slot
    // that can receive the merged props, not a Fragment
    let content: React.ReactNode;

    // Loading state content
    if (isLoading) {
      if (isIconOnly) {
        content = <LoadingSpinner size={size} />;
      } else {
        content = (
          <>
            <LoadingSpinner size={size} />
            {loadingText || children}
          </>
        );
      }
    } else if (isIconOnly) {
      content = icon;
    } else if (asChild && React.isValidElement<{ children?: React.ReactNode }>(children)) {
      // When asChild, children is already the element (e.g., Link) that will receive props
      // We need to clone it and inject our icons as part of its children
      const childElement = children;
      content = React.cloneElement(childElement, {
        children: (
          <>
            {iconLeft}
            {childElement.props.children}
            {iconRight}
          </>
        ),
      });
    } else if (asChild) {
      content = children;
    } else {
      content = (
        <>
          {iconLeft}
          {children}
          {iconRight}
        </>
      );
    }

    return (
      <Comp
        ref={ref}
        disabled={asChild ? undefined : isDisabled}
        aria-disabled={asChild && isDisabled ? true : undefined}
        aria-busy={isLoading ? true : undefined}
        style={getOverlayStyle()}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center cursor-pointer',
          'xq-rounded-button',
          'xq-transition-fast',
          'transition-all',
          'whitespace-nowrap',
          'select-none',
          // Focus visible styles
          focusClasses,
          'outline-none',
          // Height based on size
          heightClasses[size],
          // Typography
          textClasses[size],
          // Icon sizing
          iconSizeClasses[size],
          '[&_svg]:shrink-0',
          // Width/padding - circular if icon-only, else padded
          isIconOnly ? iconOnlyClasses : paddingClasses[size],
          // Gap between icon and text
          !isIconOnly && (iconLeft || iconRight) && 'gap-2',
          // Variant-specific styles
          getVariantClasses(),
          // Custom className
          className,
        )}
        {...props}
      >
        {content}
      </Comp>
    );
  },
);

XQButton.displayName = 'XQButton';

export { XQButton };
