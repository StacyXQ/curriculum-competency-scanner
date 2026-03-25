/**
 * XQ Design System - Icons
 *
 * This module provides access to Tabler icons with XQ design system styling.
 *
 * @example
 * ```tsx
 * // Direct Tabler icon usage (recommended for tree-shaking)
 * import { IconSearch, IconUser } from '@tabler/icons-react';
 *
 * // XQ wrapper with design system colors and sizes
 * import { XQIcon, XQ_ICON_SIZES, XQ_ICON_COLORS } from '@/lib/xq-design-system/icons';
 *
 * <XQIcon icon={IconSearch} size="lg" color="brand" />
 * ```
 */

// XQ Icon wrapper component and utilities
export { XQIcon, createXQIcon, XQ_ICON_SIZES, XQ_ICON_COLORS } from './XQIcon';
export type { XQIconProps, XQIconSize, XQIconColor, TablerIcon } from './XQIcon';

// Re-export all categorized icons from registry
// These are direct exports from @tabler/icons-react, organized by category
export * from './registry';
