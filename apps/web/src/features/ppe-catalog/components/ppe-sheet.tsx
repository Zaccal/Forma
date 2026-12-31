import { Button } from '@Forma/ui/components/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@Forma/ui/components/field'
import { Input } from '@Forma/ui/components/input'
import { Textarea } from '@Forma/ui/components/textarea'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@Forma/ui/components/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@Forma/ui/components/select'
import { IconPlus, IconTrash } from '@tabler/icons-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { usePpeCatalog } from '../hooks/use-ppe-catalog'
import { categories, seasons, units } from '../lib/constants'
import {
  createPpeDetailsSchema,
  ppeDetailsDefaults,
  ppeSizesSchema,
  type PpeDetailsValues,
  type PpeSizesValues,
} from '../schemas/ppe-item.schema'
import type { PpeItem, SheetAction } from '../types'

function Footer({ label = 'Сохранить' }: { label?: string }) {
  return (
    <SheetFooter>
      <Button type="submit" size="xl">
        {label}
      </Button>
      <SheetClose render={<Button type="button" size="xl" variant="outline" />}>Отмена</SheetClose>
    </SheetFooter>
  )
}

function DetailsForm({ item }: { item?: PpeItem }) {
  const { items, save } = usePpeCatalog()
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PpeDetailsValues>({
    resolver: zodResolver(createPpeDetailsSchema(items, item?.id)),
    defaultValues: item ?? ppeDetailsDefaults,
  })
  const selects = [
    { name: 'category', label: 'Категория', values: categories },
    { name: 'unit', label: 'Единица измерения', values: units },
    { name: 'season', label: 'Сезонность', values: seasons },
  ] as const

  function submit(values: PpeDetailsValues) {
    save(
      item
        ? { ...item, ...values }
        : { ...values, id: crypto.randomUUID(), sizes: [], archived: false },
      item ? 'Данные СИЗ обновлены' : 'СИЗ добавлено в каталог',
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-4 overflow-y-auto px-5 text-sm [&_input]:h-10 [&_input]:text-sm">
        {(
          [
            { name: 'name', label: 'Наименование' },
            { name: 'article', label: 'Артикул' },
          ] as const
        ).map(({ name, label }) => (
          <Field key={name} data-invalid={Boolean(errors[name])}>
            <FieldLabel htmlFor={`ppe-${name}`}>{label}</FieldLabel>
            <Input
              {...register(name)}
              id={`ppe-${name}`}
              required
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `ppe-${name}-error` : undefined}
            />
            <FieldError id={`ppe-${name}-error`} errors={[errors[name]]} />
          </Field>
        ))}
        {selects.map(({ name, label, values }) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`ppe-${name}`}>{label}</FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={value => field.onChange(value ?? '')}
                  required
                >
                  <SelectTrigger
                    id={`ppe-${name}`}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.invalid ? `ppe-${name}-error` : undefined}
                    className="w-full min-w-0 text-sm data-[size=default]:h-10"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {values.map(value => (
                      <SelectItem key={value} value={value} className="text-sm">
                        {value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id={`ppe-${name}-error`} errors={[fieldState.error]} />
              </Field>
            )}
          />
        ))}
        <Field data-invalid={Boolean(errors.wearMonths)}>
          <FieldLabel htmlFor="ppe-wear">Срок носки по умолчанию, мес.</FieldLabel>
          <Input
            {...register('wearMonths', { valueAsNumber: true })}
            type="number"
            min={1}
            step={1}
            id="ppe-wear"
            required
            aria-invalid={Boolean(errors.wearMonths)}
            aria-describedby="ppe-wear-error"
          />
          <FieldError id="ppe-wear-error" errors={[errors.wearMonths]} />
        </Field>
        <Field data-invalid={Boolean(errors.description)}>
          <FieldLabel htmlFor="ppe-description">Описание</FieldLabel>
          <Textarea
            {...register('description')}
            id="ppe-description"
            rows={4}
            className="text-sm md:text-sm"
            aria-invalid={Boolean(errors.description)}
            aria-describedby="ppe-description-error"
          />
          <FieldError id="ppe-description-error" errors={[errors.description]} />
        </Field>
        {!item && (
          <p className="pb-2 text-muted-foreground">
            После создания карточки добавьте доступные варианты в меню «Управлять размерами».
          </p>
        )}
      </div>
      <Footer label={item ? 'Сохранить' : 'Добавить СИЗ'} />
    </form>
  )
}

function SizesForm({ item }: { item: PpeItem }) {
  const { save } = usePpeCatalog()
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PpeSizesValues>({
    resolver: zodResolver(ppeSizesSchema),
    defaultValues: { sizes: item.sizes.map(label => ({ label })) },
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'sizes' })
  return (
    <form
      noValidate
      onSubmit={handleSubmit(values =>
        save({ ...item, sizes: values.sizes.map(row => row.label) }, 'Размеры обновлены'),
      )}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="space-y-4 overflow-y-auto px-5 text-sm">
        <FieldDescription>
          Укажите размеры одежды, обуви или «Универсальный». Для одежды можно добавить рост: 50–52 /
          170–176.
        </FieldDescription>
        {!fields.length && (
          <p className="border border-dashed p-4 text-muted-foreground">Размеры пока не заданы.</p>
        )}
        {fields.map((row, index) => (
          <Field key={row.id} data-invalid={Boolean(errors.sizes?.[index])}>
            <FieldLabel htmlFor={`ppe-size-${row.id}`}>Размер {index + 1}</FieldLabel>
            <div className="flex gap-2">
              <Input
                {...register(`sizes.${index}.label`)}
                id={`ppe-size-${row.id}`}
                className="h-10 text-sm md:text-sm"
                aria-invalid={Boolean(errors.sizes?.[index])}
                aria-describedby={`ppe-size-error-${row.id}`}
              />
              <Button
                type="button"
                variant="outline"
                size="xl"
                aria-label={`Удалить размер ${index + 1}`}
                onClick={() => remove(index)}
              >
                <IconTrash aria-hidden />
              </Button>
            </div>
            <FieldError id={`ppe-size-error-${row.id}`} errors={[errors.sizes?.[index]?.label]} />
          </Field>
        ))}
        <FieldError errors={[errors.sizes, errors.sizes?.root]} />
        <Button
          type="button"
          variant="outline"
          size="xl"
          className="w-full"
          disabled={fields.length >= 100}
          onClick={() => append({ label: '' })}
        >
          <IconPlus aria-hidden />
          Добавить размер
        </Button>
      </div>
      <Footer />
    </form>
  )
}

const titles = { add: 'Добавить СИЗ', edit: 'Редактировать СИЗ', sizes: 'Управлять размерами' }

export default function PpeSheet({ action }: { action: SheetAction }) {
  const { open } = usePpeCatalog()
  const item = action.type === 'add' ? undefined : action.item
  return (
    <Sheet
      open
      onOpenChange={visible => {
        if (!visible) open(null)
      }}
    >
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="pr-12">
          <SheetTitle>{titles[action.type]}</SheetTitle>
          <SheetDescription>
            {item?.name ?? 'Новая позиция справочника'} · Демо-данные до перезагрузки
          </SheetDescription>
        </SheetHeader>
        {action.type === 'sizes' ? (
          <SizesForm key={action.item.id} item={action.item} />
        ) : (
          <DetailsForm key={item?.id ?? 'new'} item={item} />
        )}
      </SheetContent>
    </Sheet>
  )
}
