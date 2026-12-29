import { apiClient } from '@/services/apiClient'
import type { ApiResponse, SupplierResponseDTO } from '@/types/api'

export async function fetchSuppliers() {
  const { data } = await apiClient.get<ApiResponse<SupplierResponseDTO[]>>('/suppliers')
  return data.data
}
