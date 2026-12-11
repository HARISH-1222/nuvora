import { useTheme } from '@zodiacs/core/theme'
import { forwardRef, type ComponentPropsWithoutRef } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md'

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, className, type = 'button', ...props },
  ref,
) {
  const recipe = useTheme('button')
  const selected = {
    variant: variant ?? recipe.defaultVariants.variant ?? 'primary',
    size: size ?? recipe.defaultVariants.size ?? 'md',
  }

  const compoundClasses = recipe.compoundVariants
    .filter(({ className: _className, ...conditions }) =>
      Object.entries(conditions).every(([name, value]) => selected[name as keyof typeof selected] === value),
    )
    .map((compound) => compound.className)

  const classes = [
    recipe.base,
    recipe.variants.variant?.[selected.variant],
    recipe.variants.size?.[selected.size],
    ...compoundClasses,
    className,
  ].filter(Boolean).join(' ')

  return <button {...props} ref={ref} type={type} className={classes} />
})
