'use client';

import { AllocationCard } from '@/components/allocations/allocation-card';
import { Allocation } from '@/types/allocation';

interface AllocationListProps {
  allocations: Allocation[];
  onUpdateValue: (id: string, value: number) => void;
  onViewHistory: (allocation: Allocation) => void;
  onEdit: (allocation: Allocation) => void;
}

export function AllocationList({
  allocations,
  onUpdateValue,
  // onViewHistory,
  onEdit,
}: AllocationListProps) {
  return (
    <div className="space-y-4">
      {allocations.map((allocation) => (
        <AllocationCard
          key={allocation.id}
          allocation={allocation}
          onUpdateValue={onUpdateValue}
          // onViewHistory={() => onViewHistory(allocation)}
          onEdit={() => onEdit(allocation)}
        />
      ))}
    </div>
  );
}
