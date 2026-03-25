'use client';

import { type ReactNode, forwardRef, useCallback, useRef } from 'react';
import { cn } from '../utils';

export interface XQMenuProps {
  /** Menu content (typically XQMenuRow items) */
  children: ReactNode;
  /** Width of the menu */
  width?: number | string;
  /** Inverse color scheme for dark backgrounds */
  inverse?: boolean;
  /** Accessible label for the menu (recommended for screen readers) */
  'aria-label'?: string;
  /** Additional className */
  className?: string;
}

/**
 * XQ Design System Menu Container Component
 *
 * A dropdown menu container with WAI-ARIA keyboard navigation.
 * Use with XQMenuRow components as children.
 *
 * Keyboard navigation:
 * - ArrowDown / ArrowUp: Move focus between items
 * - Home: Focus first item
 * - End: Focus last item
 *
 * @example
 * ```tsx
 * <XQMenu aria-label="File actions">
 *   <XQMenuRow iconLeft={<IconFile />} showChevron>Edit name</XQMenuRow>
 *   <XQMenuRow iconLeft={<IconUpload />} showChevron>Upload</XQMenuRow>
 * </XQMenu>
 * ```
 */
export const XQMenu = forwardRef<HTMLDivElement, XQMenuProps>(function XQMenu(
  { children, width = 240, inverse = false, 'aria-label': ariaLabel, className },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);

  const getFocusableItems = useCallback((): HTMLElement[] => {
    const container = containerRef.current;
    if (!container) return [];
    return Array.from(
      container.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])',
      ),
    );
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const items = getFocusableItems();
      if (items.length === 0) return;

      const currentIndex = items.indexOf(document.activeElement as HTMLElement);

      let nextIndex: number | undefined;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
          break;
        case 'ArrowUp':
          e.preventDefault();
          nextIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
          break;
        case 'Home':
          e.preventDefault();
          nextIndex = 0;
          break;
        case 'End':
          e.preventDefault();
          nextIndex = items.length - 1;
          break;
        default:
          return;
      }

      if (nextIndex !== undefined) {
        items[nextIndex]?.focus();
      }
    },
    [getFocusableItems],
  );

  return (
    <div
      ref={(node) => {
        (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      role="menu"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={cn(
        'flex flex-col items-start',
        'p-2',
        'border border-solid',
        inverse ? 'border-[var(--xq-line-alpha-inverse)]' : 'border-[var(--xq-line-alpha)]',
        inverse ? 'bg-[var(--xq-bg-primary-inverse)]' : 'bg-[var(--xq-bg-primary)]',
        'shadow-[0px_4px_12px_var(--xq-shadow-medium)]',
        className,
      )}
      style={{ width: typeof width === 'number' ? `${width}px` : width }}
    >
      {children}
    </div>
  );
});
