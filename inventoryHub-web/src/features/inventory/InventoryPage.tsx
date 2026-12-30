import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Search, Warehouse } from 'lucide-react'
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
import { MinQuantityForm } from '@/features/inventory/MinQuantityForm'
import { fetchInventory, updateMinQuantity } from '@/features/inventory/inventoryApi'
import type { MinQuantityFormValues } from '@/features/inventory/schema'
import { fetchProducts } from '@/features/products/productsApi'
import { formatNumber } from '@/utils/format'
import type { InventoryResponseDTO, ProductResponseDTO } from '@/types/api'

const EMPTY_INVENTORY: InventoryResponseDTO[] = []
const EMPTY_PRODUCTS: ProductResponseDTO[] = []

type StatusFilter = 'all' | 'out' | 'low' | 'ok'

export function InventoryPage() {
  const { user } = useAuth()
  const canManage = user?.role === 'ADMIN' || user?.role === 'MANAGER'
  const queryClient = useQueryClient()

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [dialogState, setDialogState] = useState<{ open: boolean; item?: InventoryResponseDTO }>({
    open: false,
  })
  const [apiError, setApiError] = useState<string | null>(null)

  const inventoryQuery = useQuery({ queryKey: ['inventory'], queryFn: fetchInventory })
  const productsQuery = useQuery({ queryKey: ['products'], queryFn: fetchProducts })
  const categoriesQuery = useQuery({ queryKey: ['categories'], queryFn: fetchCategories })

  const inventory = inventoryQuery.data ?? EMPTY_INVENTORY
  const products = productsQuery.data ?? EMPTY_PRODUCTS
  const categories = categoriesQuery.data ?? []

  const productById = useMemo(() => new Map(products.map((product) => [product.id, product])), [products])

  const rows = useMemo(
    () =>
      inventory.map((item) => {
        const product = productById.get(item.productId)
        return {
          ...item,
          sku: product?.sku ?? '—',
          categoryId: product?.categoryId,
          categoryName: product?.categoryName ?? '—',
          status: item.quantity === 0 ? ('out' as const) : item.lowStock ? ('low' as const) : ('ok' as const),
        }
      }),
    [inventory, productById],
  )

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase()
    return rows.filter((row) => {
      const matchesTerm =
        term.length === 0 ||
        row.productName.toLowerCase().includes(term) ||
        row.sku.toLowerCase().includes(term)
      const matchesCategory = categoryFilter === '' || String(row.categoryId) === categoryFilter
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter
      return matchesTerm && matchesCategory && matchesStatus
    })
  }, [rows, search, categoryFilter, statusFilter])

  function closeDialog() {
    setDialogState({ open: false })
    setApiError(null)
  }

  const updateMutation = useMutation({
    mutationFn: ({ productId, minQuantity }: { productId: number; minQuantity: number }) =>
      updateMinQuantity(productId, { minQuantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] })
      closeDialog()
    },
  })

  async function handleSubmit(values: MinQuantityFormValues) {
    if (!dialogState.item) return
    setApiError(null)
    try {
      await updateMutation.mutateAsync({
        productId: dialogState.item.productId,
        minQuantity: Number(values.minQuantity),
      })
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Não foi possível salvar a quantidade mínima.'))
    }
  }

  const isLoading = inventoryQuery.isLoading || productsQuery.isLoading || categoriesQuery.isLoading

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Estoque</h1>
        <p className="text-sm text-muted">Quantidade atual e nível mínimo de cada produto.</p>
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
        <Select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
          className="sm:w-48"
        >
          <option value="all">Todos os status</option>
          <option value="ok">Normal</option>
          <option value="low">Estoque baixo</option>
          <option value="out">Sem estoque</option>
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
          ) : filteredRows.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <Warehouse className="h-8 w-8 text-slate-300" />
              <p className="text-sm text-muted">Nenhum item encontrado.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-5 py-3 font-medium">SKU</th>
                    <th className="px-5 py-3 font-medium">Produto</th>
                    <th className="px-5 py-3 font-medium">Categoria</th>
                    <th className="px-5 py-3 font-medium">Quantidade</th>
                    <th className="px-5 py-3 font-medium">Mínimo</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    {canManage && <th className="px-5 py-3 text-right font-medium">Ações</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((row) => (
                    <tr key={row.id} className="border-b border-border last:border-0">
                      <td className="px-5 py-3 font-medium text-slate-800">{row.sku}</td>
                      <td className="px-5 py-3 text-slate-700">{row.productName}</td>
                      <td className="px-5 py-3 text-slate-600">{row.categoryName}</td>
                      <td className="px-5 py-3 text-slate-600">{formatNumber(row.quantity)}</td>
                      <td className="px-5 py-3 text-slate-600">{formatNumber(row.minQuantity)}</td>
                      <td className="px-5 py-3">
                        {row.status === 'out' ? (
                          <Badge variant="destructive">Sem estoque</Badge>
                        ) : row.status === 'low' ? (
                          <Badge variant="warning">Estoque baixo</Badge>
                        ) : (
                          <Badge variant="success">Normal</Badge>
                        )}
                      </td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end">
                            <Button variant="outline" size="sm" onClick={() => setDialogState({ open: true, item: row })}>
                              Editar mínimo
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

      {dialogState.item && (
        <Dialog
          open={dialogState.open}
          onOpenChange={(open) => (open ? undefined : closeDialog())}
          title="Quantidade mínima"
          description="Define a partir de qual quantidade o produto entra como estoque baixo."
        >
          <MinQuantityForm
            item={dialogState.item}
            onSubmit={handleSubmit}
            onCancel={closeDialog}
            apiError={apiError}
          />
        </Dialog>
      )}
    </div>
  )
}
