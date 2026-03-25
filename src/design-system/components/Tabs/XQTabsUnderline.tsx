'use client';

import { useId } from 'react';
import { cn } from '../../utils';
import { XQTab } from './XQTab';
import { type TabItem, type XQTabSize, useTabKeyboardNavigation } from './shared';

export type XQTabsUnderlineSize = 'lg' | 'sm';

export interface XQTabsUnderlineProps {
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
  size?: XQTabsUnderlineSize;
  inverse?: boolean;
  /** Use brand green for active tab indicator instead of black */
  activeBrand?: boolean;
  /** Optional prefix for aria-controls */
  panelIdPrefix?: string;
  /** Accessible label for the tablist */
  'aria-label'?: string;
  className?: string;
}

/**
 * XQ Tabs Underline Component
 *
 * Underline-style tabs with active indicator line.
 *
 * @example
 * ```tsx
 * <XQTabsUnderline
 *   tabs={[{ id: 'tab1', label: 'Overview' }, { id: 'tab2', label: 'Details' }]}
 *   value="tab1"
 *   onChange={(id) => setActiveTab(id)}
 *   aria-label="Content sections"
 * />
 * ```
 */
export function XQTabsUnderline({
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
}: XQTabsUnderlineProps) {
  const activeTab = valueProp ?? activeTabProp ?? '';
  const onTabChange = onChangeProp ?? onTabChangeProp ?? (() => {});

  const { setTabRef, handleKeyDown } = useTabKeyboardNavigation(tabs, activeTab, onTabChange);
  const baseId = useId();

  return (
    <div
      className={cn('inline-flex items-center', className)}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const tabId = `${baseId}-tab-${tab.id}`;
        const panelId = panelIdPrefix ? `${panelIdPrefix}-${tab.id}` : undefined;

        return (
          <XQTab
            key={tab.id}
            ref={(el: HTMLButtonElement | null) => setTabRef(tab.id, el)}
            id={tabId}
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab.id)}
            selected={isActive && !activeBrand}
            selectedBrand={isActive && activeBrand}
            size={size as XQTabSize}
            tabStyle="underline"
            inverse={inverse}
            iconLeft={tab.icon}
          >
            {tab.label}
          </XQTab>
        );
      })}
    </div>
  );
}
