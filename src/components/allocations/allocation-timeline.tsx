'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus } from 'lucide-react';
import { ReactNode } from 'react';

interface AllocationTimelineProps {
  children: ReactNode;
  filter: string;
  onFilterChange: (filter: string) => void;
  onAddClick: () => void;
}

export function AllocationTimeline({
  children,
  filter,
  onFilterChange,
  onAddClick,
}: AllocationTimelineProps) {
  return (
    <>
      <div className="mb-6 flex justify-between rounded-lg px-4 py-3 dark:bg-gray-800">
        <h2 className="font-semibold text-gray-300">
          Timeline de alocações manuais
        </h2>

        <div className="flex items-center space-x-10">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Alocações:</span>
            <Select value={filter} onValueChange={onFilterChange}>
              <SelectTrigger className="w-32 rounded-[40px] text-gray-300">
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent className="border border-gray-100 bg-black">
                <SelectItem className="text-gray-300" value="all">
                  Todas
                </SelectItem>
                <SelectItem className="text-gray-300" value="financial">
                  Financeiras
                </SelectItem>
                <SelectItem className="text-gray-300" value="immobilized">
                  Imobilizadas
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            className="rounded-[40px] bg-orange-600 hover:bg-orange-500"
            onClick={onAddClick}
          >
            <Plus />
            Adicionar
          </Button>
        </div>
      </div>
      <div className="relative">
        <div className="mb-8 ml-10 text-sm font-medium text-neutral-600/40">
          Dados antigos
        </div>

        <div className="relative ml-8">
          <div className="absolute -bottom-8 -top-6 left-4 w-2 rounded-full bg-neutral-800"></div>

          <div className="relative -ml-14">{children}</div>
        </div>
      </div>
      <div className="ml-10 mt-10 text-sm font-medium text-neutral-600/40">
        Atualizados
      </div>
    </>
  );
}
