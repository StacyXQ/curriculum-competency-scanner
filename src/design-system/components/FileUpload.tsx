'use client';

import { forwardRef, useCallback, useRef, useState } from 'react';
import { cn } from '../utils';

import { XQButton } from './Button';

export interface XQFileUploadProps {
  /** Title text displayed in the upload area */
  title: string;
  /** Description text displayed below the title */
  description?: string;
  /** Accepted file types (e.g., ".pdf,.doc" or "image/*") */
  accept?: string;
  /** Allow multiple file selection */
  multiple?: boolean;
  /** Callback when files are uploaded (receives File array) */
  onUpload: (files: File[]) => void;
  /** Label for the upload button (default: "Upload") */
  uploadLabel?: string;
  /** Disable the upload area */
  disabled?: boolean;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Design System File Upload Component
 *
 * A dropzone for uploading files with drag-and-drop support.
 *
 * @example
 * ```tsx
 * <XQFileUpload
 *   title="Upload a document"
 *   description="Accepted formats: PDF, DOC"
 *   accept=".pdf,.doc,.docx"
 *   onUpload={(files) => console.log(files)}
 * />
 *
 * <XQFileUpload
 *   title="Upload"
 *   uploadLabel="Browse"
 *   onUpload={(files) => console.log(files)}
 * />
 * ```
 */
export const XQFileUpload = forwardRef<HTMLDivElement, XQFileUploadProps>(
  (
    {
      title,
      description,
      accept,
      multiple = false,
      onUpload,
      uploadLabel = 'Upload',
      disabled = false,
      inverse = false,
      className,
    },
    ref,
  ) => {
    const [isDragging, setIsDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = useCallback(() => {
      if (!disabled && inputRef.current) {
        inputRef.current.click();
      }
    }, [disabled]);

    const handleDragOver = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disabled) {
          setIsDragging(true);
        }
      },
      [disabled],
    );

    const handleDragLeave = useCallback((e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
    }, []);

    const handleDrop = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (!disabled && e.dataTransfer.files.length > 0) {
          let files = Array.from(e.dataTransfer.files);
          if (accept) {
            const acceptedTypes = accept.split(',').map((t) => t.trim().toLowerCase());
            files = files.filter((file) =>
              acceptedTypes.some(
                (type) =>
                  file.type === type ||
                  (type.startsWith('.') && file.name.toLowerCase().endsWith(type)) ||
                  (type.endsWith('/*') && file.type.startsWith(type.replace('/*', '/'))),
              ),
            );
          }
          if (files.length > 0) {
            onUpload(files);
          }
        }
      },
      [disabled, onUpload, accept],
    );

    const handleInputChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
          onUpload(Array.from(e.target.files));
          e.target.value = '';
        }
      },
      [onUpload],
    );

    return (
      <div
        ref={ref}
        tabIndex={disabled ? -1 : 0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'flex items-center justify-between gap-4',
          'w-full p-4',
          'border-solid xq-stroke-base',
          inverse ? 'border-[var(--xq-line-alpha-inverse)]' : 'border-[var(--xq-line-alpha)]',
          'bg-transparent',
          isDragging && (inverse ? 'bg-[var(--xq-state-hover-inverse)]' : 'bg-[var(--xq-state-hover)]'),
          'xq-transition-fast transition-colors',
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
          !disabled &&
            !isDragging &&
            (inverse ? 'hover:bg-[var(--xq-state-hover-inverse)]' : 'hover:bg-[var(--xq-state-hover)]'),
          'outline-none',
          inverse
            ? 'focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--xq-bg-primary-inverse)]'
            : 'focus-visible:ring-2 focus-visible:ring-[var(--xq-color-brand)] focus-visible:ring-offset-2',
          className,
        )}
        aria-disabled={disabled}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          disabled={disabled}
          className="sr-only"
          tabIndex={-1}
        />

        <div className="flex flex-col gap-0.5 min-w-0">
          <span
            className={cn(
              'font-[family-name:var(--xq-font-body)] font-medium',
              'text-[16px] leading-[1.48]',
              inverse ? 'text-[var(--xq-content-primary-inverse)]' : 'text-[var(--xq-content-primary)]',
            )}
          >
            {title}
          </span>
          {description && (
            <span
              className={cn(
                'font-[family-name:var(--xq-font-body)] font-normal',
                'text-[14px] leading-[1.32] tracking-[-0.14px]',
                inverse ? 'text-[var(--xq-content-secondary-inverse)]' : 'text-[var(--xq-content-secondary)]',
              )}
            >
              {description}
            </span>
          )}
        </div>

        <XQButton
          variant="primary"
          size="md"
          inverse={inverse}
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className="shrink-0"
        >
          {uploadLabel}
        </XQButton>
      </div>
    );
  },
);

XQFileUpload.displayName = 'XQFileUpload';

export interface XQFileRowProps {
  /** Name of the uploaded file */
  fileName: string;
  /** Callback when remove button is clicked */
  onRemove: () => void;
  /** Label for the remove button (default: "Remove") */
  removeLabel?: string;
  /** Disable the remove button */
  disabled?: boolean;
  /** Use inverse colors for dark backgrounds */
  inverse?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * XQ Design System File Row Component
 *
 * Displays an uploaded file with a remove button.
 *
 * @example
 * ```tsx
 * <XQFileRow
 *   fileName="file_name.pdf"
 *   onRemove={() => console.log('Remove file')}
 * />
 * <XQFileRow fileName="doc.pdf" removeLabel="Delete" onRemove={() => {}} />
 * ```
 */
export const XQFileRow = forwardRef<HTMLDivElement, XQFileRowProps>(
  ({ fileName, onRemove, removeLabel = 'Remove', disabled = false, inverse = false, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center justify-between gap-4',
          'w-full p-4',
          'border-solid xq-stroke-base',
          inverse ? 'border-[var(--xq-line-alpha-inverse)]' : 'border-[var(--xq-line-alpha)]',
          inverse ? 'bg-[var(--xq-bg-primary-inverse)]' : 'bg-transparent',
          className,
        )}
      >
        <span
          className={cn(
            'font-[family-name:var(--xq-font-body)] font-normal',
            'text-[16px] leading-[1.48]',
            'truncate flex-1',
            inverse ? 'text-[var(--xq-content-primary-inverse)]' : 'text-[var(--xq-content-primary)]',
            disabled && 'opacity-50',
          )}
        >
          {fileName}
        </span>

        <XQButton
          variant="primary"
          size="md"
          inverse={inverse}
          disabled={disabled}
          onClick={onRemove}
          className="shrink-0"
        >
          {removeLabel}
        </XQButton>
      </div>
    );
  },
);

XQFileRow.displayName = 'XQFileRow';
