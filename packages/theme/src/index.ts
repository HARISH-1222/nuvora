import type { ThemeConfig } from '@zodiacs/core'

export const ceibaTheme = {
  button: {
    base: 'zodiacs-ceiba-button',
    variants: {
      variant: {
        primary: 'zodiacs-ceiba-button--primary',
        secondary: 'zodiacs-ceiba-button--secondary',
        ghost: 'zodiacs-ceiba-button--ghost',
      },
      size: {
        sm: 'zodiacs-ceiba-button--sm',
        md: 'zodiacs-ceiba-button--md',
      },
    },
    compoundVariants: [],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
  input: {
    base: 'zodiacs-ceiba-input',
    variants: {},
    compoundVariants: [],
    defaultVariants: {},
  },
  label: {
    base: 'zodiacs-ceiba-label',
    variants: {},
    compoundVariants: [],
    defaultVariants: {},
  },
} satisfies Partial<ThemeConfig>
