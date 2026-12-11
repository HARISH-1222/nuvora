import type { ThemeConfig } from '@zodiacs/core'

export const ceibaTheme = {
  button: {
    base: 'zodiacs-ceiba-button',
    variants: {
      variant: { primary: 'zodiacs-ceiba-button--primary' },
      size: {
        sm: 'zodiacs-ceiba-button--sm',
        md: 'zodiacs-ceiba-button--md',
      },
    },
    compoundVariants: [],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
} satisfies Partial<ThemeConfig>
