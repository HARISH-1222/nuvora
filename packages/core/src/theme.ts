// packages/core/src/theme.ts

import { BRAND_NAME, type Brand } from './types'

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