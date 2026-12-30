import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { minQuantitySchema, type MinQuantityFormValues } from '@/features/inventory/schema'
import type { InventoryResponseDTO } from '@/types/api'

interface MinQuantityFormProps {
  item: InventoryResponseDTO
  onSubmit: (values: MinQuantityFormValues) => Promise<void>
  onCancel: () => void
  apiError?: string | null
}

export function MinQuantityForm({ item, onSubmit, onCancel, apiError }: MinQuantityFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MinQuantityFormValues>({
    resolver: zodResolver(minQuantitySchema),
    defaultValues: {
      minQuantity: String(item.minQuantity),
    },
  })

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
        <span className="font-medium text-slate-800">{item.productName}</span>
        <br />
        Quantidade atual em estoque: <span className="font-medium text-slate-800">{item.quantity}</span>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="minQuantity" className="text-sm font-medium text-slate-700">
          Quantidade mínima
        </label>
        <Input id="minQuantity" type="number" step="1" min="0" {...register('minQuantity')} />
        {errors.minQuantity && <p className="text-xs text-destructive">{errors.minQuantity.message}</p>}
      </div>

      {apiError && <p className="text-sm text-destructive">{apiError}</p>}

      <div className="mt-2 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando…' : 'Salvar'}
        </Button>
      </div>
    </form>
  )
}
