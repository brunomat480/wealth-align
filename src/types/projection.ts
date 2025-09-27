export type LifeStatus = 'alive' | 'dead' | 'invalid';
export type Frequency = 'unique' | 'monthly' | 'annual';
export type MovementType = 'credit' | 'debit' | 'immobilized';
export type ViewMode = 'chart' | 'table' | 'details';

export interface TimelineEvent {
  year: number;
  age: number;
  event: string;
  amount?: number;
}

export interface Movement {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  frequency: Frequency;
  type: MovementType;
  amount: number;
  description?: string;
}

export interface Insurance {
  id: string;
  name: string;
  type: string;
  duration: number;
  premium: number;
  coverage: number;
}

export interface ProjectionData {
  year: number;
  age: number;
  totalPatrimony: number;
  financial: number;
  immobilized: number;
}

export interface Suggestion {
  id: string;
  description: string;
  action: string;
}

export interface Simulation {
  id: string;
  name: string;
  date: Date;
  isCurrent: boolean;
  isOriginal: boolean;
  data: ProjectionData[];
}
