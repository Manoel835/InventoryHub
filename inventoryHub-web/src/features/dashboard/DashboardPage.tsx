import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, Boxes, PackageCheck, PackageX } from 'lucide-react'
import {
  fetchInventory,
  fetchLowStock,
  fetchMovementsSummary,
  fetchProducts,
  fetchRecentMovements,
} from '@/features/dashboard/dashboardApi'
import { RecentMovementsList } from '@/features/dashboard/components/RecentMovementsList'
import { StatCard } from '@/features/dashboard/components/StatCard'
import { useAuth } from '@/features/auth/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { MovementsChart } from '@/components/charts/MovementsChart'
import { LowStockTable } from '@/components/tables/LowStockTable'
import { formatCurrency, formatNumber } from '@/utils/format'

function sixMonthRange() {
  const now = new Date()
  const from = new Date(now.getFullYear(), now.getMonth() - 5, 1)
  return { from: from.toISOString(), to: now.toISOString() }
}

export function DashboardPage() {
  const { user } = useAuth()
  const { from, to } = sixMonthRange()

  const productsQuery = useQuery({ queryKey: ['products'], queryFn: fetchProducts })
  const inventoryQuery = useQuery({ queryKey: ['inventory'], queryFn: fetchInventory })
  const lowStockQuery = useQuery({ queryKey: ['inventory', 'low-stock'], queryFn: fetchLowStock })
  const recentMovementsQuery = useQuery({
    queryKey: ['movements', 'recent'],
    queryFn: () => fetchRecentMovements(8),
  })
  const summaryQuery = useQuery({
    queryKey: ['reports', 'movements-summary', from, to],
    queryFn: () => fetchMovementsSummary(from, to),
    retry: false,
  })

  const products = productsQuery.data ?? []
  const inventory = inventoryQuery.data ?? []
  const lowStock = lowStockQuery.data ?? []

  const priceByProductId = new Map(products.map((product) => [product.id, product.price]))
  const itemsInStock = inventory.reduce((total, item) => total + item.quantity, 0)
  const stockValue = inventory.reduce(
    (total, item) => total + item.quantity * (priceByProductId.get(item.productId) ?? 0),
    0,
  )
  const outOfStockCount = lowStock.filter((item) => item.quantity === 0).length
  const lowStockOnlyCount = lowStock.length - outOfStockCount

  const isLoadingStats = productsQuery.isLoading || inventoryQuery.isLoading || lowStockQuery.isLoading

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Olá, {user?.name ?? '...'} 👋</h1>
        <p className="text-sm text-muted">Aqui está um resumo do seu estoque hoje.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoadingStats ? (
          Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-24 w-full" />)
        ) : (
          <>
            <StatCard label="Produtos cadastrados" value={formatNumber(products.length)} icon={Boxes} />
            <StatCard
              label="Itens em estoque"
              value={formatNumber(itemsInStock)}
              icon={PackageCheck}
              tone="success"
            />
            <StatCard
              label="Estoque baixo"
              value={formatNumber(lowStockOnlyCount)}
              icon={AlertTriangle}
              tone="warning"
            />
            <StatCard label="Sem estoque" value={formatNumber(outOfStockCount)} icon={PackageX} tone="destructive" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Movimentações (últimos 6 meses)</CardTitle>
            <CardDescription>Totais por tipo de movimentação no período.</CardDescription>
          </CardHeader>
          <CardContent>
            {summaryQuery.isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : summaryQuery.isError ? (
              <p className="py-10 text-center text-sm text-muted">
                Disponível apenas para Admin e Manager.
              </p>
            ) : summaryQuery.data ? (
              <MovementsChart summary={summaryQuery.data} />
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Valor em estoque</CardTitle>
            <CardDescription>Preço × quantidade de todos os produtos.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingStats ? (
              <Skeleton className="h-10 w-2/3" />
            ) : (
              <span className="text-3xl font-semibold text-slate-900">{formatCurrency(stockValue)}</span>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Produtos com estoque baixo</CardTitle>
            <CardDescription>Quantidade igual ou abaixo do mínimo definido.</CardDescription>
          </CardHeader>
          <CardContent>
            {lowStockQuery.isLoading ? <Skeleton className="h-40 w-full" /> : <LowStockTable items={lowStock} />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimas movimentações</CardTitle>
            <CardDescription>Entradas, saídas e ajustes mais recentes.</CardDescription>
          </CardHeader>
          <CardContent>
            {recentMovementsQuery.isLoading ? (
              <Skeleton className="h-40 w-full" />
            ) : (
              <RecentMovementsList movements={recentMovementsQuery.data?.content ?? []} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
