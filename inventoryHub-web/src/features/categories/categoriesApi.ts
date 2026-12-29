import { apiClient } from '@/services/apiClient'
import type { ApiResponse, CategoryResponseDTO } from '@/types/api'

export async function fetchCategories() {
  const { data } = await apiClient.get<ApiResponse<CategoryResponseDTO[]>>('/categories')
  return data.data
}
