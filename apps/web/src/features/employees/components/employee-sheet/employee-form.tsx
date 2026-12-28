import { Button } from '@Forma/ui/components/button'
import { SheetClose, SheetFooter } from '@Forma/ui/components/sheet'
import type { PropsWithChildren } from 'react'
import {
  FormProvider,
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form'

export { default as Details } from './fields/details'
export { default as Site } from './fields/site'
export { default as Sizes } from './fields/sizes'

interface RootProps<
  Input extends FieldValues,
  Output extends FieldValues,
> extends PropsWithChildren {
  form: UseFormReturn<Input, unknown, Output>
  onSubmit: SubmitHandler<Output>
}

export function Root<Input extends FieldValues, Output extends FieldValues>({
  form,
  onSubmit,
  children,
}: RootProps<Input, Output>) {
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex min-h-0 flex-1 flex-col"
      >
        {children}
      </form>
    </FormProvider>
  )
}

export function Body({ children }: PropsWithChildren) {
  return (
    <div className="space-y-4 overflow-y-auto px-5 text-sm [&_input]:h-10 [&_input]:text-sm">
      {children}
    </div>
  )
}

export function Footer({ submitLabel }: { submitLabel: string }) {
  return (
    <SheetFooter>
      <Button type="submit" size="xl">
        {submitLabel}
      </Button>
      <SheetClose render={<Button type="button" size="xl" variant="outline" />}>Отмена</SheetClose>
    </SheetFooter>
  )
}
