import { useTheme } from '@zodiacs/core/theme'
import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export type LabelProps = ComponentPropsWithoutRef<'label'>

export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { className, ...props },
  ref,
) {
  const { base } = useTheme('label')
  const classes = className ? base + ' ' + className : base

  return <label {...props} ref={ref} className={classes} />
})
