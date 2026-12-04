// packages/core/src/utils.ts

// ============================================
// COLOR UTILITIES
// ============================================

/**
 * Create hsl() string from H, S%, L% values.
 * @example hsl(220, '60%', '50%') → 'hsl(220 60% 50%)'
 */
export function hsl(h: number, s: string, l: string): string {
  return `hsl(${h} ${s} ${l})`
}

/**
 * Create hsl(var(--token)) from CSS variable name(s).
 * Single var: hslVar('--accent-h') → 'hsl(var(--accent-h))'
 * Full color: hslVar({ h: '--accent-h', s: '--accent-s', l: '--accent-l' })
 *   → 'hsl(var(--accent-h) var(--accent-s) var(--accent-l))'
 */
export function hslVar(cssVar: string | { h: string; s: string; l: string }): string {
  if (typeof cssVar === 'string') {
    return `hsl(var(${cssVar}))`
  }
  return `hsl(var(${cssVar.h}) var(${cssVar.s}) var(${cssVar.l}))`
}

/**
 * Add alpha opacity to any color string.
 * @example alpha('hsl(220 60% 50%)', 0.4) → 'hsl(220 60% 50% / 0.4)'
 * @example alpha('hsl(var(--accent-h) var(--accent-s) var(--accent-l))', 0.4)
 *   → 'hsl(var(--accent-h) var(--accent-s) var(--accent-l) / 0.4)'
 */
export function alpha(color: string, opacity: number): string {
  return `${color} / ${opacity}`
}

/**
 * Create color-mix() for opacity utilities.
 * Used by Tailwind for bg-opacity-*, text-opacity-*, etc.
 * @example colorMix('hsl(var(--control-bg-primary-idle))', 30)
 *   → 'color-mix(in srgb, hsl(var(--control-bg-primary-idle)) 30%, transparent)'
 */
export function colorMix(token: string, percent: number): string {
  return `color-mix(in srgb, ${token} ${percent}%, transparent)`
}

/**
 * Create CSS variable reference: var(--token-name)
 * @example cssVar('--accent-h') → 'var(--accent-h)'
 */
export function cssVar(name: string): string {
  return `var(${name})`
}

/**
 * Create calc() expression for lightness adjustments.
 * @example calcLightness('--accent-l', '-5%') → 'calc(var(--accent-l) - 5%)'
 */
export function calcLightness(cssVar: string, adjustment: string): string {
  return `calc(var(${cssVar}) ${adjustment})`
}