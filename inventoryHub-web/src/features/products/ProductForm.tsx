import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { productSchema, type ProductFormValues } from '@/features/products/schema'
import type { CategoryResponseDTO, ProductResponseDTO, SupplierResponseDTO } from '@/types/api'

interface ProductFormProps {
  product?: ProductResponseDTO
  categories: CategoryResponseDTO[]
  suppliers: SupplierResponseDTO[]
  onSubmit: (values: ProductFormValues) => Promise<void>
  onCancel: () => void
  apiError?: string | null
}

export function ProductForm({ product, categories, suppliers, onSubmit, onCancel, apiError }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      sku: product?.sku ?? '',
      name: product?.name ?? '',
      description: product?.description ?? '',
      price: product ? String(product.price) : '',
      categoryId: product ? String(product.categoryId) : '',
      supplierId: product ? String(product.supplierId) : '',
    },
  })

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sku" className="text-sm font-medium text-slate-700">
            SKU
          </label>
          <Input id="sku" placeholder="ELC-0001" {...register('sku')} />
          {errors.sku && <p className="text-xs text-destructive">{errors.sku.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="price" className="text-sm font-medium text-slate-700">
            Preço
          </label>
          <Input id="price" type="number" step="0.01" min="0" placeholder="0,00" {...register('price')} />
          {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-slate-700">
          Nome
        </label>
        <Input id="name" placeholder="Nome do produto" {...register('name')} />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="text-sm font-medium text-slate-700">
          Descrição
        </label>
        <Input id="description" placeholder="Opcional" {...register('description')} />
        {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="categoryId" className="text-sm font-medium text-slate-700">
            Categoria
          </label>
          <Select id="categoryId" {...register('categoryId')}>
            <option value="">Selecione…</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
          {errors.categoryId && <p className="text-xs text-destructive">{errors.categoryId.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="supplierId" className="text-sm font-medium text-slate-700">
            Fornecedor
          </label>
          <Select id="supplierId" {...register('supplierId')}>
            <option value="">Selecione…</option>
            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </Select>
          {errors.supplierId && <p className="text-xs text-destructive">{errors.supplierId.message}</p>}
        </div>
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
