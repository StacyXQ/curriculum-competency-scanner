/**
 * XQ Design System - Tailwind Preset
 *
 * This module exports the XQ Design System as a Tailwind CSS preset.
 * For Tailwind CSS v4, the design tokens are primarily defined in CSS
 * via xq-design-system.css using CSS custom properties.
 *
 * This preset provides programmatic access to the design tokens
 * for use in JavaScript/TypeScript code and Tailwind configuration.
 *
 * Usage:
 * 1. Import the CSS file in your app:
 *    @import "@xq/design-system/styles/xq-design-system.css";
 *
 * 2. Import this preset for programmatic access to tokens:
 *    import { xqPreset, XQ_BRAND_COLORS } from "@xq/design-system/tailwind/preset";
 */

// Re-export all design tokens from tailwind-theme
export {
  XQ_FONTS,
  XQ_BRAND_GREENS,
  XQ_BRAND_BLUES_PURPLES,
  XQ_BRAND_PINKS_ORANGES,
  XQ_BRAND_COLORS,
  XQ_FEEDBACK_COLORS,
  XQ_NEUTRAL_COLORS,
  XQ_BG_TOKENS,
  XQ_CONTENT_TOKENS,
  XQ_LINE_TOKENS,
  XQ_STATE_TOKENS,
  XQ_SHADOW_TOKENS,
  XQ_TRANSITIONS,
  XQ_Z_INDEX,
  XQ_DENSITY,
  XQ_MARKETING_SPACING,
  XQ_RADIUS,
  XQ_STROKE,
  XQ_TYPOGRAPHY,
  XQ_COMPONENT_TEXT,
} from './tailwind-theme';

/**
 * XQ Design System Tailwind v4 Preset
 *
 * Since Tailwind v4 uses CSS-based configuration, this preset is primarily
 * for documentation and programmatic access. The actual theme values are
 * defined in xq-design-system.css using CSS custom properties.
 *
 * To use the design system:
 * 1. Import the CSS file which defines all @theme variables
 * 2. Use xq-* CSS classes directly in components
 */
export const xqPreset = {
  name: '@xq/design-system',
  version: '0.1.0',

  // CSS file to import for full theme
  css: '@xq/design-system/styles/xq-design-system.css',

  // Fonts file with @font-face declarations (uses relative paths)
  fonts: '@xq/design-system/styles/fonts.css',
} as const;

export default xqPreset;
