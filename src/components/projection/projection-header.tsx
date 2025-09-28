'use client';

import { SelectClient } from '@/components/global/select-client';

export interface Client {
  id: string;
  name: string;
  totalPatrimony: number;
  growthPercentage: number;
}

interface ClientHeaderProps {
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
            <SelectClient
              clients={clients}
              onClientChange={onClientChange}
              selectedClientId={selectedClientId}
            />
          </div>

          <div className="mt-6 space-y-1">
            <div className="select-none text-sm text-gray-500">
              Patrimônio Líquido Total
            </div>
            <div className="relative flex items-baseline">
              <span className="select-none text-3xl font-bold text-gray-100">
                {formatCurrency(selectedClient.totalPatrimony)}
              </span>

              <span className="absolute -bottom-3 -right-6 select-none rounded-full text-sm font-semibold text-blue-400">
                +{selectedClient.growthPercentage.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
