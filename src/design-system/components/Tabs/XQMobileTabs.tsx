'use client';

import { type ReactNode, forwardRef, useId } from 'react';
import { cn } from '../../utils';
import { getTabFocusClasses, useTabKeyboardNavigation } from './shared';

/* ==========================================================================
   XQ MOBILE TAB (Individual Item)
   ========================================================================== */

export interface XQMobileTabItem {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface XQMobileTabProps {
  /** Tab label */
  children: ReactNode;
  /** Icon displayed above the label */
  icon: ReactNode;
  /** Whether the tab is currently selected */
  selected?: boolean;
  /** Inverse color scheme for dark backgrounds */
  inverse?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
  /** Disabled state */
  disabled?: boolean;
  /** ID for accessibility */
  id?: string;
}

/**
 * XQ Mobile Tab Component
 *
 * Mobile tab with vertical icon + label layout.
 *
 * @example
 * ```tsx
 * <XQMobileTab icon={<IconHome />} selected>Home</XQMobileTab>
 * ```
 */
export const XQMobileTab = forwardRef<HTMLButtonElement, XQMobileTabProps>(function XQMobileTab(
  { children, icon, selected = false, inverse = false, onClick, className, disabled = false, id },
  ref,
) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex flex-col items-center justify-center gap-1',
        'px-2 py-1',
        'h-[var(--xq-density-mtabs-lg)]',
        'rounded-[var(--xq-radius-sidenav)]',
        'text-[12px] font-normal leading-[1.48] tracking-[-0.01em]',
        '[font-family:var(--xq-font-body)]',
        '[&_svg]:size-6',
        selected ? (inverse ? 'bg-[var(--xq-bg-tertiary-inverse)]' : 'bg-[var(--xq-bg-tertiary)]') : 'bg-transparent',
        selected
          ? inverse
            ? 'xq-text-primary-inverse'
            : 'xq-text-primary'
          : inverse
            ? 'xq-text-secondary-inverse'
            : 'xq-text-secondary',
        'transition-all duration-150 ease-out',
        'outline-none',
        getTabFocusClasses(inverse),
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className,
      )}
    >
      <span className="inline-flex items-center justify-center">{icon}</span>
      <span className="text-center">{children}</span>
    </button>
  );
});

/* ==========================================================================
   XQ MOBILE TABS (Group Container)
   ========================================================================== */

export interface XQMobileTabsProps {
  tabs: XQMobileTabItem[];
  /**
   * Active tab ID (controlled).
   * @deprecated Use `value` instead for React convention consistency.
   */
  activeTab?: string;
  /** Active tab ID (controlled). Preferred over `activeTab`. */
  value?: string;
  /**
   * Callback when active tab changes.
   * @deprecated Use `onChange` instead for React convention consistency.
   */
  onTabChange?: (id: string) => void;
  /** Callback when active tab changes. Preferred over `onTabChange`. */
  onChange?: (id: string) => void;
  inverse?: boolean;
  /** Accessible label for the tablist */
  'aria-label'?: string;
  className?: string;
}

/**
 * XQ Mobile Tabs Component
 *
 * Mobile tab group with vertical icon + label layout.
 *
 * @example
 * ```tsx
 * <XQMobileTabs
 *   tabs={[
 *     { id: 'home', label: 'Home', icon: <IconHome /> },
 *     { id: 'search', label: 'Search', icon: <IconSearch /> },
 *   ]}
 *   value="home"
 *   onChange={(id) => setActiveTab(id)}
 *   aria-label="Navigation"
 * />
 * ```
 */
export function XQMobileTabs({
  tabs,
  activeTab: activeTabProp,
  value: valueProp,
  onTabChange: onTabChangeProp,
  onChange: onChangeProp,
  inverse = false,
  'aria-label': ariaLabel,
  className,
}: XQMobileTabsProps) {
  const activeTab = valueProp ?? activeTabProp ?? '';
  const onTabChange = onChangeProp ?? onTabChangeProp ?? (() => {});

  const { setTabRef, handleKeyDown } = useTabKeyboardNavigation(tabs, activeTab, onTabChange);
  const baseId = useId();

  return (
    <div
      className={cn('inline-flex items-center gap-1', className)}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const tabId = `${baseId}-tab-${tab.id}`;

        return (
          <XQMobileTab
            key={tab.id}
            ref={(el: HTMLButtonElement | null) => setTabRef(tab.id, el)}
            id={tabId}
            icon={tab.icon}
            selected={isActive}
            inverse={inverse}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </XQMobileTab>
        );
      })}
    </div>
  );
}
