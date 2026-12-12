import * as SliderPrimitive from '@radix-ui/react-slider'
import { useTheme } from '@nuvora/core/theme'
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import { joinClasses } from './class-names'

export interface SliderProps extends Omit<
  ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
  'asChild' | 'children' | 'defaultValue' | 'value' | 'onValueChange' | 'onValueCommit' | 'orientation'
> {
  label: string
  defaultValue?: number
  value?: number
  onValueChange?: (value: number) => void
  onValueCommit?: (value: number) => void
}

/** A horizontal slider with one labeled thumb. */
export const Slider = forwardRef<ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  function Slider({ className, label, defaultValue, value, onValueChange, onValueCommit, ...props }, ref) {
    const { base, variants } = useTheme('slider')
    const part = variants.part

    return (
      <SliderPrimitive.Root
        {...props}
        ref={ref}
        className={joinClasses(base, className)}
        defaultValue={defaultValue === undefined ? undefined : [defaultValue]}
        value={value === undefined ? undefined : [value]}
        onValueChange={([nextValue]) => onValueChange?.(nextValue)}
        onValueCommit={([nextValue]) => onValueCommit?.(nextValue)}
      >
        <SliderPrimitive.Track className={part?.track}>
          <SliderPrimitive.Range className={part?.range} />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb aria-label={label} className={part?.thumb} />
      </SliderPrimitive.Root>
    )
  },
)
