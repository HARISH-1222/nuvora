// packages/core/src/theme.ts

import { createContext, createElement, useContext } from 'react'
import { BRAND_NAME, type Brand, type ComponentKey, type CVAConfig, type ThemeConfig, type ThemeProviderProps } from './types'

export type { ComponentKey, CVAConfig, ThemeConfig, ThemeProviderProps } from './types'

// ============================================
// PART 1: THEME MANAGER (Singleton)
// ============================================

/**
 * Singleton managing the global brand theme stack.
 * - Stack allows nested themes: pushTheme('ceiba') → popTheme() → back to 'default'
 * - Writes `data-theme` attribute on <html> for CSS selectors
 * - Implements useSyncExternalStore interface for SSR-safe React subscription
 */
class ThemeManager {
  private themeStack: Brand[] = [BRAND_NAME]
  private subscribers = new Set<() => void>()

  /** Current brand (top of stack) */
  getCurrentTheme(): Brand {
    return this.themeStack[this.themeStack.length - 1]
  }

  /** Push new brand onto stack (enter scoped theme) */
  pushTheme(brand: Brand): void {
    this.themeStack.push(brand)
    this.updateDOM()
    this.notify()
  }

  /** Pop brand from stack (exit scoped theme) */
  popTheme(): void {
    if (this.themeStack.length > 1) {
      this.themeStack.pop()
      this.updateDOM()
      this.notify()
    }
  }

  /** Write current brand to <html data-theme="..."> */
  private updateDOM(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', this.getCurrentTheme())
    }
  }

  /** Notify all subscribers (for useSyncExternalStore) */
  private notify(): void {
    this.subscribers.forEach((fn) => fn())
  }

  // ---- useSyncExternalStore interface (SSR-safe) ----

  /** Subscribe to theme changes */
  subscribe(fn: () => void): () => void {
    this.subscribers.add(fn)
    return () => this.subscribers.delete(fn)
  }

  /** Get current snapshot (client) */
  getSnapshot(): Brand {
    return this.getCurrentTheme()
  }

  /** Get server snapshot (SSR) — prevents hydration mismatch */
  getServerSnapshot(): Brand {
    return BRAND_NAME
  }
}

/** Global singleton instance */
export const themeManager = new ThemeManager()

const ThemeContext = createContext<Partial<ThemeConfig> | null>(null)

/** Make the application's component recipes available to its descendants. */
export function ThemeProvider({ children, themeConfig }: ThemeProviderProps) {
  return createElement(ThemeContext.Provider, { value: themeConfig }, children)
}

/** Read the requested recipe from the nearest ThemeProvider. */
export function useTheme(componentKey: ComponentKey): CVAConfig {
  const themeConfig = useContext(ThemeContext)
  const recipe = themeConfig?.[componentKey]

  if (!recipe) {
    throw new Error(`No theme recipe for "${componentKey}". Supply it in ThemeProvider's themeConfig.`)
  }

  return recipe
}
