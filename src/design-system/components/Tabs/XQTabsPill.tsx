'use client';

import { type ReactNode, forwardRef, useCallback, useId } from 'react';
import { useAnimatedIndicatorAuto } from '../../hooks/useAnimatedIndicator';
import { cn } from '../../utils';
import {
  PILL_HEIGHT_CLASSES,
  TAB_ICON_SIZE_CLASSES,
  TAB_TYPOGRAPHY_CLASSES,
  type TabItem,
  getTabFocusClasses,
  useTabKeyboardNavigation,
} from './shared';

export type XQTabsPillSize = 'lg' | 'md' | 'sm';

export interface XQTabsPillProps {
  tabs: TabItem[];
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
  size?: XQTabsPillSize;
  inverse?: boolean;
  /** Use brand green for active tab instead of black */
  activeBrand?: boolean;
  /** Optional prefix for aria-controls */
  panelIdPrefix?: string;
  /** Accessible label for the tablist */
  'aria-label'?: string;
  className?: string;
}

/**
 * XQ Tabs Pill Component
 *
 * Pill-style tabs with animated indicator.
 *
 * @example
 * ```tsx
 * <XQTabsPill
 *   tabs={[{ id: 'tab1', label: 'Overview' }, { id: 'tab2', label: 'Details' }]}
 *   value="tab1"
 *   onChange={(id) => setActiveTab(id)}
 *   aria-label="Content sections"
 * />
 * ```
 */
export function XQTabsPill({
  tabs,
  activeTab: activeTabProp,
  value: valueProp,
  onTabChange: onTabChangeProp,
  onChange: onChangeProp,
  size = 'lg',
  inverse = false,
  activeBrand = false,
  panelIdPrefix,
  'aria-label': ariaLabel,
  className,
}: XQTabsPillProps) {
  // Prefer new API, fall back to deprecated
  const activeTab = valueProp ?? activeTabProp ?? '';
  const onTabChange = onChangeProp ?? onTabChangeProp ?? (() => {});

  const { setTabRef, handleKeyDown } = useTabKeyboardNavigation(tabs, activeTab, onTabChange);
  const baseId = useId();

  const { containerRef, indicatorRef, registerTab } = useAnimatedIndicatorAuto(activeTab, {
    duration: 0.25,
    ease: 'power2.out',
  });

  const setRef = useCallback(
    (id: string, el: HTMLButtonElement | null) => {
      setTabRef(id, el);
      registerTab(id, el);
    },
    [setTabRef, registerTab],
  );

  const getIndicatorBg = () => {
    if (activeBrand) {
      return inverse ? 'bg-[var(--xq-state-active-brand-inverse)]' : 'bg-[var(--xq-state-active-brand)]';
    }
    return inverse ? 'bg-[var(--xq-state-active-inverse)]' : 'bg-[var(--xq-state-active)]';
  };

  return (
    <div
      ref={containerRef}
      className={cn('relative inline-flex items-center gap-1', className)}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={indicatorRef}
        className={cn(
          'absolute top-0 left-0 rounded-[var(--xq-radius-button)]',
          'pointer-events-none',
          getIndicatorBg(),
        )}
        aria-hidden="true"
      />

      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const tabId = `${baseId}-tab-${tab.id}`;
        const panelId = panelIdPrefix ? `${panelIdPrefix}-${tab.id}` : undefined;

        return (
          <XQTabPillItem
            key={tab.id}
            ref={(el: HTMLButtonElement | null) => setRef(tab.id, el)}
            id={tabId}
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab.id)}
            isActive={isActive}
            activeBrand={activeBrand}
            size={size}
            inverse={inverse}
            icon={tab.icon}
          >
            {tab.label}
          </XQTabPillItem>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   Internal pill tab item (background handled by animated indicator)
   ========================================================================== */

interface XQTabPillItemProps {
  children: ReactNode;
  isActive: boolean;
  activeBrand: boolean;
  size: XQTabsPillSize;
  inverse: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  id?: string;
  role?: 'tab';
  'aria-selected'?: boolean;
  'aria-controls'?: string;
  tabIndex?: number;
}

const XQTabPillItem = forwardRef<HTMLButtonElement, XQTabPillItemProps>(function XQTabPillItem(
  { children, isActive, activeBrand, size, inverse, icon, onClick, ...props },
  ref,
) {
  const getTextColor = () => {
    if (activeBrand && isActive) return 'text-[var(--xq-content-fixed-primary)]';
    if (isActive) return 'xq-text-primary-inverse';
    return inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary';
  };

  const getHoverClasses = () => {
    if (isActive) return '';
    return inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]';
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={cn(
        'relative z-10 inline-flex items-center justify-center gap-1 px-3',
        '[font-family:var(--xq-font-body)]',
        PILL_HEIGHT_CLASSES[size],
        'rounded-[var(--xq-radius-button)]',
        TAB_TYPOGRAPHY_CLASSES[size],
        TAB_ICON_SIZE_CLASSES[size],
        '[&_svg]:shrink-0',
        getTextColor(),
        getHoverClasses(),
        'transition-colors duration-200 ease-out',
        'outline-none',
        getTabFocusClasses(inverse),
      )}
      {...props}
    >
      {icon && <span className="inline-flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </button>
  );
});
