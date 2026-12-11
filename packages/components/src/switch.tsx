import * as SwitchPrimitive from '@radix-ui/react-switch'
import { useTheme } from '@napook/core/theme'
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import { joinClasses } from './class-names'

export type SwitchProps = Omit<ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>, 'asChild' | 'children'>

export const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  function Switch({ className, ...props }, ref) {
    const { base, variants } = useTheme('switch')

    return (
      <SwitchPrimitive.Root {...props} ref={ref} className={joinClasses(base, className)}>
        <SwitchPrimitive.Thumb className={variants.part?.thumb} />
      </SwitchPrimitive.Root>
    )
  },
)
