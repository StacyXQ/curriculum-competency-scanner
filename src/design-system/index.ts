/**
 * XQ Design System - Main Export
 *
 * @example
 * ```tsx
 * import { XQ_BRAND_COLORS, XQ_TYPOGRAPHY } from '@xq/design-system';
 *
 * // Use xq-* CSS classes directly (no JS constant needed)
 * <h1 className="xq-headline-48">Title</h1>
 *
 * // Access design tokens programmatically when needed in JS
 * const brandColor = XQ_BRAND_COLORS.brand; // '#21CD4F'
 * ```
 */

// Re-export all theme tokens and utilities
export {
  // Font families
  XQ_FONTS,
  // Colors
  XQ_BRAND_COLORS,
  XQ_BRAND_GREENS,
  XQ_BRAND_BLUES_PURPLES,
  XQ_BRAND_PINKS_ORANGES,
  XQ_FEEDBACK_COLORS,
  XQ_NEUTRAL_COLORS,
  // Semantic tokens
  XQ_BG_TOKENS,
  XQ_CONTENT_TOKENS,
  XQ_LINE_TOKENS,
  XQ_STATE_TOKENS,
  XQ_SHADOW_TOKENS,
  // Page theme palettes
  XQ_PAGE_BG_COLORS,
  XQ_PAGE_TEXT_COLORS,
  // Component-level palettes
  XQ_PROMO_CARD_COLORS,
  // Named palette colors
  PALETTE_CHARCOAL,
  PALETTE_SLATE,
  PALETTE_INDIGO,
  // Animation tokens
  XQ_TRANSITIONS,
  XQ_Z_INDEX,
  // Component tokens
  XQ_DENSITY,
  XQ_MARKETING_SPACING,
  XQ_RADIUS,
  XQ_STROKE,
  // Typography
  XQ_TYPOGRAPHY,
  XQ_COMPONENT_TEXT,
} from './tailwind-theme';

// Re-export all components from barrel file
export * from './components';

// Re-export hooks
export * from './hooks';

// Re-export icon utilities (icons themselves should be imported from @tabler/icons-react)
export { XQIcon, createXQIcon, XQ_ICON_SIZES, XQ_ICON_COLORS } from './icons';
export type { XQIconProps, XQIconSize, XQIconColor, TablerIcon } from './icons';

/**
 * Quick reference for common XQ Design System patterns
 *
 * TYPOGRAPHY HIERARCHY:
 * - Display (280/160/80/56): Hero sections, major statements
 * - Headline (48/40/32/28): Section headings
 * - Body (32/26/20/18/14): Paragraph text
 * - Overline (14/12): Category labels, small caps
 * - Annotation (16/14/12): Captions, metadata
 *
 * SEMANTIC COLORS:
 * - Primary: Main text/backgrounds
 * - Secondary: Supporting content
 * - Tertiary: Subtle elements
 * - Brand: XQ green (#21CD4F)
 * - Success/Error/Warning: Feedback states
 *
 * COMPONENT PATTERNS:
 * - Buttons: xq-h-button-{lg|md|sm} + xq-rounded-button
 * - Inputs: xq-h-input-{lg|md|sm} + xq-rounded-input
 * - Cards: xq-rounded-card + xq-shadow-light
 * - Marketing sections: xq-marketing-section (responsive padding)
 */
