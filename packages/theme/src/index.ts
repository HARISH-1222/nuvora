import type { ThemeConfig } from '@nuvora/core'

export const ceibaTheme = {
  button: {
    base: 'nuvora-ceiba-button',
    variants: {
      variant: {
        primary: 'nuvora-ceiba-button--primary',
        secondary: 'nuvora-ceiba-button--secondary',
        ghost: 'nuvora-ceiba-button--ghost',
      },
      size: {
        sm: 'nuvora-ceiba-button--sm',
        md: 'nuvora-ceiba-button--md',
      },
    },
    compoundVariants: [],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
  input: {
    base: 'nuvora-ceiba-input',
    variants: {},
    compoundVariants: [],
    defaultVariants: {},
  },
  label: {
    base: 'nuvora-ceiba-label',
    variants: {},
    compoundVariants: [],
    defaultVariants: {},
  },
  radioGroup: {
    base: 'nuvora-ceiba-radio-group',
    variants: {
      part: {
        item: 'nuvora-ceiba-radio-item',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
  selectableCard: {
    base: 'nuvora-ceiba-selectable-card',
    variants: {},
    compoundVariants: [],
    defaultVariants: {},
  },
  slider: {
    base: 'nuvora-ceiba-slider',
    variants: {
      part: {
        track: 'nuvora-ceiba-slider-track',
        range: 'nuvora-ceiba-slider-range',
        thumb: 'nuvora-ceiba-slider-thumb',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
  switch: {
    base: 'nuvora-ceiba-switch',
    variants: {
      part: {
        thumb: 'nuvora-ceiba-switch-thumb',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
  dialog: {
    base: 'nuvora-ceiba-dialog',
    variants: {
      part: {
        overlay: 'nuvora-ceiba-dialog-overlay',
        title: 'nuvora-ceiba-dialog-title',
        description: 'nuvora-ceiba-dialog-description',
      },
    },
    compoundVariants: [],
    defaultVariants: {},
  },
} satisfies Partial<ThemeConfig>
