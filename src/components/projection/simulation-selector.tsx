'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Simulation } from '@/types/projection';

interface SimulationSelectorProps {
  simulations: Simulation[];
  activeSimulation: number;
  onSimulationChange: (index: number) => void;
}

export function SimulationSelector({
  simulations,
  activeSimulation,
  onSimulationChange,
}: SimulationSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulações</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {simulations.map((simulation, index) => (
            <div
              key={simulation.id}
              className="flex items-center justify-between"
            >
              <div>
                <div
                  className={`font-medium ${simulation.isCurrent ? 'text-blue-600' : ''}`}
                >
                  {simulation.name}
                </div>
                {simulation.isCurrent && (
                  <div className="text-sm text-gray-500">Realizado</div>
                )}
              </div>

              <div className="flex items-center space-x-2">
                {index === activeSimulation && (
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                )}
                <Button
                  variant={index === activeSimulation ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onSimulationChange(index)}
                >
                  {index === activeSimulation ? 'Ativo' : 'Selecionar'}
                </Button>
              </div>
            </div>
          ))}

          <Button variant="outline" className="mt-2 w-full" size="sm">
            + Adicionar Simulação
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
