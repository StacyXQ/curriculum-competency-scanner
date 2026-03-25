import { type ReactNode, useCallback, useRef } from 'react';

/* ==========================================================================
   SHARED TYPES
   ========================================================================== */

export interface XQTabItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

/** @deprecated Use XQTabItem instead */
export type TabItem = XQTabItem;

export type XQTabSize = 'lg' | 'md' | 'sm';

/* ==========================================================================
   SHARED CONSTANTS
   ========================================================================== */

/** Height classes for pill tabs per Figma density tokens */
export const PILL_HEIGHT_CLASSES: Record<XQTabSize, string> = {
  lg: 'h-[var(--xq-density-tab-pill-lg)]',
  md: 'h-[var(--xq-density-tab-pill-md)]',
  sm: 'h-[var(--xq-density-tab-pill-sm)]',
};

/** Typography per Figma specs */
export const TAB_TYPOGRAPHY_CLASSES: Record<XQTabSize, string> = {
  lg: 'text-[16px] font-medium leading-[1.48]',
  md: 'text-[14px] font-normal leading-[1.48]',
  sm: 'text-[14px] font-medium leading-[1.48]',
};

/** Icon sizing per tab size */
export const TAB_ICON_SIZE_CLASSES: Record<XQTabSize, string> = {
  lg: '[&_svg]:size-6',
  md: '[&_svg]:size-5',
  sm: '[&_svg]:size-5',
};

/** Focus ring classes */
export function getTabFocusClasses(inverse: boolean): string {
  return inverse
    ? 'focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-1'
    : 'focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)] focus-visible:ring-offset-1';
}

/* ==========================================================================
   SHARED KEYBOARD NAVIGATION HOOK
   ========================================================================== */

export function useTabKeyboardNavigation(tabs: { id: string }[], activeTab: string, onTabChange: (id: string) => void) {
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const setTabRef = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) {
      tabRefs.current.set(id, el);
    } else {
      tabRefs.current.delete(id);
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const currentIndex = tabs.findIndex((t) => t.id === activeTab);
      let newIndex = currentIndex;

      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          newIndex = currentIndex <= 0 ? tabs.length - 1 : currentIndex - 1;
          break;
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          newIndex = currentIndex >= tabs.length - 1 ? 0 : currentIndex + 1;
          break;
        case 'Home':
          e.preventDefault();
          newIndex = 0;
          break;
        case 'End':
          e.preventDefault();
          newIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      const newTab = tabs[newIndex];
      if (newTab) {
        onTabChange(newTab.id);
        tabRefs.current.get(newTab.id)?.focus();
      }
    },
    [tabs, activeTab, onTabChange],
  );

  return { setTabRef, handleKeyDown };
}
