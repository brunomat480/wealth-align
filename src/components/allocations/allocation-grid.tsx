'use client';

import { AllocationForm } from '@/components/allocations/allocation-form';
import { AllocationHistory } from '@/components/allocations/allocation-history';
import { AllocationList } from '@/components/allocations/allocation-list';
import { AllocationTimeline } from '@/components/allocations/allocation-timeline';
import { Card, CardContent } from '@/components/ui/card';
import { Allocation } from '@/types/allocation';
import { useState } from 'react';

interface AllocationGridProps {
  initialAllocations: Allocation[];
}

export function AllocationGrid({ initialAllocations }: AllocationGridProps) {
  const [allocations, setAllocations] =
    useState<Allocation[]>(initialAllocations);
  const [showForm, setShowForm] = useState(false);
  const [allocationEditing, setAllocationEditing] = useState<Allocation | null>(
    null
  );
  const [allocationHistory, setAllocationHistory] = useState<Allocation | null>(
    null
  );
  const [filter, setFilter] = useState('all');

  const handleAddAllocation = (data: any) => {
    const newAllocation: Allocation = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      history: [
        {
          date: data.lastUpdate,
          value: data.currentValue,
          financing: data.financing,
        },
      ],
    };
    setAllocations((prev) => [...prev, newAllocation]);
    setShowForm(false);
  };

  const handleUpdateValue = (allocationId: string, newValue: number) => {
    setAllocations((prev) =>
      prev.map((allocation) => {
        if (allocation.id === allocationId) {
          const newRecord = {
            date: new Date(),
            value: newValue,
            financing: allocation.financing,
          };
          return {
            ...allocation,
            currentValue: newValue,
            lastUpdate: new Date(),
            history: [...allocation.history, newRecord],
          };
        }
        return allocation;
      })
    );
  };

  const filteredAllocations = allocations.filter((allocation) => {
    if (filter === 'all') return true;
    if (filter === 'financial') return allocation.type === 'financial';
    if (filter === 'immobilized') return allocation.type === 'immobilized';
    return true;
  });

  return (
    <div className="container mx-auto h-screen">
      <Card className="rounded-[20px] border-gray-100">
        <CardContent className="rounded-[20px] border-0 bg-neutral-900 p-0">
          <div className="container mx-auto p-5">
            <AllocationTimeline
              filter={filter}
              onFilterChange={setFilter}
              onAddClick={() => setShowForm(true)}
            >
              <AllocationList
                allocations={filteredAllocations}
                onUpdateValue={handleUpdateValue}
                onViewHistory={setAllocationHistory}
                onEdit={setAllocationEditing}
              />
            </AllocationTimeline>
          </div>

          {showForm && (
            <AllocationForm
              open={showForm}
              onOpenChange={setShowForm}
              onSubmit={handleAddAllocation}
            />
          )}

          {allocationEditing && (
            <AllocationForm
              open={!!allocationEditing}
              onOpenChange={(open) => !open && setAllocationEditing(null)}
              onSubmit={handleAddAllocation}
              allocation={allocationEditing}
            />
          )}

          {allocationHistory && (
            <AllocationHistory
              open={!!allocationHistory}
              onOpenChange={(open) => !open && setAllocationHistory(null)}
              allocation={allocationHistory}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
