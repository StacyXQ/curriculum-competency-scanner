'use client';

import { useCallback } from 'react';
import { useAnimatedIndicatorAuto } from '../../hooks/useAnimatedIndicator';
import { cn } from '../../utils';
import { getTabFocusClasses, useTabKeyboardNavigation } from './shared';

export type XQSegmentedControlSize = 'lg' | 'md' | 'sm';

export interface XQSegmentedControlProps {
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  size?: XQSegmentedControlSize;
  inverse?: boolean;
  /** Accessible label for the radiogroup */
  'aria-label'?: string;
  className?: string;
}

/**
 * XQ Segmented Control Component
 *
 * A segmented control for switching between views or options.
 *
 * @example
 * ```tsx
 * <XQSegmentedControl
 *   options={[{ id: 'list', label: 'List' }, { id: 'grid', label: 'Grid' }]}
 *   value="list"
 *   onChange={(id) => setView(id)}
 *   aria-label="View mode"
 * />
 * ```
 */
export function XQSegmentedControl({
  options,
  value,
  onChange,
  size = 'lg',
  inverse = false,
  'aria-label': ariaLabel = 'Segmented control',
  className,
}: XQSegmentedControlProps) {
  const { setTabRef, handleKeyDown } = useTabKeyboardNavigation(options, value, onChange);

  const { containerRef, indicatorRef, registerTab } = useAnimatedIndicatorAuto(value, {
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

  const containerHeightClasses: Record<XQSegmentedControlSize, string> = {
    lg: 'h-[var(--xq-density-segment-lg)]',
    md: 'h-[var(--xq-density-segment-md)]',
    sm: 'h-[var(--xq-density-segment-sm)]',
  };

  const tabHeightClasses: Record<XQSegmentedControlSize, string> = {
    lg: 'h-[48px]',
    md: 'h-[40px]',
    sm: 'h-[32px]',
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative inline-flex items-center p-1.5',
        'rounded-[var(--xq-radius-segment)]',
        containerHeightClasses[size],
        inverse ? 'bg-[var(--xq-bg-primary-inverse)]' : 'bg-[var(--xq-bg-primary)]',
        className,
      )}
      role="radiogroup"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={indicatorRef}
        className={cn(
          'absolute top-0 left-0 rounded-[var(--xq-radius-button)]',
          'pointer-events-none',
          inverse ? 'bg-[var(--xq-state-active-inverse)]' : 'bg-[var(--xq-state-active)]',
        )}
        aria-hidden="true"
      />

      {options.map((option) => {
        const isActive = option.id === value;

        return (
          <button
            key={option.id}
            ref={(el) => setRef(option.id, el)}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.id)}
            className={cn(
              'relative z-10 inline-flex items-center justify-center px-3',
              'rounded-[var(--xq-radius-button)]',
              tabHeightClasses[size],
              size === 'lg' && 'text-[16px] font-medium leading-[1.48]',
              size === 'md' && 'text-[14px] font-normal leading-[1.48]',
              size === 'sm' && 'text-[14px] font-medium leading-[1.48]',
              '[font-family:var(--xq-font-body)]',
              'transition-colors duration-200 ease-out',
              'outline-none',
              getTabFocusClasses(inverse),
              isActive
                ? 'xq-text-primary-inverse'
                : cn(
                    inverse ? 'xq-text-secondary-inverse' : 'xq-text-secondary',
                    inverse ? 'hover:xq-text-primary-inverse' : 'hover:xq-text-primary',
                  ),
            )}
          >
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
