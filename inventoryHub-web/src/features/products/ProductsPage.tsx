import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Package, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { getApiErrorMessage } from '@/lib/apiError'
import { useAuth } from '@/features/auth/AuthContext'
import { fetchCategories } from '@/features/categories/categoriesApi'
import { ProductForm } from '@/features/products/ProductForm'
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
  type ProductRequest,
} from '@/features/products/productsApi'
import type { ProductFormValues } from '@/features/products/schema'
import { fetchSuppliers } from '@/features/suppliers/suppliersApi'
import { formatCurrency } from '@/utils/format'
import type { ProductResponseDTO } from '@/types/api'

const EMPTY_PRODUCTS: ProductResponseDTO[] = []

export function ProductsPage() {
  const { user } = useAuth()
  const canManage = user?.role === 'ADMIN' || user?.role === 'MANAGER'
  const queryClient = useQueryClient()

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [dialogState, setDialogState] = useState<{ open: boolean; product?: ProductResponseDTO }>({
    open: false,
  })
  const [apiError, setApiError] = useState<string | null>(null)

  const productsQuery = useQuery({ queryKey: ['products'], queryFn: fetchProducts })
  const categoriesQuery = useQuery({ queryKey: ['categories'], queryFn: fetchCategories })
  const suppliersQuery = useQuery({ queryKey: ['suppliers'], queryFn: fetchSuppliers })

  const products = productsQuery.data ?? EMPTY_PRODUCTS
  const categories = categoriesQuery.data ?? []
  const suppliers = suppliersQuery.data ?? []

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesTerm =
        term.length === 0 ||
        product.name.toLowerCase().includes(term) ||
        product.sku.toLowerCase().includes(term)
      const matchesCategory = categoryFilter === '' || String(product.categoryId) === categoryFilter
      return matchesTerm && matchesCategory
    })
  }, [products, search, categoryFilter])

  function closeDialog() {
    setDialogState({ open: false })
    setApiError(null)
  }

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      closeDialog()
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: ProductRequest }) => updateProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      closeDialog()
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    onError: (error) => {
      window.alert(getApiErrorMessage(error, 'Não foi possível remover o produto.'))
    },
  })

  async function handleSubmit(values: ProductFormValues) {
    setApiError(null)
    const payload: ProductRequest = {
      sku: values.sku.trim(),
      name: values.name.trim(),
      description: values.description?.trim() || undefined,
      price: Number(values.price),
      categoryId: Number(values.categoryId),
      supplierId: Number(values.supplierId),
    }
    try {
      if (dialogState.product) {
        await updateMutation.mutateAsync({ id: dialogState.product.id, payload })
      } else {
        await createMutation.mutateAsync(payload)
      }
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Não foi possível salvar o produto. Verifique os dados e tente novamente.'))
    }
  }

  function handleDelete(product: ProductResponseDTO) {
    if (window.confirm(`Remover o produto "${product.name}"?`)) {
      deleteMutation.mutate(product.id)
    }
  }

  const isLoading = productsQuery.isLoading || categoriesQuery.isLoading || suppliersQuery.isLoading

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Produtos</h1>
          <p className="text-sm text-muted">Catálogo de produtos cadastrados no estoque.</p>
        </div>
        {canManage && (
          <Button onClick={() => setDialogState({ open: true })}>
            <Plus className="h-4 w-4" />
            Novo produto
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nome ou SKU…"
            className="pl-9"
          />
        </div>
        <Select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="sm:w-56"
        >
          <option value="">Todas as categorias</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex flex-col gap-2 p-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-10 w-full" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <Package className="h-8 w-8 text-slate-300" />
              <p className="text-sm text-muted">Nenhum produto encontrado.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-5 py-3 font-medium">SKU</th>
                    <th className="px-5 py-3 font-medium">Nome</th>
                    <th className="px-5 py-3 font-medium">Categoria</th>
                    <th className="px-5 py-3 font-medium">Fornecedor</th>
                    <th className="px-5 py-3 font-medium">Preço</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    {canManage && <th className="px-5 py-3 text-right font-medium">Ações</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="border-b border-border last:border-0">
                      <td className="px-5 py-3 font-medium text-slate-800">{product.sku}</td>
                      <td className="px-5 py-3 text-slate-700">{product.name}</td>
                      <td className="px-5 py-3 text-slate-600">{product.categoryName}</td>
                      <td className="px-5 py-3 text-slate-600">{product.supplierName}</td>
                      <td className="px-5 py-3 text-slate-600">{formatCurrency(product.price)}</td>
                      <td className="px-5 py-3">
                        <Badge variant={product.active ? 'success' : 'muted'}>
                          {product.active ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDialogState({ open: true, product })}
                            >
                              Editar
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleDelete(product)}>
                              Remover
                            </Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={dialogState.open}
        onOpenChange={(open) => (open ? setDialogState({ open: true }) : closeDialog())}
        title={dialogState.product ? 'Editar produto' : 'Novo produto'}
        description="Preencha os dados do produto."
      >
        <ProductForm
          product={dialogState.product}
          categories={categories}
          suppliers={suppliers}
          onSubmit={handleSubmit}
          onCancel={closeDialog}
          apiError={apiError}
        />
      </Dialog>
    </div>
  )
}
