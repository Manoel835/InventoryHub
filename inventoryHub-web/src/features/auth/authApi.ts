import { apiClient } from '@/services/apiClient'
import type { ApiResponse, UserResponseDTO } from '@/types/api'

interface AuthResponseDTO {
  accessToken: string
  tokenType: string
}

export async function loginRequest(email: string, password: string) {
  const { data } = await apiClient.post<ApiResponse<AuthResponseDTO>>('/auth/login', {
    email,
    password,
  })
  return data.data
}

export async function fetchCurrentUser() {
  const { data } = await apiClient.get<ApiResponse<UserResponseDTO>>('/auth/me')
  return data.data
}
