import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Tag } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { getApiErrorMessage } from '@/lib/apiError'
import { useAuth } from '@/features/auth/AuthContext'
import { CategoryForm } from '@/features/categories/CategoryForm'
import {
  createCategory,
  deleteCategory,
  fetchCategories,
  updateCategory,
  type CategoryRequest,
} from '@/features/categories/categoriesApi'
import type { CategoryFormValues } from '@/features/categories/schema'
import type { CategoryResponseDTO } from '@/types/api'

const EMPTY_CATEGORIES: CategoryResponseDTO[] = []

export function CategoriesPage() {
  const { user } = useAuth()
  const canManage = user?.role === 'ADMIN' || user?.role === 'MANAGER'
  const queryClient = useQueryClient()

  const [search, setSearch] = useState('')
  const [dialogState, setDialogState] = useState<{ open: boolean; category?: CategoryResponseDTO }>({
    open: false,
  })
  const [apiError, setApiError] = useState<string | null>(null)

  const categoriesQuery = useQuery({ queryKey: ['categories'], queryFn: fetchCategories })
  const categories = categoriesQuery.data ?? EMPTY_CATEGORIES

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (term.length === 0) return categories
    return categories.filter((category) => category.name.toLowerCase().includes(term))
  }, [categories, search])

  function closeDialog() {
    setDialogState({ open: false })
    setApiError(null)
  }

  const createMutation = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      closeDialog()
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CategoryRequest }) => updateCategory(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      closeDialog()
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
    onError: (error) => {
      window.alert(getApiErrorMessage(error, 'Não foi possível remover a categoria.'))
    },
  })

  async function handleSubmit(values: CategoryFormValues) {
    setApiError(null)
    const payload: CategoryRequest = {
      name: values.name.trim(),
      description: values.description?.trim() || undefined,
    }
    try {
      if (dialogState.category) {
        await updateMutation.mutateAsync({ id: dialogState.category.id, payload })
      } else {
        await createMutation.mutateAsync(payload)
      }
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Não foi possível salvar a categoria. Verifique os dados e tente novamente.'))
    }
  }

  function handleDelete(category: CategoryResponseDTO) {
    if (window.confirm(`Remover a categoria "${category.name}"?`)) {
      deleteMutation.mutate(category.id)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Categorias</h1>
          <p className="text-sm text-muted">Categorias usadas para organizar o catálogo de produtos.</p>
        </div>
        {canManage && (
          <Button onClick={() => setDialogState({ open: true })}>
            <Plus className="h-4 w-4" />
            Nova categoria
          </Button>
        )}
      </div>

      <div className="relative sm:max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por nome…"
          className="pl-9"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          {categoriesQuery.isLoading ? (
            <div className="flex flex-col gap-2 p-5">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-10 w-full" />
              ))}
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <Tag className="h-8 w-8 text-slate-300" />
              <p className="text-sm text-muted">Nenhuma categoria encontrada.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wide text-slate-400">
                    <th className="px-5 py-3 font-medium">Nome</th>
                    <th className="px-5 py-3 font-medium">Descrição</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    {canManage && <th className="px-5 py-3 text-right font-medium">Ações</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((category) => (
                    <tr key={category.id} className="border-b border-border last:border-0">
                      <td className="px-5 py-3 font-medium text-slate-800">{category.name}</td>
                      <td className="px-5 py-3 text-slate-600">{category.description || '—'}</td>
                      <td className="px-5 py-3">
                        <Badge variant={category.active ? 'success' : 'muted'}>
                          {category.active ? 'Ativa' : 'Inativa'}
                        </Badge>
                      </td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDialogState({ open: true, category })}
                            >
                              Editar
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleDelete(category)}>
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
        title={dialogState.category ? 'Editar categoria' : 'Nova categoria'}
        description="Preencha os dados da categoria."
      >
        <CategoryForm
          category={dialogState.category}
          onSubmit={handleSubmit}
          onCancel={closeDialog}
          apiError={apiError}
        />
      </Dialog>
    </div>
  )
}
