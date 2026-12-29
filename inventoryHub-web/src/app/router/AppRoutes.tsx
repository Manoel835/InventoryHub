import { Settings } from 'lucide-react'
import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { StubPage } from '@/components/layout/StubPage'
import { LoginPage } from '@/features/auth/LoginPage'
import { ProtectedRoute } from '@/features/auth/ProtectedRoute'
import { CategoriesPage } from '@/features/categories/CategoriesPage'
import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { InventoryPage } from '@/features/inventory/InventoryPage'
import { MovementsPage } from '@/features/movements/MovementsPage'
import { ProductsPage } from '@/features/products/ProductsPage'
import { ReportsPage } from '@/features/reports/ReportsPage'
import { SuppliersPage } from '@/features/suppliers/SuppliersPage'
import { UsersPage } from '@/features/users/UsersPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="movements" element={<MovementsPage />} />
        <Route path="suppliers" element={<SuppliersPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route
          path="settings"
          element={
            <StubPage
              icon={Settings}
              title="Configurações"
              description="As configurações da conta e do sistema entram na próxima etapa."
            />
          }
        />
      </Route>
    </Routes>
  )
}
