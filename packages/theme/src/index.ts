import type { ThemeConfig } from '@napook/core'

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
  radioGroup: {
    base: 'zodiacs-ceiba-radio-group',
    variants: {
      part: {
        item: 'zodiacs-ceiba-radio-item',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
  selectableCard: {
    base: 'zodiacs-ceiba-selectable-card',
    variants: {},
    compoundVariants: [],
    defaultVariants: {},
  },
  slider: {
    base: 'zodiacs-ceiba-slider',
    variants: {
      part: {
        track: 'zodiacs-ceiba-slider-track',
        range: 'zodiacs-ceiba-slider-range',
        thumb: 'zodiacs-ceiba-slider-thumb',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
  switch: {
    base: 'zodiacs-ceiba-switch',
    variants: {
      part: {
        thumb: 'zodiacs-ceiba-switch-thumb',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
  dialog: {
    base: 'zodiacs-ceiba-dialog',
    variants: {
      part: {
        overlay: 'zodiacs-ceiba-dialog-overlay',
        title: 'zodiacs-ceiba-dialog-title',
        description: 'zodiacs-ceiba-dialog-description',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
} satisfies Partial<ThemeConfig>
