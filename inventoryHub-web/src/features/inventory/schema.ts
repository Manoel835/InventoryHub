import { z } from 'zod'

export const minQuantitySchema = z.object({
  minQuantity: z
    .string()
    .min(1, 'Informe a quantidade mínima')
    .refine(
      (value) => Number.isInteger(Number(value)) && Number(value) >= 0,
      'Informe um número inteiro válido (0 ou mais)',
    ),
})

export type MinQuantityFormValues = z.infer<typeof minQuantitySchema>
