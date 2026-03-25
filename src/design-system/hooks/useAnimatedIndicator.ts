'use client';

import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';

export interface UseAnimatedIndicatorOptions {
  /** Duration of the animation in seconds */
  duration?: number;
  /** GSAP easing function */
  ease?: string;
  /** Whether to animate on initial render */
  animateInitial?: boolean;
}

export interface UseAnimatedIndicatorReturn {
  /** Ref to attach to the container element */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** Ref to attach to the indicator element */
  indicatorRef: React.RefObject<HTMLDivElement | null>;
  /** Function to register a tab element */
  registerTab: (id: string, element: HTMLElement | null) => void;
  /** Function to animate to a specific tab */
  animateTo: (id: string) => void;
}

/**
 * Hook for creating smooth animated indicators for tabs/segmented controls.
 * Uses GSAP for performant, spring-like animations.
 *
 * @example
 * ```tsx
 * const { containerRef, indicatorRef, registerTab, animateTo } = useAnimatedIndicator();
 *
 * useEffect(() => {
 *   animateTo(activeTab);
 * }, [activeTab, animateTo]);
 *
 * return (
 *   <div ref={containerRef} className="relative">
 *     <div ref={indicatorRef} className="absolute bg-black rounded-full" />
 *     {tabs.map(tab => (
 *       <button ref={el => registerTab(tab.id, el)} key={tab.id}>
 *         {tab.label}
 *       </button>
 *     ))}
 *   </div>
 * );
 * ```
 */
export function useAnimatedIndicator(options: UseAnimatedIndicatorOptions = {}): UseAnimatedIndicatorReturn {
  const { duration = 0.3, ease = 'power2.out', animateInitial = false } = options;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Map<string, HTMLElement>>(new Map());
  const hasAnimatedRef = useRef(false);

  const registerTab = useCallback((id: string, element: HTMLElement | null) => {
    if (element) {
      tabRefs.current.set(id, element);
    } else {
      tabRefs.current.delete(id);
    }
  }, []);

  const animateTo = useCallback(
    (id: string) => {
      const indicator = indicatorRef.current;
      const container = containerRef.current;
      const tab = tabRefs.current.get(id);

      if (!indicator || !container || !tab) return;

      const containerRect = container.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();

      // Calculate position relative to container (both x and y for flexibility)
      const x = tabRect.left - containerRect.left;
      const y = tabRect.top - containerRect.top;
      const width = tabRect.width;
      const height = tabRect.height;

      // Skip animation on initial render if animateInitial is false
      const shouldAnimate = animateInitial || hasAnimatedRef.current;
      hasAnimatedRef.current = true;

      if (shouldAnimate) {
        gsap.to(indicator, {
          x,
          y,
          width,
          height,
          duration,
          ease,
          overwrite: true,
        });
      } else {
        // Set initial position without animation
        gsap.set(indicator, { x, y, width, height });
      }
    },
    [duration, ease, animateInitial],
  );

  return {
    containerRef,
    indicatorRef,
    registerTab,
    animateTo,
  };
}

/**
 * Simplified hook that auto-animates when activeId changes.
 * Handles the useEffect internally for convenience.
 */
export function useAnimatedIndicatorAuto(
  activeId: string,
  options: UseAnimatedIndicatorOptions = {},
): Omit<UseAnimatedIndicatorReturn, 'animateTo'> {
  const { containerRef, indicatorRef, registerTab, animateTo } = useAnimatedIndicator(options);

  useEffect(() => {
    // Small delay to ensure elements are measured after render
    const timeoutId = requestAnimationFrame(() => {
      animateTo(activeId);
    });
    return () => cancelAnimationFrame(timeoutId);
  }, [activeId, animateTo]);

  // Also handle resize
  useEffect(() => {
    const handleResize = () => {
      animateTo(activeId);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeId, animateTo]);

  return { containerRef, indicatorRef, registerTab };
}
