'use client';

import { Client } from '@/components/projection/projection-header';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SelectClientrProps {
  clients: Client[];
  selectedClientId: string;
  onClientChange: (clientId: string) => void;
}

export function SelectClient({
  clients,
  onClientChange,
  selectedClientId,
}: SelectClientrProps) {
  const selectedClient =
    clients.find((client) => client.id === selectedClientId) || clients[0];

  return (
    <Select value={selectedClientId} onValueChange={onClientChange}>
      <SelectTrigger className="h-auto w-64 rounded-[32px] border border-gray-100 py-1 text-2xl font-medium text-gray-100 [&>svg]:size-8">
        <SelectValue>
          <span className="text-2xl">{selectedClient.name}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {clients.map((client) => (
          <SelectItem key={client.id} value={client.id}>
            {client.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
