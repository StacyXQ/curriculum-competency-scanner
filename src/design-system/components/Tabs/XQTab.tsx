'use client';

import { type ReactNode, forwardRef } from 'react';
import { cn } from '../../utils';
import {
  PILL_HEIGHT_CLASSES,
  TAB_ICON_SIZE_CLASSES,
  TAB_TYPOGRAPHY_CLASSES,
  type XQTabSize,
  getTabFocusClasses,
} from './shared';

export type XQTabStyle = 'pill' | 'underline';
export type XQTabState = 'default' | 'hover' | 'selected' | 'selected-brand';

export interface XQTabProps {
  /** Tab label */
  children: ReactNode;
  /** Whether the tab is currently selected */
  selected?: boolean;
  /** Use brand green for selected state instead of black */
  selectedBrand?: boolean;
  /** Tab size */
  size?: XQTabSize;
  /**
   * Tab visual style (pill or underline).
   * @deprecated Use `tabStyle` instead. The `style` prop name conflicts with React's built-in style prop.
   */
  style?: XQTabStyle;
  /** Tab visual style (pill or underline). Preferred over `style`. */
  tabStyle?: XQTabStyle;
  /** Inverse color scheme for dark backgrounds */
  inverse?: boolean;
  /** Icon displayed before the label */
  iconLeft?: ReactNode;
  /** Icon displayed after the label */
  iconRight?: ReactNode;
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
  /** Disabled state */
  disabled?: boolean;
  /** For accessibility - tab role props */
  id?: string;
  role?: 'tab';
  'aria-selected'?: boolean;
  'aria-controls'?: string;
  tabIndex?: number;
}

/**
 * XQ Tab Component
 *
 * Individual tab button that can be used standalone or within a tab group.
 *
 * @example
 * ```tsx
 * <XQTab selected>Overview</XQTab>
 * <XQTab selectedBrand>Active Brand</XQTab>
 * <XQTab tabStyle="underline" selected>Underline Tab</XQTab>
 * ```
 */
export const XQTab = forwardRef<HTMLButtonElement, XQTabProps>(function XQTab(
  {
    children,
    selected = false,
    selectedBrand = false,
    size = 'lg',
    style: styleProp,
    tabStyle: tabStyleProp,
    inverse = false,
    iconLeft,
    iconRight,
    onClick,
    className,
    disabled = false,
    ...props
  },
  ref,
) {
  // tabStyle takes precedence over deprecated style prop
  const resolvedStyle = tabStyleProp ?? styleProp ?? 'pill';

  const underlineHeightClasses: Record<XQTabSize, string> = {
    lg: 'h-[48px]',
    md: 'h-[40px]',
    sm: 'h-[40px]',
  };

  const paddingClasses: Record<XQTabStyle, string> = {
    pill: 'px-3',
    underline: 'px-0',
  };

  const isSelected = selected || selectedBrand;

  const getPillBackground = () => {
    if (!isSelected) return 'bg-transparent';
    if (selectedBrand) {
      return inverse ? 'bg-[var(--xq-state-active-brand-inverse)]' : 'bg-[var(--xq-state-active-brand)]';
    }
    return inverse ? 'bg-[var(--xq-state-active-inverse)]' : 'bg-[var(--xq-state-active)]';
  };

  const getTextColor = () => {
    if (selectedBrand && isSelected) return 'text-[var(--xq-content-fixed-primary)]';
    if (isSelected) return 'xq-text-primary-inverse';
    return inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary';
  };

  const getHoverClasses = () => {
    if (isSelected || disabled) return '';
    if (resolvedStyle === 'pill') {
      return inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]';
    }
    return inverse ? 'hover:border-[var(--xq-line-alpha-inverse)]' : 'hover:border-[var(--xq-line-primary)]';
  };

  const getUnderlineBorder = () => {
    if (resolvedStyle !== 'underline') return '';
    if (!isSelected) return 'border-b-2 border-transparent';
    if (selectedBrand) {
      return inverse ? 'border-b-2 border-[var(--xq-line-brand-inverse)]' : 'border-b-2 border-[var(--xq-line-brand)]';
    }
    return inverse
      ? 'border-b-2 border-[var(--xq-line-emphasis-inverse)]'
      : 'border-b-2 border-[var(--xq-line-emphasis)]';
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-1',
        '[font-family:var(--xq-font-body)]',
        resolvedStyle === 'pill' ? PILL_HEIGHT_CLASSES[size] : underlineHeightClasses[size],
        paddingClasses[resolvedStyle],
        resolvedStyle === 'pill' && 'rounded-[var(--xq-radius-button)]',
        TAB_TYPOGRAPHY_CLASSES[size],
        TAB_ICON_SIZE_CLASSES[size],
        '[&_svg]:shrink-0',
        resolvedStyle === 'pill' && getPillBackground(),
        getTextColor(),
        getUnderlineBorder(),
        getHoverClasses(),
        'transition-all duration-150 ease-out',
        'outline-none',
        getTabFocusClasses(inverse),
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className,
      )}
      {...props}
    >
      {iconLeft && <span className="inline-flex items-center justify-center">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="inline-flex items-center justify-center">{iconRight}</span>}
    </button>
  );
});
