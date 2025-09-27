import { AllocationGrid } from '@/components/allocations/allocation-grid';
import { mockAllocations } from '@/lib/mock-data';

export default function AllocationsPage() {
  return <AllocationGrid initialAllocations={mockAllocations} />;
}

export const dynamic = 'force-dynamic';
