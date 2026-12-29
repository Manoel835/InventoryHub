export interface ApiResponse<T> {
  data: T
  message: string | null
  timestamp: string
}

export interface ApiErrorResponse {
  status: number
  error: string
  message: string
  path: string
  timestamp: string
  details: string[]
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

export type Role = 'ADMIN' | 'MANAGER' | 'STAFF'

export interface UserResponseDTO {
  id: number
  name: string
  email: string
  role: Role
  active: boolean
  createdAt: string
}

export interface ProductResponseDTO {
  id: number
  sku: string
  name: string
  description: string | null
  price: number
  categoryId: number
  categoryName: string
  supplierId: number
  supplierName: string
  active: boolean
}

export interface CategoryResponseDTO {
  id: number
  name: string
  description: string | null
  active: boolean
}

export interface SupplierResponseDTO {
  id: number
  name: string
  document: string
  email: string | null
  phone: string | null
  address: string | null
  active: boolean
}

export interface InventoryResponseDTO {
  id: number
  productId: number
  productName: string
  quantity: number
  minQuantity: number
  lowStock: boolean
}

export type MovementType = 'ENTRADA' | 'SAIDA' | 'AJUSTE'

export interface MovementResponseDTO {
  id: number
  productId: number
  productName: string
  type: MovementType
  quantity: number
  reason: string | null
  createdByName: string | null
  createdAt: string
}

export interface MovementsSummaryDTO {
  from: string
  to: string
  totalsByType: Partial<Record<MovementType, number>>
}
