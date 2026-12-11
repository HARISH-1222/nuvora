import { Item } from '@radix-ui/react-radio-group'
import { useTheme } from '@napook/core/theme'
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import { joinClasses } from './class-names'

export type SelectableCardProps = ComponentPropsWithoutRef<typeof Item>

/** A radio option with a card layout. Render it under a RadioGroup. */
export const SelectableCard = forwardRef<ElementRef<typeof Item>, SelectableCardProps>(
  function SelectableCard({ className, ...props }, ref) {
    const { base } = useTheme('selectableCard')
    return <Item {...props} ref={ref} className={joinClasses(base, className)} />
  },
)
