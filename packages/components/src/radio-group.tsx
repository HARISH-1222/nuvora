import * as Radio from '@radix-ui/react-radio-group'
import { useTheme } from '@napook/core/theme'
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import { joinClasses } from './class-names'

export type RadioGroupProps = ComponentPropsWithoutRef<typeof Radio.Root>
export type RadioGroupItemProps = ComponentPropsWithoutRef<typeof Radio.Item>

export const RadioGroup = forwardRef<ElementRef<typeof Radio.Root>, RadioGroupProps>(
  function RadioGroup({ className, orientation = 'horizontal', ...props }, ref) {
    const { base } = useTheme('radioGroup')
    return <Radio.Root {...props} ref={ref} orientation={orientation} className={joinClasses(base, className)} />
  },
)

export const RadioGroupItem = forwardRef<ElementRef<typeof Radio.Item>, RadioGroupItemProps>(
  function RadioGroupItem({ className, ...props }, ref) {
    const { variants } = useTheme('radioGroup')
    return <Radio.Item {...props} ref={ref} className={joinClasses(variants.part?.item, className)} />
  },
)
