// packages/core/src/brand.ts

/**
 * Single source of truth for the brand name.
 * Change HERE when finalized — updates all types via typeof.
 */
export const BRAND_NAME = 'ceiba' as const

/**
 * Brand type — automatically derives from BRAND_NAME.
 * Add new brands to the union manually if needed.
 */
export type Brand = 'default' | typeof BRAND_NAME