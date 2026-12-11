import { useTheme } from '@zodiacs/core/theme'
import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export type InputProps = ComponentPropsWithoutRef<'input'>

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  const { base } = useTheme('input')
  const classes = className ? base + ' ' + className : base

  return <input {...props} ref={ref} className={classes} />
})
