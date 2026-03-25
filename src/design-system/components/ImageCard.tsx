'use client';

import * as React from 'react';

import { cn } from '../utils';

export interface XQImageCardProps {
  /** Image source URL */
  src: string;
  /** Alt text for accessibility */
  alt: string;
  /** Aspect ratio preset */
  aspectRatio?: 'landscape' | 'square' | 'portrait' | 'auto';
  /** Icon to display in the action button */
  actionIcon?: React.ReactNode;
  /** Accessible label for the action button (e.g., "Expand image", "Download") */
  actionLabel?: string;
  /** Click handler for the action button */
  onAction?: () => void;
  /**
   * Custom render function for the image element.
   * Use this to render framework-specific image components (e.g., Next.js Image).
   *
   * @example
   * ```tsx
   * <XQImageCard
   *   src="/photo.jpg"
   *   alt="Photo"
   *   renderImage={(props) => <Image {...props} width={640} height={360} />}
   * />
   * ```
   */
  renderImage?: (props: { src: string; alt: string; className: string }) => React.ReactNode;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Design System ImageCard Component
 *
 * An image display component with optional action icon button overlay.
 *
 * @example
 * ```tsx
 * <XQImageCard src="/photo.jpg" alt="Description" />
 * <XQImageCard src="/photo.jpg" alt="Description" aspectRatio="landscape" />
 * <XQImageCard
 *   src="/photo.jpg"
 *   alt="Description"
 *   actionIcon={<IconExpand />}
 *   onAction={() => openLightbox()}
 * />
 * ```
 */
const XQImageCard = React.forwardRef<HTMLDivElement, XQImageCardProps>(
  ({ src, alt, aspectRatio = 'auto', actionIcon, actionLabel, onAction, renderImage, className }, ref) => {
    const aspectRatioClasses: Record<string, string> = {
      landscape: 'aspect-video',
      square: 'aspect-square',
      portrait: 'aspect-[3/4]',
      auto: '',
    };

    const imageClassName = 'w-full h-full object-cover';

    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden', aspectRatio !== 'auto' && aspectRatioClasses[aspectRatio], className)}
      >
        {renderImage ? (
          renderImage({ src, alt, className: imageClassName })
        ) : (
          <img src={src} alt={alt} className={imageClassName} loading="lazy" />
        )}

        {actionIcon && onAction && (
          <button
            type="button"
            onClick={onAction}
            className={cn(
              'absolute bottom-3 right-3',
              'w-10 h-10',
              'rounded-full',
              'xq-bg-skrimm-overlay',
              'flex items-center justify-center',
              '[&_svg]:xq-text-primary-inverse [&_svg]:size-5',
              'xq-transition-fast',
              'hover:bg-[var(--xq-bg-skrimm-image)]',
              'active:xq-bg-skrimm-overlay-2',
              'xq-state-focus-inverse',
              'outline-none',
            )}
            aria-label={actionLabel ?? 'Image action'}
          >
            {actionIcon}
          </button>
        )}
      </div>
    );
  },
);

XQImageCard.displayName = 'XQImageCard';

export { XQImageCard };
