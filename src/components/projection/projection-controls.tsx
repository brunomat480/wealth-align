'use client';

import { Button } from '@/components/ui/button';
import { LifeStatus, ViewMode } from '@/types/projection';

interface ProjectionControlsProps {
  lifeStatus: LifeStatus;
  onLifeStatusChange: (status: LifeStatus) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function ProjectionControls({
  lifeStatus,
  onLifeStatusChange,
  viewMode,
  onViewModeChange,
}: ProjectionControlsProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      {/* Status de Vida */}
      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={lifeStatus === 'dead'}
            onChange={(e) =>
              onLifeStatusChange(e.target.checked ? 'dead' : 'alive')
            }
            className="rounded border-gray-300"
          />
          <span>Morto</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={lifeStatus === 'invalid'}
            onChange={(e) =>
              onLifeStatusChange(e.target.checked ? 'invalid' : 'alive')
            }
            className="rounded border-gray-300"
          />
          <span>Inválido</span>
        </label>
      </div>

      {/* Controles de Visualização */}
      <div className="flex space-x-2">
        <Button
          variant={viewMode === 'details' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onViewModeChange('details')}
        >
          Ver com detalhes
        </Button>
        <Button
          variant={viewMode === 'table' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onViewModeChange('table')}
        >
          Ver como Tabela
        </Button>
      </div>
    </div>
  );
}
