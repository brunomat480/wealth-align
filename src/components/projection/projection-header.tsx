'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface Client {
  id: string;
  name: string;
  totalPatrimony: number;
  growthPercentage: number;
}

export interface ClientHeaderProps {
  clients: Client[];
  selectedClientId: string;
  onClientChange: (clientId: string) => void;
}

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Matheus Silveira',
    totalPatrimony: 2679930,
    growthPercentage: 52.37,
  },
  {
    id: '2',
    name: 'João Silva',
    totalPatrimony: 1500000,
    growthPercentage: 25.5,
  },
  {
    id: '3',
    name: 'Maria Santos',
    totalPatrimony: 3500000,
    growthPercentage: 68.9,
  },
];

export function ClientHeader({
  clients,
  selectedClientId,
  onClientChange,
}: ClientHeaderProps) {
  const selectedClient =
    clients.find((client) => client.id === selectedClientId) || clients[0];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="container mx-auto px-6 py-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="mb-2">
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
          </div>

          <div className="mt-6 space-y-1">
            <div className="text-sm text-gray-500">
              Patrimônio Líquido Total
            </div>
            <div className="relative flex items-baseline">
              <span className="text-3xl font-bold text-gray-100">
                {formatCurrency(selectedClient.totalPatrimony)}
              </span>

              <span className="absolute -bottom-2 -right-6 rounded-full text-sm font-semibold text-blue-400">
                +{selectedClient.growthPercentage.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
