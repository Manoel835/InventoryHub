import { apiClient } from '@/services/apiClient'
import type { ApiResponse, InventoryResponseDTO } from '@/types/api'

export interface UpdateMinQuantityRequest {
  minQuantity: number
}

export async function fetchInventory() {
  const { data } = await apiClient.get<ApiResponse<InventoryResponseDTO[]>>('/inventory')
  return data.data
}

export async function updateMinQuantity(productId: number, payload: UpdateMinQuantityRequest) {
  const { data } = await apiClient.patch<ApiResponse<InventoryResponseDTO>>(
    `/inventory/product/${productId}`,
    payload,
  )
  return data.data
}
