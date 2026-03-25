'use client';

import { type ReactNode, forwardRef } from 'react';
import { useAnimatedIndicatorAuto } from '../hooks/useAnimatedIndicator';
import { cn } from '../utils';

/* ==========================================================================
   TYPES
   ========================================================================== */

export type XQSideNavItemType = 'horizontal' | 'vertical';
export type XQSideNavItemState = 'default' | 'hover' | 'active' | 'active-brand';

export interface XQSideNavItemProps {
  /** Label text for the nav item */
  children: ReactNode;
  /** Nav item type - horizontal (pill with label) or vertical (icon with label below) */
  type?: XQSideNavItemType;
  /** Icon displayed before the label (horizontal) or above (vertical) */
  iconLeft?: ReactNode;
  /** Icon displayed after the label (horizontal only, typically a chevron) */
  iconRight?: ReactNode;
  /** Optional notification count badge */
  badge?: number;
  /** Whether the nav item is currently active/selected */
  active?: boolean;
  /** Whether to use brand green for active state instead of black */
  activeBrand?: boolean;
  /** Custom color for active state (CSS color value). Overrides activeBrand when provided. */
  activeColor?: string;
  /** Text color when active with custom activeColor (defaults to white) */
  activeTextColor?: string;
  /** Inverse color scheme for dark backgrounds */
  inverse?: boolean;
  /** Allow label to wrap to multiple lines instead of truncating (horizontal only) */
  multiline?: boolean;
  /** Whether the nav item is disabled */
  disabled?: boolean;
  /** Click handler for button-based navigation */
  onClick?: () => void;
  /** URL for link-based navigation (renders as anchor tag) */
  href?: string;
  /** Width override (default: 180px for horizontal, 72px for vertical) */
  width?: number | string;
  /** Additional CSS classes */
  className?: string;
}

/* ==========================================================================
   SHARED RENDERING HELPERS
   ========================================================================== */

interface SideNavRenderConfig {
  type: XQSideNavItemType;
  isActive: boolean;
  activeBrand: boolean;
  activeColor?: string;
  activeTextColor?: string;
  inverse: boolean;
  multiline: boolean;
  disabled: boolean;
  width?: number | string;
}

function getSideNavTextColor(config: SideNavRenderConfig): string {
  const { isActive, activeTextColor, activeColor, activeBrand, inverse } = config;
  if (isActive && activeTextColor) return '';
  if (isActive && activeColor) return 'text-white';
  if (activeBrand && isActive) return 'text-[var(--xq-content-fixed-primary)]';
  if (isActive) return inverse ? 'xq-text-primary' : 'xq-text-primary-inverse';
  return inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary';
}

function getSideNavTextStyle(config: SideNavRenderConfig): React.CSSProperties | undefined {
  if (config.isActive && config.activeTextColor) return { color: config.activeTextColor };
  return undefined;
}

function getSideNavBackground(config: SideNavRenderConfig): string {
  const { isActive, activeColor, activeBrand, inverse } = config;
  if (!isActive) return 'bg-transparent';
  if (activeColor) return '';
  if (activeBrand) return inverse ? 'bg-[var(--xq-state-active-brand-inverse)]' : 'bg-[var(--xq-state-active-brand)]';
  return inverse ? 'bg-[var(--xq-bg-primary)]' : 'bg-[var(--xq-bg-primary-inverse)]';
}

function getSideNavBackgroundStyle(config: SideNavRenderConfig): React.CSSProperties | undefined {
  if (config.isActive && config.activeColor) return { backgroundColor: config.activeColor };
  return undefined;
}

function getSideNavHoverBg(config: SideNavRenderConfig): string {
  if (config.isActive || config.disabled) return '';
  return config.inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]';
}

function getHorizontalLayoutClasses(config: SideNavRenderConfig): string {
  const widthClass = config.width !== undefined ? '' : 'w-[180px]';

  return cn(
    'flex items-center justify-start gap-3',
    widthClass,
    config.multiline ? 'min-h-[var(--xq-density-sidenav-md)] py-2' : 'h-[var(--xq-density-sidenav-md)]',
    'px-3',
    'rounded-[var(--xq-radius-sidenav)]',
    'text-[14px] font-medium leading-[1.48] tracking-[-0.01em]',
    '[font-family:var(--xq-font-body)]',
  );
}

function getVerticalLayoutClasses(config: SideNavRenderConfig): string {
  const widthClass = config.width !== undefined ? '' : 'w-[72px]';

  return cn(
    'flex flex-col items-center justify-center gap-1',
    widthClass,
    'text-[12px] font-normal leading-[1.48] tracking-[-0.01em]',
    '[font-family:var(--xq-font-body)]',
  );
}

function getBaseClasses(config: SideNavRenderConfig): string {
  const isHorizontal = config.type === 'horizontal';
  return cn(
    isHorizontal ? getHorizontalLayoutClasses(config) : getVerticalLayoutClasses(config),
    getSideNavTextColor(config),
    !config.disabled && 'cursor-pointer',
    getSideNavHoverBg(config),
    'transition-all duration-150 ease-out',
    'focus:outline-none',
    config.inverse
      ? 'focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--xq-bg-primary-inverse)]'
      : 'focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)] focus-visible:ring-offset-2',
    config.disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
  );
}

function getWidthStyle(config: SideNavRenderConfig): React.CSSProperties | undefined {
  if (config.width === undefined) return undefined;
  return { width: typeof config.width === 'number' ? `${config.width}px` : config.width };
}

function HorizontalContent({
  iconLeft,
  iconRight,
  badge,
  multiline,
  children,
}: {
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  badge?: number;
  multiline: boolean;
  children: ReactNode;
}) {
  const hasRightContent = iconRight || typeof badge === 'number';

  return (
    <>
      {iconLeft && <span className="inline-flex items-center justify-center shrink-0 [&_svg]:size-6">{iconLeft}</span>}
      <span className={cn('flex-1 text-left', multiline ? 'line-clamp-2' : 'truncate')}>{children}</span>
      {hasRightContent && (
        <span className="flex items-center gap-2 shrink-0">
          {typeof badge === 'number' && (
            <span
              className={cn(
                'inline-flex items-center justify-center',
                'min-w-[32px] h-8 px-3 py-1',
                'rounded-full',
                'bg-[var(--xq-bg-brand)]',
                'text-[var(--xq-content-fixed-primary)]',
                'text-[18px] font-medium leading-none tracking-[-0.01em]',
              )}
            >
              {badge > 99 ? '99+' : badge}
            </span>
          )}
          {iconRight && (
            <span className="inline-flex items-center justify-center shrink-0 [&_svg]:size-6">{iconRight}</span>
          )}
        </span>
      )}
    </>
  );
}

function VerticalContent({
  icon,
  bgClass,
  children,
}: {
  icon?: ReactNode;
  bgClass?: string;
  children: ReactNode;
}) {
  return (
    <>
      <span
        className={cn(
          'inline-flex items-center justify-center',
          'w-full h-[48px] py-2',
          'rounded-[var(--xq-radius-sidenav)]',
          '[&_svg]:size-6',
          bgClass,
        )}
      >
        {icon}
      </span>
      <span className="text-center">{children}</span>
    </>
  );
}

/* ==========================================================================
   STANDALONE SIDE NAV ITEM
   ========================================================================== */

/**
 * XQ Design System SideNavItem Component
 *
 * @example
 * ```tsx
 * <XQSideNavItem iconLeft={<IconUser size={24} />} onClick={() => {}}>
 *   Profile
 * </XQSideNavItem>
 *
 * <XQSideNavItem active activeBrand onClick={() => {}}>
 *   Active Brand
 * </XQSideNavItem>
 *
 * <XQSideNavItem type="vertical" iconLeft={<IconHome size={24} />}>
 *   Home
 * </XQSideNavItem>
 *
 * <XQSideNavItem width={240} iconLeft={<IconUser />} onClick={() => {}}>
 *   Wider nav
 * </XQSideNavItem>
 * ```
 */
export const XQSideNavItem = forwardRef<HTMLElement, XQSideNavItemProps>(function XQSideNavItem(
  {
    children,
    type = 'horizontal',
    iconLeft,
    iconRight,
    badge,
    active = false,
    activeBrand = false,
    activeColor,
    activeTextColor,
    inverse = false,
    multiline = false,
    disabled = false,
    onClick,
    href,
    width,
    className,
  },
  ref,
) {
  const isHorizontal = type === 'horizontal';
  const isActive = active || activeBrand || !!activeColor;

  const config: SideNavRenderConfig = {
    type,
    isActive,
    activeBrand,
    activeColor,
    activeTextColor,
    inverse,
    multiline,
    disabled,
    width,
  };

  const wrapperClasses = cn(getBaseClasses(config), isHorizontal && getSideNavBackground(config), className);

  const wrapperStyle: React.CSSProperties = {
    ...getSideNavBackgroundStyle(config),
    ...getSideNavTextStyle(config),
    ...getWidthStyle(config),
  };

  const content = isHorizontal ? (
    <HorizontalContent iconLeft={iconLeft} iconRight={iconRight} badge={badge} multiline={multiline}>
      {children}
    </HorizontalContent>
  ) : (
    <VerticalContent icon={iconLeft} bgClass={!isHorizontal ? getSideNavBackground(config) : undefined}>
      {children}
    </VerticalContent>
  );

  if (href && !disabled) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={wrapperClasses}
        style={wrapperStyle}
        aria-current={isActive ? 'page' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={wrapperClasses}
      style={wrapperStyle}
    >
      {content}
    </button>
  );
});

/* ==========================================================================
   SIDE NAV CONTAINER WITH ANIMATED INDICATOR
   ========================================================================== */

export interface XQSideNavItemData {
  id: string;
  label: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
  badge?: number;
  disabled?: boolean;
  href?: string;
}

export interface XQSideNavProps {
  /** Array of navigation items */
  items: XQSideNavItemData[];
  /** Currently active item ID (controlled) */
  value: string;
  /** Callback when active item changes */
  onValueChange?: (value: string) => void;
  /** Nav layout type */
  type?: XQSideNavItemType;
  /** Whether to use brand green for active state */
  activeBrand?: boolean;
  /** Custom color for active state */
  activeColor?: string;
  /** Text color when active with custom activeColor */
  activeTextColor?: string;
  /** Inverse color scheme */
  inverse?: boolean;
  /** Allow labels to wrap */
  multiline?: boolean;
  /** Width override for each nav item */
  width?: number | string;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Internal nav item for use within XQSideNav.
 * Renders without its own background - the animated indicator provides it.
 */
function XQSideNavItemInternal({
  item,
  config,
  isActive,
  onClick,
  registerRef,
}: {
  item: XQSideNavItemData;
  config: SideNavRenderConfig;
  isActive: boolean;
  onClick: () => void;
  registerRef: (el: HTMLElement | null) => void;
}) {
  const isHorizontal = config.type === 'horizontal';

  const itemConfig: SideNavRenderConfig = {
    ...config,
    isActive,
    disabled: item.disabled ?? false,
  };

  const baseClasses = cn(getBaseClasses(itemConfig), isHorizontal && 'relative z-10');

  const content = isHorizontal ? (
    <HorizontalContent iconLeft={item.icon} iconRight={item.iconRight} badge={item.badge} multiline={config.multiline}>
      {item.label}
    </HorizontalContent>
  ) : (
    <VerticalContent icon={item.icon}>
      <span className="relative z-10">{item.label}</span>
    </VerticalContent>
  );

  const style: React.CSSProperties = {
    ...getSideNavTextStyle(itemConfig),
    ...getWidthStyle(itemConfig),
  };

  if (item.href && !item.disabled) {
    return (
      <a
        ref={registerRef}
        href={item.href}
        className={baseClasses}
        style={style}
        aria-current={isActive ? 'page' : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={registerRef}
      type="button"
      onClick={onClick}
      disabled={item.disabled}
      className={baseClasses}
      style={style}
    >
      {content}
    </button>
  );
}

/**
 * XQ Design System SideNav Container Component
 *
 * A container for navigation items with an animated sliding indicator.
 *
 * @example
 * ```tsx
 * <XQSideNav
 *   items={[
 *     { id: 'home', label: 'Home', icon: <IconHome size={24} /> },
 *     { id: 'profile', label: 'Profile', icon: <IconUser size={24} /> },
 *   ]}
 *   value={activeNav}
 *   onValueChange={setActiveNav}
 * />
 *
 * <XQSideNav items={navItems} value={activeNav} onValueChange={setActiveNav} width={240} />
 * ```
 */
export function XQSideNav({
  items,
  value,
  onValueChange,
  type = 'horizontal',
  activeBrand = false,
  activeColor,
  activeTextColor,
  inverse = false,
  multiline = false,
  width,
  className,
}: XQSideNavProps) {
  const isHorizontal = type === 'horizontal';

  const { containerRef, indicatorRef, registerTab } = useAnimatedIndicatorAuto(value, {
    duration: 0.25,
    ease: 'power2.out',
  });

  const config: SideNavRenderConfig = {
    type,
    isActive: false,
    activeBrand,
    activeColor,
    activeTextColor,
    inverse,
    multiline,
    disabled: false,
    width,
  };

  const getIndicatorBg = () => {
    if (activeColor) return '';
    if (activeBrand) return inverse ? 'bg-[var(--xq-state-active-brand-inverse)]' : 'bg-[var(--xq-state-active-brand)]';
    return inverse ? 'bg-[var(--xq-bg-primary)]' : 'bg-[var(--xq-bg-primary-inverse)]';
  };

  const getIndicatorStyle = (): React.CSSProperties | undefined => {
    if (activeColor) return { backgroundColor: activeColor };
    return undefined;
  };

  return (
    <nav
      ref={containerRef}
      className={cn('relative', isHorizontal ? 'flex flex-col gap-1' : 'flex flex-row gap-2', className)}
    >
      <div
        ref={indicatorRef}
        className={cn(
          'absolute top-0 left-0',
          'rounded-[var(--xq-radius-sidenav)]',
          'transition-colors duration-150',
          getIndicatorBg(),
        )}
        style={getIndicatorStyle()}
        aria-hidden="true"
      />

      {items.map((item) => (
        <XQSideNavItemInternal
          key={item.id}
          item={item}
          config={config}
          isActive={value === item.id}
          onClick={() => {
            if (!item.disabled && onValueChange) {
              onValueChange(item.id);
            }
          }}
          registerRef={(el) => registerTab(item.id, el)}
        />
      ))}
    </nav>
  );
}
