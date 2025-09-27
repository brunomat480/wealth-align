'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ProjectionMovements() {
  const movements = [
    {
      type: 'Herança',
      period: '09/07/23 - 22/07/23',
      frequency: 'Única',
      category: 'Crédito',
      amount: 220000,
    },
    {
      type: 'Custo do filho',
      period: '09/07/23 - 22/07/43',
      frequency: 'Mensal',
      category: 'Dependente',
      amount: 1500,
    },
    {
      type: 'Comissão',
      period: '09/07/23 - 22/07/23',
      frequency: 'Anual',
      category: 'Crédito',
      amount: 500000,
    },
    {
      type: 'Compra de Imóvel',
      period: '09/07/23 - 22/07/23',
      frequency: 'Única',
      category: 'Imobilizado',
      amount: 1500000,
    },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Crédito':
        return 'bg-green-100 text-green-800';
      case 'Dependente':
        return 'bg-red-100 text-red-800';
      case 'Imobilizado':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Movimentações</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {movements.map((movement, index) => (
            <div key={index} className="rounded-lg border p-3">
              <div className="mb-2 flex items-start justify-between">
                <div className="font-medium">{movement.type}</div>
                <Badge
                  className={`text-xs ${getCategoryColor(movement.category)}`}
                >
                  {movement.category}
                </Badge>
              </div>

              <div className="mb-1 text-sm text-gray-600">
                {movement.period}
              </div>
              <div className="mb-2 text-sm text-gray-500">
                Frequência: {movement.frequency}
              </div>

              <div className="text-lg font-bold">
                {formatCurrency(movement.amount)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
