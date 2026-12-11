// packages/core/src/types.ts

import type { ReactNode } from 'react'
import type { PrimitiveTokens, SemanticTokens, SemanticTokenKey } from './tokens'
import { BRAND_NAME, type Brand as BrandType } from './brand'

// ============================================
// BRAND & COLOR MODE
// ============================================

/**
 * Supported brands.
 * - 'default': Generic brand shipped with zodiacs
 * - BRAND_NAME: Ceiba brand (name not finalized — change in brand.ts)
 * Add new brands here + in theme package registry.
 */
export type Brand = 'default' | typeof BRAND_NAME

// Re-export BRAND_NAME for consumers
export { BRAND_NAME }

// Type alias for internal use (avoids circular if needed)
export type BrandInternal = BrandType

/**
 * Color mode preference.
 * - 'light': Force light mode
 * - 'dark': Force dark mode (default in CSS)
 * - 'auto': Follow system preference (localStorage + media query)
 */
export type ColorMode = 'light' | 'dark' | 'auto'

// ============================================
// COMPONENT KEYS
// ============================================

/**
 * Component keys — must match theme package CVA exports exactly.
 * Used by: useTheme('button'), ThemeProvider value, themeRegistry.
 * Add new component here + in theme package + in components package.
 */
export type ComponentKey =
  | 'button'
  | 'input'
  | 'label'
  | 'dialog'
  | 'select'
  | 'tabs'
  | 'card'
  | 'radioGroup'
  | 'selectableCard'
  | 'slider'
  | 'switch'

// ============================================
// CVA CONFIG SHAPE
// ============================================

/**
 * Shape of a CVA (class-variance-authority) config.
 * Contains the recipe inputs used to build a class function.
 * Theme package creates these; ThemeProvider injects them; useTheme() consumes them.
 */
export interface CVAConfig {
  /** Base classes applied to all variants (structure, layout) */
  base: string
  /** Variant groups: { variant: { primary: '...', secondary: '...' }, size: { sm: '...', md: '...' } } */
  variants: Record<string, Record<string, string>>
  /** Compound variants: [{ variant: 'primary', size: 'sm', className: 'text-xs' }] */
  compoundVariants: Array<Record<string, string> & { className: string }>
  /** Default variant values: { variant: 'primary', size: 'md' } */
  defaultVariants: Record<string, string>
}

// ============================================
// THEME CONFIG
// ============================================

/**
 * Complete theme object injected by ThemeProvider into React context.
 * Map of ComponentKey → CVAConfig.
 * Example: { button: {...}, input: {...}, dialog: {...} }
 */
export type ThemeConfig = Record<ComponentKey, CVAConfig>

// ============================================
// THEME PROVIDER PROPS
// ============================================

/**
 * Props for ThemeProvider component.
 * - themeConfig: Recipes supplied by the application for this React subtree
 */
export interface ThemeProviderProps {
  children: ReactNode
  themeConfig: Partial<ThemeConfig>
}

// ============================================
// RE-EXPORT TOKEN TYPES
// ============================================

export type { PrimitiveTokens, SemanticTokens, SemanticTokenKey }
