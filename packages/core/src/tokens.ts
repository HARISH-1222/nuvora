// packages/core/src/tokens.ts

import { cssVars, semanticCssVars } from './css-vars'

// ============================================
// L1: PRIMITIVE TOKENS (Raw HSL Channels)
// ============================================

/**
 * Primitive tokens store H, S%, L% SEPARATELY.
 * This enables:
 * - Global rebrand: change 3 values (--accent-h/s/l)
 * - calc() for scales: calc(var(--accent-l) + 5%)
 * - Runtime alpha: hsl(var(--accent-h) var(--accent-s) var(--accent-l) / 0.5)
 */
export const primitiveTokens = {
  /** Brand accent color — change these 3 to rebrand entirely */
  accent: {
    h: 220,        // Hue: 220 = blue, 150 = green, 0 = red
    s: '60%',      // Saturation: 0% = gray, 100% = vivid
    l: '50%',      // Lightness: 0% = black, 50% = normal, 100% = white
  } as const,

  /** Neutral grays — for text, borders, surfaces */
  neutral: {
    h: 220,        // Slight blue tint to grays
    s: '10%',      // Low saturation = near-gray
    l: '50%',      // Middle gray base
  } as const,

  /** Shared spacing steps used by component themes. */
  spacing: {
    1: '0.25rem',
    '1.5': '0.375rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
  },

  /** Corner radii for controls, surfaces, and pill shapes. */
  radius: {
    md: 'calc(var(--zodiacs-radius-lg) - 2px)',
    lg: '1rem',
    '2xl': 'calc(var(--zodiacs-radius-lg) + 6px)',
    pill: '999px',
  },

  /** Spacing & typography scale — no color, just numbers */
  core: {
    base: '1rem',  // Base unit (16px)
    phi: 1.09,     // Golden ratio-ish for scale steps
  } as const,
} as const


// ============================================
// L2: SEMANTIC TOKENS (Meaningful Names)
// ============================================

/**
 * Semantic tokens map primitives to purpose-driven names.
 * Organized by domain: control, fg/bg, status, object, navigation, tag, expressive, elevation
 * Naming: <area>-<property>-<intent>-<state>
 * Examples: control-bg-primary-idle, fg-neutral-prominent, status-bg-success-hover
 *
 * Uses cssVars / semanticCssVars for type-safe CSS variable names.
 */
export const semanticTokens = {
  // ----- CONTROL (buttons, inputs, selects) -----
  'control-bg-primary-idle': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) var(${cssVars.accent.l}))`,
  'control-bg-primary-hover': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) calc(var(${cssVars.accent.l}) - 5%))`,
  'control-bg-primary-active': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) calc(var(${cssVars.accent.l}) - 10%))`,
  'control-bg-primary-disabled': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) var(${cssVars.accent.l}) / 0.4)`,

  'control-bg-secondary-idle': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 92%)`,
  'control-bg-secondary-hover': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 88%)`,
  'control-bg-secondary-active': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 84%)`,
  'control-bg-secondary-disabled': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 92% / 0.4)`,

  'control-bg-tertiary-idle': 'transparent',
  'control-bg-tertiary-hover': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 96%)`,
  'control-bg-tertiary-active': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 92%)`,

  'control-fg-primary-idle': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 98%)`,
  'control-fg-primary-hover': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 98%)`,
  'control-fg-secondary-idle': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 15%)`,
  'control-fg-secondary-hover': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10%)`,
  'control-fg-tertiary-idle': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) var(${cssVars.accent.l}))`,
  'control-fg-tertiary-hover': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) calc(var(${cssVars.accent.l}) - 5%))`,

  'control-border-primary-idle': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 40%)`,
  'control-border-primary-hover': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 35%)`,
  'control-border-secondary-idle': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 30%)`,
  'control-border-secondary-hover': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 25%)`,
  'control-border-focus': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) var(${cssVars.accent.l}))`,

  'control-opacity-disabled': '0.4',

  // ----- FOREGROUND / BACKGROUND (neutral surfaces) -----
  'fg-neutral-prominent': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10%)`,
  'fg-neutral-subtle': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 40%)`,
  'fg-neutral-muted': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 50%)`,
  'fg-neutral-inverted': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 98%)`,

  'bg-neutral-subtle': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 98%)`,
  'bg-neutral-muted': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 92%)`,
  'bg-neutral-emphasized': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 85%)`,
  'bg-neutral-inverted': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10%)`,

  // ----- STATUS (success, warning, error, info) -----
  'status-bg-success-idle': 'hsl(145 60% 42%)',
  'status-bg-success-hover': 'hsl(145 60% 38%)',
  'status-fg-success-idle': 'hsl(145 60% 96%)',
  'status-border-success-idle': 'hsl(145 60% 35%)',

  'status-bg-warning-idle': 'hsl(42 95% 50%)',
  'status-bg-warning-hover': 'hsl(42 95% 45%)',
  'status-fg-warning-idle': 'hsl(42 95% 10%)',
  'status-border-warning-idle': 'hsl(42 95% 45%)',

  'status-bg-error-idle': 'hsl(0 70% 50%)',
  'status-bg-error-hover': 'hsl(0 70% 45%)',
  'status-fg-error-idle': 'hsl(0 70% 98%)',
  'status-border-error-idle': 'hsl(0 70% 45%)',

  'status-bg-info-idle': 'hsl(200 80% 50%)',
  'status-bg-info-hover': 'hsl(200 80% 45%)',
  'status-fg-info-idle': 'hsl(200 80% 98%)',
  'status-border-info-idle': 'hsl(200 80% 45%)',

  // ----- OBJECT (per entity type — extensible) -----
  'object-bg-issue-idle': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 95%)`,
  'object-bg-ticket-idle': 'hsl(145 40% 95%)',
  'object-bg-pr-idle': 'hsl(280 40% 95%)',

  // ----- NAVIGATION -----
  'nav-bg-active': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 95%)`,
  'nav-fg-active': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) var(${cssVars.accent.l}))`,
  'nav-bg-hover': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 92%)`,
  'nav-fg-hover': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 15%)`,

  // ----- TAG -----
  'tag-bg-default': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 92%)`,
  'tag-fg-default': `hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 25%)`,
  'tag-bg-accent': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) 95%)`,
  'tag-fg-accent': `hsl(var(${cssVars.accent.h}) var(${cssVars.accent.s}) var(${cssVars.accent.l}))`,

  // ----- EXPRESSIVE (charts, data viz) -----
  'expressive-1': 'hsl(220 60% 50%)',
  'expressive-2': 'hsl(145 60% 42%)',
  'expressive-3': 'hsl(42 95% 50%)',
  'expressive-4': 'hsl(0 70% 50%)',
  'expressive-5': 'hsl(280 60% 50%)',
  'expressive-6': 'hsl(340 70% 50%)',

  // ----- ELEVATION (shadows) -----
  'elevation-1': `0 1px 2px hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10% / 0.05)`,
  'elevation-2': `0 2px 4px hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10% / 0.06)`,
  'elevation-3': `0 4px 8px hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10% / 0.07)`,
  'elevation-4': `0 8px 16px hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10% / 0.08)`,
  'elevation-5': `0 16px 32px hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10% / 0.10)`,
  'elevation-6': `0 24px 48px hsl(var(${cssVars.neutral.h}) var(${cssVars.neutral.s}) 10% / 0.12)`,
} as const


// ============================================
// TYPE EXPORTS
// ============================================

export type PrimitiveTokens = typeof primitiveTokens
export type SemanticTokens = typeof semanticTokens
export type SemanticTokenKey = keyof SemanticTokens
