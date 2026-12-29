import { z } from 'zod'

export const productSchema = z.object({
  sku: z.string().trim().min(1, 'Informe o SKU').max(64, 'Máximo de 64 caracteres'),
  name: z.string().trim().min(1, 'Informe o nome').max(160, 'Máximo de 160 caracteres'),
  description: z.string().max(500, 'Máximo de 500 caracteres').optional(),
  price: z
    .string()
    .min(1, 'Informe o preço')
    .refine((value) => !Number.isNaN(Number(value)) && Number(value) >= 0, 'Informe um preço válido'),
  categoryId: z.string().min(1, 'Selecione uma categoria'),
  supplierId: z.string().min(1, 'Selecione um fornecedor'),
})

export type ProductFormValues = z.infer<typeof productSchema>
