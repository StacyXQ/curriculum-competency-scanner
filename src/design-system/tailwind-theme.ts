/**
 * XQ Design System - Tailwind Theme Extension
 *
 * This module exports Tailwind CSS v4 compatible theme configuration
 * based on the XQ Design System (November 2025).
 *
 * Usage:
 * 1. Import in your globals.css or main CSS file:
 *    @import 'lib/xq-design-system/xq-design-system.css';
 *
 * 2. Use the exported constants for programmatic access to design tokens
 */

// =============================================================================
// DESIGN TOKENS - Programmatic Access
// =============================================================================

/**
 * Font families used in the XQ Design System
 */
export const XQ_FONTS = {
  display: "'American Grotesk Condensed', sans-serif",
  body: "'KMR Waldenburg', serif",
} as const;

/**
 * Brand colors - Greens
 */
export const XQ_BRAND_GREENS = {
  brand: '#21CD4F',
  lime: '#A8C43C',
  green: '#5A9E4B',
  moss: '#8AA87A',
  teal: '#7A9E9A',
} as const;

/**
 * Brand colors - Blues & Purples
 */
export const XQ_BRAND_BLUES_PURPLES = {
  cerulean: '#6FA8DC',
  blue: '#5B7FB8',
  navy: '#2A3875',
  purple: '#8A6AAD',
  lavender: '#C5A8E0',
} as const;

/**
 * Brand colors - Pinks & Oranges
 */
export const XQ_BRAND_PINKS_ORANGES = {
  pink: '#D8A8D8',
  watermelon: '#E07068',
  flame: '#D05548',
  orange: '#E09550',
  mustard: '#C8B848',
} as const;

/**
 * All brand colors combined
 */
export const XQ_BRAND_COLORS = {
  ...XQ_BRAND_GREENS,
  ...XQ_BRAND_BLUES_PURPLES,
  ...XQ_BRAND_PINKS_ORANGES,
} as const;

/**
 * Feedback colors for error, warning, and success states
 */
export const XQ_FEEDBACK_COLORS = {
  red: {
    1: '#E8D0CE',
    2: '#D88080',
    3: '#C05050',
  },
  yellow: {
    1: '#E5E0C8',
    2: '#D0C870',
    3: '#A8A048',
  },
  green: {
    1: '#D0DCC8',
    2: '#70A058',
    3: '#607840',
  },
} as const;

/**
 * Neutral colors - grayscale and beige
 */
export const XQ_NEUTRAL_COLORS = {
  white: {
    a0: 'transparent',
    a8: 'rgba(255, 255, 255, 0.08)',
    a10: 'rgba(255, 255, 255, 0.10)',
    a12: 'rgba(255, 255, 255, 0.12)',
    a20: 'rgba(255, 255, 255, 0.20)',
    a30: 'rgba(255, 255, 255, 0.30)',
    a70: 'rgba(255, 255, 255, 0.70)',
    a90: 'rgba(255, 255, 255, 0.90)',
    a100: '#FFFFFF',
  },
  black: {
    a0: 'transparent',
    a3: 'rgba(0, 0, 0, 0.03)',
    a6: 'rgba(0, 0, 0, 0.06)',
    a8: 'rgba(0, 0, 0, 0.08)',
    a12: 'rgba(0, 0, 0, 0.12)',
    a20: 'rgba(0, 0, 0, 0.20)',
    a40: 'rgba(0, 0, 0, 0.40)',
    a50: 'rgba(0, 0, 0, 0.50)',
    a60: 'rgba(0, 0, 0, 0.60)',
    a70: 'rgba(0, 0, 0, 0.70)',
    a100: '#000000',
  },
  gray: {
    5: '#F2F2F2',
    8: '#E7E7E4', // Matches CSS --xq-color-gray-8, used for secondary backgrounds
    10: '#E6E6E6',
    20: '#CCCCCC',
    30: '#B3B3B3',
    40: '#999999',
    50: '#808080',
    60: '#666666',
    70: '#4D4D4D',
    80: '#333333',
    90: '#1A1A1A',
    95: '#0D0D0D',
  },
  beige: {
    5: '#FAF8F5',
  },
  warmGray: {
    input: '#C2C1B3',
    inputInverse: '#808073',
  },
  errorRed: {
    DEFAULT: '#EF0A25',
    inverse: '#FF4B55',
  },
} as const;

/**
 * Semantic background tokens
 */
export const XQ_BG_TOKENS = {
  primary: XQ_NEUTRAL_COLORS.white.a100,
  'primary-inverse': XQ_NEUTRAL_COLORS.gray[90],
  secondary: XQ_NEUTRAL_COLORS.gray[8], // Matches CSS --xq-bg-secondary
  'secondary-inverse': XQ_NEUTRAL_COLORS.black.a40,
  tertiary: XQ_NEUTRAL_COLORS.gray[8], // Matches CSS --xq-bg-tertiary
  'tertiary-inverse': XQ_NEUTRAL_COLORS.gray[70],
  quaternary: XQ_NEUTRAL_COLORS.gray[30],
  'quaternary-inverse': XQ_NEUTRAL_COLORS.gray[60],
  brand: XQ_BRAND_COLORS.brand,
  success: XQ_FEEDBACK_COLORS.green[1],
  'success-inverse': XQ_FEEDBACK_COLORS.green[2],
  error: XQ_FEEDBACK_COLORS.red[3],
  'error-inverse': XQ_FEEDBACK_COLORS.red[1],
  warning: XQ_FEEDBACK_COLORS.yellow[2],
  'warning-inverse': XQ_FEEDBACK_COLORS.yellow[1],
  'skrimm-image': XQ_NEUTRAL_COLORS.black.a20,
  'skrimm-overlay': XQ_NEUTRAL_COLORS.black.a50,
  'skrimm-overlay-2': XQ_NEUTRAL_COLORS.black.a60,
  blur: XQ_NEUTRAL_COLORS.white.a30,
  'blur-inverse': XQ_NEUTRAL_COLORS.black.a40,
} as const;

/**
 * Semantic content/text tokens
 */
export const XQ_CONTENT_TOKENS = {
  primary: XQ_NEUTRAL_COLORS.gray[90],
  'primary-inverse': XQ_NEUTRAL_COLORS.white.a100,
  'fixed-primary': XQ_NEUTRAL_COLORS.gray[90],
  'fixed-primary-inverse': XQ_NEUTRAL_COLORS.white.a100,
  secondary: XQ_NEUTRAL_COLORS.black.a70,
  'secondary-inverse': XQ_NEUTRAL_COLORS.white.a70,
  'fixed-secondary': XQ_NEUTRAL_COLORS.black.a70,
  'fixed-secondary-inverse': XQ_NEUTRAL_COLORS.white.a70,
  'brand-primary': XQ_BRAND_COLORS.brand,
  tertiary: XQ_NEUTRAL_COLORS.gray[50],
  'tertiary-inverse': XQ_NEUTRAL_COLORS.gray[40],
  notification: XQ_BRAND_COLORS.blue,
  error: XQ_NEUTRAL_COLORS.errorRed.DEFAULT,
  'error-inverse': XQ_NEUTRAL_COLORS.errorRed.inverse,
  success: XQ_FEEDBACK_COLORS.green[3],
  'success-inverse': XQ_FEEDBACK_COLORS.green[2],
  disabled: XQ_NEUTRAL_COLORS.gray[50],
  'disabled-inverse': XQ_NEUTRAL_COLORS.white.a30,
} as const;

/**
 * Semantic line/border tokens
 */
export const XQ_LINE_TOKENS = {
  alpha: XQ_NEUTRAL_COLORS.black.a12,
  'alpha-inverse': XQ_NEUTRAL_COLORS.white.a20,
  primary: XQ_NEUTRAL_COLORS.gray[30],
  'primary-inverse': XQ_NEUTRAL_COLORS.gray[70],
  brand: XQ_BRAND_COLORS.brand,
  'brand-inverse': XQ_BRAND_COLORS.brand,
  emphasis: XQ_NEUTRAL_COLORS.gray[90],
  'emphasis-inverse': XQ_NEUTRAL_COLORS.white.a100,
  input: XQ_NEUTRAL_COLORS.warmGray.input,
  'input-inverse': XQ_NEUTRAL_COLORS.warmGray.inputInverse,
  error: XQ_NEUTRAL_COLORS.errorRed.DEFAULT,
  'error-inverse': XQ_NEUTRAL_COLORS.errorRed.inverse,
  disabled: XQ_NEUTRAL_COLORS.gray[50],
  'disabled-inverse': XQ_NEUTRAL_COLORS.white.a30,
} as const;

/**
 * Interactive state tokens
 */
export const XQ_STATE_TOKENS = {
  disabled: XQ_NEUTRAL_COLORS.black.a3,
  'disabled-inverse': XQ_NEUTRAL_COLORS.white.a8,
  hover: XQ_NEUTRAL_COLORS.black.a8,
  'hover-inverse': XQ_NEUTRAL_COLORS.white.a10,
  press: XQ_NEUTRAL_COLORS.black.a12,
  'press-inverse': XQ_NEUTRAL_COLORS.white.a12,
  active: XQ_NEUTRAL_COLORS.black.a100,
  'active-inverse': XQ_NEUTRAL_COLORS.white.a12,
  'active-brand': XQ_BRAND_COLORS.brand,
  'active-brand-inverse': XQ_BRAND_COLORS.brand,
} as const;

/**
 * Shadow tokens
 */
export const XQ_SHADOW_TOKENS = {
  light: XQ_NEUTRAL_COLORS.black.a8,
  medium: XQ_NEUTRAL_COLORS.black.a12,
  heavy: XQ_NEUTRAL_COLORS.black.a40,
} as const;

export const PALETTE_CHARCOAL = '#141413' as const;
export const PALETTE_SLATE = '#2a2927' as const;
export const PALETTE_INDIGO = '#2b2573' as const;

/**
 * Promo Card palette — background colors available in the promo card color picker
 */
export const XQ_PROMO_CARD_COLORS = [
  { title: 'Green', value: '#3e9e2f' },
  { title: 'Pink', value: '#ea94d8' },
  { title: 'Orange', value: '#f69d18' },
  { title: 'Red', value: '#ec5d4a' },
  { title: 'Coral', value: '#ed5b49' },
  { title: 'Lavender', value: '#c1a8ff' },
  { title: 'Sky', value: '#4db5e7' },
  { title: 'Sand', value: '#ebe0ca' },
  { title: 'Indigo', value: PALETTE_INDIGO },
  { title: 'Slate', value: PALETTE_SLATE },
] as const;

/**
 * Page theme palette — background colors available in the page-level theme picker
 */
export const XQ_PAGE_BG_COLORS = [
  { title: 'Stone', value: '#dbd9d2' },
  { title: 'Gold', value: '#ddbe37' },
  { title: 'Green', value: '#1fcd50' },
  { title: 'Cream', value: '#eae8e0' },
  { title: 'Ivory', value: '#f6f4ee' },
  { title: 'Charcoal', value: PALETTE_CHARCOAL },
  ...XQ_PROMO_CARD_COLORS,
] as const;

/**
 * Page theme palette — text colors available in the page-level theme picker
 */
export const XQ_PAGE_TEXT_COLORS = [
  { title: 'Black', value: '#000000' },
  { title: 'White', value: '#ffffff' },
] as const;

/**
 * Transition tokens for animations
 */
export const XQ_TRANSITIONS = {
  fast: '150ms ease-out',
  base: '250ms ease-out',
  slow: '400ms ease-out',
} as const;

/**
 * Z-index scale for layering
 */
export const XQ_Z_INDEX = {
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  tooltip: 500,
} as const;

/**
 * Component density tokens (heights in pixels)
 */
export const XQ_DENSITY = {
  button: {
    lg: '80px',
    md: '60px',
    sm: '40px',
  },
  input: {
    lg: '80px',
    md: '60px',
    sm: '40px',
  },
  search: {
    lg: '60px',
    md: '40px',
    sm: '32px',
  },
  mTabs: {
    lg: '60px',
  },
  row: {
    md: '48px',
  },
  segment: {
    lg: '60px',
    md: '52px',
    sm: '40px',
  },
  sidenav: {
    h: '48px',
    v: '48px',
  },
  switch: {
    sm: '32px',
    width: '48px',
  },
  tabPill: {
    lg: '48px',
    md: '40px',
    sm: '32px',
  },
  tabUnderline: {
    md: '40px',
    sm: '32px',
  },
} as const;

/**
 * Marketing section padding tokens
 */
export const XQ_MARKETING_SPACING = {
  desktop: {
    horizontal: '140px',
    vertical: '100px',
  },
  tablet: {
    horizontal: '40px',
    vertical: '60px',
  },
  mobile: {
    horizontal: '20px',
    vertical: '60px',
  },
} as const;

/**
 * Border radius tokens
 */
export const XQ_RADIUS = {
  button: '100px',
  card: '0px',
  checkbox: '0px',
  badge: '0px',
  image: '0px',
  input: '0px',
  overlay: '12px',
  row: '0px',
  search: '100px',
  segment: '100px',
  sidenav: '100px',
  switch: '100px',
} as const;

/**
 * Border width/stroke tokens
 */
export const XQ_STROKE = {
  base: '1.5px',
  light: '1px',
  emphasis: '2px',
} as const;

/**
 * Typography scale with all style definitions
 */
export const XQ_TYPOGRAPHY = {
  display: {
    280: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 700,
      fontSize: '200px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
    160: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 700,
      fontSize: '160px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
    80: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 700,
      fontSize: '80px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
    56: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 700,
      fontSize: '56px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
  },
  headline: {
    48: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 800,
      fontSize: '48px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
    40: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 800,
      fontSize: '40px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
    32: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 800,
      fontSize: '32px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
    28: {
      fontFamily: XQ_FONTS.display,
      fontWeight: 800,
      fontSize: '28px',
      lineHeight: 1.0,
      letterSpacing: '-0.02em',
      textTransform: 'uppercase' as const,
    },
  },
  body: {
    32: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '32px', lineHeight: 1.28, letterSpacing: '-0.02em' },
    26: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '26px', lineHeight: 1.28, letterSpacing: '-0.02em' },
    '26-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '26px',
      lineHeight: 1.28,
      letterSpacing: '-0.02em',
    },
    20: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '20px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '20-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '20px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    18: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '18px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '18-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '18px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    16: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '16px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '16-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '16px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    14: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '14px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '14-semi': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '14px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    12: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '12px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '12-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '12px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    10: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '10px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '10-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '10px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    8: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '8px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '8-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '8px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    6: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '6px', lineHeight: 1.32, letterSpacing: '-0.01em' },
    '6-bold': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '6px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
    },
    '12-strikethru': {
      fontFamily: XQ_FONTS.body,
      fontWeight: 400,
      fontSize: '12px',
      lineHeight: 1.32,
      letterSpacing: '-0.01em',
      textDecoration: 'line-through',
    },
  },
  overline: {
    14: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 400,
      fontSize: '14px',
      lineHeight: 1.0,
      letterSpacing: '0.05em',
      textTransform: 'uppercase' as const,
    },
    12: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 400,
      fontSize: '12px',
      lineHeight: 1.0,
      letterSpacing: '0.01em',
      textTransform: 'uppercase' as const,
    },
  },
  annotation: {
    16: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '16px',
      lineHeight: 1.0,
      letterSpacing: '0.01em',
      textTransform: 'capitalize' as const,
    },
    14: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 400,
      fontSize: '14px',
      lineHeight: 1.0,
      letterSpacing: '0.01em',
    },
    12: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 400,
      fontSize: '12px',
      lineHeight: 1.0,
      letterSpacing: '0.01em',
      textTransform: 'capitalize' as const,
    },
  },
} as const;

/**
 * Component text styles
 */
export const XQ_COMPONENT_TEXT = {
  badge: {
    fontFamily: XQ_FONTS.body,
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: 1.0,
    letterSpacing: '-0.01em',
  },
  button: {
    lg: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '20px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
    md: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '16px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
    sm: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '16px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
  },
  chip: {
    fontFamily: XQ_FONTS.body,
    fontWeight: 500,
    fontSize: '20px',
    lineHeight: 1.32,
    letterSpacing: '-0.01em',
  },
  formLabel: {
    lg: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '16px', lineHeight: 1.48 },
    md: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '16px', lineHeight: 1.48 },
    sm: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '14px', lineHeight: 1.48 },
  },
  inputText: {
    lg: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '20px', lineHeight: 1.48 },
    md: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '16px', lineHeight: 1.48 },
    sm: { fontFamily: XQ_FONTS.body, fontWeight: 400, fontSize: '16px', lineHeight: 1.48 },
  },
  nav: {
    default: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '16px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
    busy: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 700,
      fontSize: '16px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
  },
  tab: {
    lg: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '16px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
    md: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '14px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
    sm: {
      fontFamily: XQ_FONTS.body,
      fontWeight: 500,
      fontSize: '12px',
      lineHeight: 1.0,
      letterSpacing: 0,
    },
  },
  menuRow: {
    fontFamily: XQ_FONTS.body,
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: 1.48,
  },
  menuDescription: {
    fontFamily: XQ_FONTS.body,
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: 1.32,
    letterSpacing: '-0.01em',
  },
} as const;
