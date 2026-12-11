import * as DialogPrimitive from '@radix-ui/react-dialog'
import { useTheme } from '@napook/core/theme'
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react'
import { joinClasses } from './class-names'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close

export type DialogProps = ComponentPropsWithoutRef<typeof Dialog>
export type DialogContentProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
export type DialogTitleProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
export type DialogDescriptionProps = ComponentPropsWithoutRef<typeof DialogPrimitive.Description>

export const DialogContent = forwardRef<ElementRef<typeof DialogPrimitive.Content>, DialogContentProps>(
  function DialogContent({ className, ...props }, ref) {
    const { base, variants } = useTheme('dialog')

    return (
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className={variants.part?.overlay} />
        <DialogPrimitive.Content {...props} ref={ref} className={joinClasses(base, className)} />
      </DialogPrimitive.Portal>
    )
  },
)

export const DialogTitle = forwardRef<ElementRef<typeof DialogPrimitive.Title>, DialogTitleProps>(
  function DialogTitle({ className, ...props }, ref) {
    const { variants } = useTheme('dialog')
    return <DialogPrimitive.Title {...props} ref={ref} className={joinClasses(variants.part?.title, className)} />
  },
)

export const DialogDescription = forwardRef<ElementRef<typeof DialogPrimitive.Description>, DialogDescriptionProps>(
  function DialogDescription({ className, ...props }, ref) {
    const { variants } = useTheme('dialog')
    return <DialogPrimitive.Description {...props} ref={ref} className={joinClasses(variants.part?.description, className)} />
  },
)
