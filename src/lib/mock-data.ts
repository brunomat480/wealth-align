import { Allocation } from '@/types/allocation';

export const mockAllocations: Allocation[] = [
  {
    id: '1',
    name: 'CDB Banco Itaú',
    type: 'financial',
    category: 'manual',
    currentValue: 1000000,
    lastUpdate: new Date('2023-06-10'),
    financed: false,
    history: [
      {
        date: new Date('2023-06-10'),
        value: 1000000,
      }
    ]
  },
  {
    id: '2',
    name: 'CDB Banco C6',
    type: 'financial',
    category: 'manual',
    currentValue: 1000000,
    lastUpdate: new Date('2023-06-10'),
    financed: false,
    history: [
      {
        date: new Date('2023-06-10'),
        value: 1000000,
      }
    ]
  },
  {
    id: '3',
    name: 'Apartamento Vila Olímpia',
    type: 'immobilized',
    category: 'manual',
    currentValue: 148666,
    lastUpdate: new Date('2023-08-10'),
    financed: true,
    financing: {
      startDate: new Date('2023-08-10'),
      numberOfInstallments: 240,
      interestRate: 1.2,
      downPayment: 50000,
    },
    history: [
      {
        date: new Date('2023-08-10'),
        value: 148666,
        financing: {
          startDate: new Date('2023-08-10'),
          numberOfInstallments: 240,
          interestRate: 1.2,
          downPayment: 50000,
        }
      }
    ]
  },
  {
    id: '4',
    name: 'Laja',
    type: 'immobilized',
    category: 'manual',
    currentValue: 1800000,
    lastUpdate: new Date('2023-01-15'),
    financed: false,
    uniqueUpdate: true, // "Atualização única" como na imagem
    history: [
      {
        date: new Date('2023-01-15'),
        value: 1800000,
      }
    ]
  }
];
