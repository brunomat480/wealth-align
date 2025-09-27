export type AllocationType = 'financial' | 'immobilized';
export type FinancialCategory = 'manual';

export interface Financing {
  startDate: Date;
  numberOfInstallments: number;
  interestRate: number;
  downPayment: number;
}

export interface AllocationRecord {
  date: Date;
  value: number;
  financing?: Financing;
}

export interface Allocation {
  id: string;
  name: string;
  type: AllocationType;
  category: FinancialCategory;
  currentValue: number;
  lastUpdate: Date;
  financed: boolean;
  financing?: Financing;
  history: AllocationRecord[];
  uniqueUpdate?: boolean; // "Atualização única" como na Laja
}
