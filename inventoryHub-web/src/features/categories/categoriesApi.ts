import { apiClient } from '@/services/apiClient'
import type { ApiResponse, CategoryResponseDTO } from '@/types/api'

export interface CategoryRequest {
  name: string
  description?: string
}

export async function fetchCategories() {
  const { data } = await apiClient.get<ApiResponse<CategoryResponseDTO[]>>('/categories')
  return data.data
}

export async function createCategory(payload: CategoryRequest) {
  const { data } = await apiClient.post<ApiResponse<CategoryResponseDTO>>('/categories', payload)
  return data.data
}

export async function updateCategory(id: number, payload: CategoryRequest) {
  const { data } = await apiClient.put<ApiResponse<CategoryResponseDTO>>(`/categories/${id}`, payload)
  return data.data
}

export async function deleteCategory(id: number) {
  await apiClient.delete(`/categories/${id}`)
}
