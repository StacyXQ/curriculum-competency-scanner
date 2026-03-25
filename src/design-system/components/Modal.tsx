'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';

import { cn } from '../utils';

/* ==========================================================================
   MODAL CONTEXT
   Used to pass titleId/descriptionId from Modal to Header without cloneElement
   ========================================================================== */

interface ModalContextValue {
  titleId: string;
  descriptionId: string;
}

const ModalContext = React.createContext<ModalContextValue | null>(null);

function useModalContext() {
  return React.useContext(ModalContext);
}

/* ==========================================================================
   TYPES
   ========================================================================== */

export type XQModalSize = 'sm' | 'md' | 'lg' | 'responsive';

export interface XQModalProps {
  /** Whether the modal is open */
  open: boolean;
  /** Callback when the modal should close */
  onClose: () => void;
  /** Close when clicking the overlay background */
  closeOnOverlayClick?: boolean;
  /** Close when pressing the Escape key */
  closeOnEscape?: boolean;
  /**
   * Size of the modal
   * - sm: 400px max width
   * - md: 560px max width
   * - lg: 720px max width
   * - responsive: 640px desktop, 580px tablet, full-width mobile (Figma default)
   */
  size?: XQModalSize;
  /** Use inverse colors for dark modal */
  inverse?: boolean;
  /** Use alertdialog role for alerts/confirmations (more assertive to screen readers) */
  isAlert?: boolean;
  /** Modal content */
  children: React.ReactNode;
  /** Additional className for the modal content */
  className?: string;
}

export interface XQModalHeaderProps {
  /** Modal title (displayed in uppercase) */
  title: string;
  /** Optional description below the title */
  description?: string;
  /** Use inverse colors for dark modal header */
  inverse?: boolean;
  /** Override the title element ID (for custom aria-labelledby). Auto-provided by XQModal context. */
  titleId?: string;
  /** Override the description element ID (for custom aria-describedby). Auto-provided by XQModal context. */
  descriptionId?: string;
  /** Additional className */
  className?: string;
}

export interface XQModalFooterProps {
  /** Footer content (typically buttons) */
  children: React.ReactNode;
  /**
   * Layout of the footer buttons
   * - horizontal: Side by side with gap (default for desktop)
   * - vertical: Stacked full-width (default for mobile)
   * - responsive: Horizontal on desktop, vertical on mobile (Figma default)
   */
  layout?: 'horizontal' | 'vertical' | 'responsive';
  /** Use inverse colors for dark modal footer */
  inverse?: boolean;
  /** Additional className */
  className?: string;
}

/* ==========================================================================
   XQ MODAL
   ========================================================================== */

/**
 * XQ Design System Modal Component
 *
 * A modal dialog that renders at the document root using React Portal.
 * Includes focus trap, body scroll lock, and accessibility features.
 *
 * Uses React Context to pass titleId/descriptionId to XQModalHeader,
 * so Header can be wrapped or composed freely.
 *
 * @example
 * ```tsx
 * <XQModal open={isOpen} onClose={() => setIsOpen(false)} size="responsive">
 *   <XQModalHeader title="Confirmation" description="Are you sure?" />
 *   <div className="px-11 md:px-8">Modal body content</div>
 *   <XQModalFooter layout="responsive">
 *     <XQButton variant="secondary" size="lg" onClick={() => setIsOpen(false)}>Cancel</XQButton>
 *     <XQButton variant="brand" size="lg" onClick={handleConfirm}>Confirm</XQButton>
 *   </XQModalFooter>
 * </XQModal>
 * ```
 */
const XQModal = React.forwardRef<HTMLDivElement, XQModalProps>(
  (
    {
      open,
      onClose,
      closeOnOverlayClick = true,
      closeOnEscape = true,
      size = 'md',
      inverse = false,
      isAlert = false,
      children,
      className,
    },
    ref,
  ) => {
    const [mounted, setMounted] = React.useState(false);
    const modalRef = React.useRef<HTMLDivElement>(null);
    const previousActiveElement = React.useRef<HTMLElement | null>(null);
    const modalId = React.useId();
    const titleId = `${modalId}-title`;
    const descriptionId = `${modalId}-description`;

    // Mount state for portal
    React.useEffect(() => {
      setMounted(true);
    }, []);

    // Handle escape key
    React.useEffect(() => {
      if (!open || !closeOnEscape) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [open, closeOnEscape, onClose]);

    // Body scroll lock
    React.useEffect(() => {
      if (!open) return;

      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;

      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }, [open]);

    // Focus trap and focus management
    React.useEffect(() => {
      if (!open) return;

      previousActiveElement.current = document.activeElement as HTMLElement;

      const timer = setTimeout(() => {
        if (modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          );
          if (focusableElements.length > 0) {
            focusableElements[0].focus();
          } else {
            modalRef.current.focus();
          }
        }
      }, 0);

      return () => {
        clearTimeout(timer);
        if (previousActiveElement.current) {
          previousActiveElement.current.focus();
        }
      };
    }, [open]);

    // Focus trap handler
    React.useEffect(() => {
      if (!open) return;

      const handleTabKey = (event: KeyboardEvent) => {
        if (event.key !== 'Tab' || !modalRef.current) return;

        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      };

      document.addEventListener('keydown', handleTabKey);
      return () => document.removeEventListener('keydown', handleTabKey);
    }, [open]);

    const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnOverlayClick && event.target === event.currentTarget) {
        onClose();
      }
    };

    const sizeClasses: Record<XQModalSize, string> = {
      sm: 'max-w-[400px]',
      md: 'max-w-[560px]',
      lg: 'max-w-[720px]',
      responsive: 'w-full max-w-none md:max-w-[580px] lg:max-w-[640px]',
    };

    if (!mounted || !open) return null;

    const contextValue: ModalContextValue = { titleId, descriptionId };

    const modalContent = (
      // biome-ignore lint/a11y/useKeyWithClickEvents: Keyboard handling done via document-level Escape listener
      <div
        className={cn('fixed inset-0', 'flex items-center justify-center', 'xq-bg-skrimm-overlay', 'p-4')}
        style={{ zIndex: 'var(--xq-z-index-modal, 300)' }}
        onClick={handleOverlayClick}
        role="presentation"
      >
        <div
          ref={(node) => {
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
            }
            modalRef.current = node;
          }}
          role={isAlert ? 'alertdialog' : 'dialog'}
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          className={cn(
            'w-full',
            sizeClasses[size],
            'xq-rounded-overlay',
            'xq-shadow-heavy',
            inverse ? 'xq-bg-primary-inverse' : 'xq-bg-primary',
            inverse ? 'xq-text-primary-inverse' : 'xq-text-primary',
            'outline-none',
            'animate-in fade-in-0 zoom-in-95',
            'duration-200',
            className,
          )}
        >
          <ModalContext.Provider value={contextValue}>{children}</ModalContext.Provider>
        </div>
      </div>
    );

    return createPortal(modalContent, document.body);
  },
);

XQModal.displayName = 'XQModal';

/* ==========================================================================
   XQ MODAL HEADER
   ========================================================================== */

/**
 * XQ Modal Header Component
 *
 * Displays the modal title and optional description.
 * When used inside XQModal, titleId and descriptionId are automatically
 * provided via Context. They can also be passed explicitly.
 */
function XQModalHeader({
  title,
  description,
  inverse = false,
  titleId: titleIdProp,
  descriptionId: descriptionIdProp,
  className,
}: XQModalHeaderProps) {
  const context = useModalContext();
  const titleId = titleIdProp ?? context?.titleId;
  const descriptionId = descriptionIdProp ?? context?.descriptionId;

  return (
    <div className={cn('p-8 md:p-11', 'text-left', className)}>
      <h2
        id={titleId}
        className={cn(
          'font-[family-name:var(--xq-font-display)] font-[800] uppercase',
          'text-[40px] md:text-[48px]',
          'leading-none',
          'tracking-[-0.8px] md:tracking-[-0.96px]',
          inverse ? 'text-[color:var(--xq-content-primary-inverse)]' : 'text-[color:var(--xq-content-primary)]',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          id={descriptionId}
          className={cn(
            'mt-4',
            'font-[family-name:var(--xq-font-body)] font-normal',
            'text-[16px] md:text-[20px]',
            'leading-[1.32]',
            'tracking-[-0.16px] md:tracking-[-0.2px]',
            inverse ? 'text-[color:var(--xq-content-secondary-inverse)]' : 'text-[color:var(--xq-content-secondary)]',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

XQModalHeader.displayName = 'XQModalHeader';

/* ==========================================================================
   XQ MODAL FOOTER
   ========================================================================== */

/**
 * XQ Modal Footer Component
 *
 * Container for modal action buttons with flexible layout options.
 */
function XQModalFooter({ children, layout = 'responsive', inverse: _inverse = false, className }: XQModalFooterProps) {
  const getLayoutClasses = () => {
    switch (layout) {
      case 'horizontal':
        return 'flex-row items-center justify-center gap-6';
      case 'vertical':
        return 'flex-col items-stretch gap-5';
      default:
        return cn('flex-col items-stretch gap-5', 'md:flex-row md:items-center md:justify-center md:gap-6');
    }
  };

  return (
    <div
      className={cn(
        'flex',
        getLayoutClasses(),
        'p-8 md:px-11 md:py-6',
        layout === 'vertical' && '[&>button]:w-full',
        layout === 'responsive' && '[&>button]:w-full md:[&>button]:w-auto',
        className,
      )}
    >
      {children}
    </div>
  );
}

XQModalFooter.displayName = 'XQModalFooter';

export { XQModal, XQModalHeader, XQModalFooter };
