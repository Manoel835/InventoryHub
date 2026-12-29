import { z } from 'zod'

export const categorySchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome').max(120, 'Máximo de 120 caracteres'),
  description: z.string().max(255, 'Máximo de 255 caracteres').optional(),
})

export type CategoryFormValues = z.infer<typeof categorySchema>
