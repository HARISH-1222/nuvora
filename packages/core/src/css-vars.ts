// packages/core/src/css-vars.ts

// ============================================
// CSS VARIABLE NAMES (Single Source of Truth)
// ============================================

/**
 * Central registry of all CSS custom property names.
 * Prevents typos: --accent-h vs --accent-hue
 * Used by: tokens.ts (references), theme.ts (injection), components (via useTheme)
 */

// ----- L1: Primitive Tokens -----
export const cssVars = {
  // Accent (brand color)
  accent: {
    h: '--accent-h',
    s: '--accent-s',
    l: '--accent-l',
  },

  // Neutral (grays)
  neutral: {
    h: '--neutral-h',
    s: '--neutral-s',
    l: '--neutral-l',
  },

  spacing: {
    1: '--zodiacs-space-1',
    '1.5': '--zodiacs-space-1-5',
    2: '--zodiacs-space-2',
    3: '--zodiacs-space-3',
    4: '--zodiacs-space-4',
  },

  radius: {
    md: '--zodiacs-radius-md',
    lg: '--zodiacs-radius-lg',
    '2xl': '--zodiacs-radius-2xl',
    pill: '--zodiacs-radius-pill',
  },

  // Core (spacing, typography scale)
  core: {
    base: '--core-base',
    phi: '--phi',
  },
} as const


// ----- L2: Semantic Tokens -----
/**
 * Naming: <area>-<property>-<intent>-<state>
 * Maps directly to semanticTokens keys in tokens.ts
 */
export const semanticCssVars = {
  // CONTROL
  'control-bg-primary-idle': '--control-bg-primary-idle',
  'control-bg-primary-hover': '--control-bg-primary-hover',
  'control-bg-primary-active': '--control-bg-primary-active',
  'control-bg-primary-disabled': '--control-bg-primary-disabled',

  'control-bg-secondary-idle': '--control-bg-secondary-idle',
  'control-bg-secondary-hover': '--control-bg-secondary-hover',
  'control-bg-secondary-active': '--control-bg-secondary-active',
  'control-bg-secondary-disabled': '--control-bg-secondary-disabled',

  'control-bg-tertiary-idle': '--control-bg-tertiary-idle',
  'control-bg-tertiary-hover': '--control-bg-tertiary-hover',
  'control-bg-tertiary-active': '--control-bg-tertiary-active',

  'control-fg-primary-idle': '--control-fg-primary-idle',
  'control-fg-primary-hover': '--control-fg-primary-hover',
  'control-fg-secondary-idle': '--control-fg-secondary-idle',
  'control-fg-secondary-hover': '--control-fg-secondary-hover',
  'control-fg-tertiary-idle': '--control-fg-tertiary-idle',
  'control-fg-tertiary-hover': '--control-fg-tertiary-hover',

  'control-border-primary-idle': '--control-border-primary-idle',
  'control-border-primary-hover': '--control-border-primary-hover',
  'control-border-secondary-idle': '--control-border-secondary-idle',
  'control-border-secondary-hover': '--control-border-secondary-hover',
  'control-border-focus': '--control-border-focus',

  'control-opacity-disabled': '--control-opacity-disabled',

  // FG / BG (neutral surfaces)
  'fg-neutral-prominent': '--fg-neutral-prominent',
  'fg-neutral-subtle': '--fg-neutral-subtle',
  'fg-neutral-muted': '--fg-neutral-muted',
  'fg-neutral-inverted': '--fg-neutral-inverted',

  'bg-neutral-subtle': '--bg-neutral-subtle',
  'bg-neutral-muted': '--bg-neutral-muted',
  'bg-neutral-emphasized': '--bg-neutral-emphasized',
  'bg-neutral-inverted': '--bg-neutral-inverted',

  // STATUS
  'status-bg-success-idle': '--status-bg-success-idle',
  'status-bg-success-hover': '--status-bg-success-hover',
  'status-fg-success-idle': '--status-fg-success-idle',
  'status-border-success-idle': '--status-border-success-idle',

  'status-bg-warning-idle': '--status-bg-warning-idle',
  'status-bg-warning-hover': '--status-bg-warning-hover',
  'status-fg-warning-idle': '--status-fg-warning-idle',
  'status-border-warning-idle': '--status-border-warning-idle',

  'status-bg-error-idle': '--status-bg-error-idle',
  'status-bg-error-hover': '--status-bg-error-hover',
  'status-fg-error-idle': '--status-fg-error-idle',
  'status-border-error-idle': '--status-border-error-idle',

  'status-bg-info-idle': '--status-bg-info-idle',
  'status-bg-info-hover': '--status-bg-info-hover',
  'status-fg-info-idle': '--status-fg-info-idle',
  'status-border-info-idle': '--status-border-info-idle',

  // OBJECT
  'object-bg-issue-idle': '--object-bg-issue-idle',
  'object-bg-ticket-idle': '--object-bg-ticket-idle',
  'object-bg-pr-idle': '--object-bg-pr-idle',

  // NAVIGATION
  'nav-bg-active': '--nav-bg-active',
  'nav-fg-active': '--nav-fg-active',
  'nav-bg-hover': '--nav-bg-hover',
  'nav-fg-hover': '--nav-fg-hover',

  // TAG
  'tag-bg-default': '--tag-bg-default',
  'tag-fg-default': '--tag-fg-default',
  'tag-bg-accent': '--tag-bg-accent',
  'tag-fg-accent': '--tag-fg-accent',

  // EXPRESSIVE
  'expressive-1': '--expressive-1',
  'expressive-2': '--expressive-2',
  'expressive-3': '--expressive-3',
  'expressive-4': '--expressive-4',
  'expressive-5': '--expressive-5',
  'expressive-6': '--expressive-6',

  // ELEVATION
  'elevation-1': '--elevation-1',
  'elevation-2': '--elevation-2',
  'elevation-3': '--elevation-3',
  'elevation-4': '--elevation-4',
  'elevation-5': '--elevation-5',
  'elevation-6': '--elevation-6',
} as const


// ----- TYPE HELPERS -----
export type CssVarKey = keyof typeof cssVars
export type SemanticCssVarKey = keyof typeof semanticCssVars

// Union of all CSS variable names (for type safety)
export type AllCssVars = typeof cssVars[keyof typeof cssVars] | typeof semanticCssVars[keyof typeof semanticCssVars]