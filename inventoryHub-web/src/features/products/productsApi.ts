import { apiClient } from '@/services/apiClient'
import type { ApiResponse, ProductResponseDTO } from '@/types/api'

export interface ProductRequest {
  sku: string
  name: string
  description?: string
  price: number
  categoryId: number
  supplierId: number
}

export async function fetchProducts() {
  const { data } = await apiClient.get<ApiResponse<ProductResponseDTO[]>>('/products')
  return data.data
}

export async function createProduct(payload: ProductRequest) {
  const { data } = await apiClient.post<ApiResponse<ProductResponseDTO>>('/products', payload)
  return data.data
}

export async function updateProduct(id: number, payload: ProductRequest) {
  const { data } = await apiClient.put<ApiResponse<ProductResponseDTO>>(`/products/${id}`, payload)
  return data.data
}

export async function deleteProduct(id: number) {
  await apiClient.delete(`/products/${id}`)
}
