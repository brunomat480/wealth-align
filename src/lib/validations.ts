import { z } from 'zod';

export const allocationFormSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  type: z.enum(['financial', 'immobilized']),
  currentValue: z.number().min(0, 'Valor deve ser positivo'),
  lastUpdate: z.date(),
  financed: z.boolean().optional(),
  financing: z.object({
    startDate: z.date(),
    numberOfInstallments: z.number().min(1, 'Mínimo 1 parcela'),
    interestRate: z.number().min(0, 'Taxa não pode ser negativa'),
    downPayment: z.number().min(0, 'Entrada não pode ser negativa'),
  }).optional(),
  uniqueUpdate: z.boolean().optional(),
}).refine((data) => {
  if (data.financed && !data.financing) {
    return false;
  }
  return true;
}, {
  message: 'Financiamento é obrigatório quando marcado como financiado',
  path: ['financing'],
});

export type AllocationFormValues = z.infer<typeof allocationFormSchema>;
