import { apiClient } from '@/services/apiClient'
import type {
  ApiResponse,
  InventoryResponseDTO,
  MovementResponseDTO,
  MovementsSummaryDTO,
  Page,
  ProductResponseDTO,
} from '@/types/api'

export async function fetchProducts() {
  const { data } = await apiClient.get<ApiResponse<ProductResponseDTO[]>>('/products')
  return data.data
}

export async function fetchInventory() {
  const { data } = await apiClient.get<ApiResponse<InventoryResponseDTO[]>>('/inventory')
  return data.data
}

export async function fetchLowStock() {
  const { data } = await apiClient.get<ApiResponse<InventoryResponseDTO[]>>('/inventory/low-stock')
  return data.data
}

export async function fetchMovementsSummary(from: string, to: string) {
  const { data } = await apiClient.get<ApiResponse<MovementsSummaryDTO>>('/reports/movements-summary', {
    params: { from, to },
  })
  return data.data
}

export async function fetchRecentMovements(size = 8) {
  const { data } = await apiClient.get<ApiResponse<Page<MovementResponseDTO>>>('/movements', {
    params: { size, page: 0 },
  })
  return data.data
}
