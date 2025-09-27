'use client';

import { ProjectionCarousel } from '@/components/projection/projection-carousel';
import { LifeStatus, ViewMode } from '@/types/projection';
import { useState } from 'react';
import { ProjectionChart } from './projection-chart';
import { ClientHeader, mockClients } from './projection-header';
import { ProjectionTimeline } from './projection-timeline';

// interface ProjectionDashboardProps {
//   // initialData: ProjectionData[];
// }

export function ProjectionDashboard(
  {
    // initialData
  }
) {
  const [lifeStatus, setLifeStatus] = useState<LifeStatus>('alive');
  const [viewMode, setViewMode] = useState<ViewMode>('chart');
  const [activeTab, setActiveTab] = useState<
    'plano-original' | 'situacao-atual'
  >('plano-original');
  const [selectedClientId, setSelectedClientId] = useState('1');

  // const simulations: Simulation[] = [
  //   {
  //     id: '1',
  //     name: 'Plano Original',
  //     date: new Date('2025-05-01'),
  //     isCurrent: false,
  //     isOriginal: true,
  //     data: initialData,
  //   },
  //   {
  //     id: '2',
  //     name: 'Situação atual 05/2025',
  //     date: new Date('2025-05-01'),
  //     isCurrent: true,
  //     isOriginal: false,
  //     data: initialData.map((item, index) => ({
  //       ...item,
  //       totalPatrimony: index === 0 ? 2679930 : item.totalPatrimony * 0.85,
  //     })),
  //   },
  // ];

  // const currentSimulation = simulations.find((sim) =>
  //   activeTab === 'plano-original' ? sim.isOriginal : sim.isCurrent
  // );

  return (
    <div className="min-h-screen dark:bg-gray-900">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center">
          <ClientHeader
            clients={mockClients}
            selectedClientId={selectedClientId}
            onClientChange={setSelectedClientId}
          />

          <ProjectionCarousel />
        </div>

        <div className="mb-6 flex space-x-4">
          <button
            className={`rounded-t-lg px-4 py-2 font-medium ${
              activeTab === 'plano-original'
                ? 'border-l border-r border-t border-gray-200 bg-white text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('plano-original')}
          >
            Plano Original
          </button>
          <button
            className={`rounded-t-lg px-4 py-2 font-medium ${
              activeTab === 'situacao-atual'
                ? 'border-l border-r border-t border-gray-200 bg-white text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('situacao-atual')}
          >
            Situação atual 05/2025
          </button>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center space-x-4 border-b border-gray-200 p-6">
            <span className="text-sm font-medium">Status:</span>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={lifeStatus === 'dead'}
                onChange={(e) =>
                  setLifeStatus(e.target.checked ? 'dead' : 'alive')
                }
                className="rounded border-gray-300"
              />
              <span className="text-sm">Morto</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={lifeStatus === 'invalid'}
                onChange={(e) =>
                  setLifeStatus(e.target.checked ? 'invalid' : 'alive')
                }
                className="rounded border-gray-300"
              />
              <span className="text-sm">Inválido</span>
            </label>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
              <div className="lg:col-span-3">
                <ProjectionChart
                  // data={currentSimulation?.data || initialData}
                  viewMode={viewMode}
                  // lifeStatus={lifeStatus}
                />

                <div className="mt-6 flex justify-center space-x-3">
                  <button
                    className={`rounded-lg border px-4 py-2 text-sm ${
                      viewMode === 'details'
                        ? 'border-blue-300 bg-blue-100 text-blue-700'
                        : 'border-gray-300 bg-gray-100 text-gray-700'
                    }`}
                    onClick={() => setViewMode('details')}
                  >
                    Ver com detalhes
                  </button>
                  <button
                    className={`rounded-lg border px-4 py-2 text-sm ${
                      viewMode === 'table'
                        ? 'border-blue-300 bg-blue-100 text-blue-700'
                        : 'border-gray-300 bg-gray-100 text-gray-700'
                    }`}
                    onClick={() => setViewMode('table')}
                  >
                    Ver como Tabela
                  </button>
                </div>

                <div className="mt-8">
                  <ProjectionTimeline
                  // lifeStatus={lifeStatus}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <div className="text-sm font-medium text-blue-800">
                    R$ 2.679.930,00
                  </div>
                  <div className="text-2xl font-bold text-blue-900">2025</div>
                  <div className="text-sm text-blue-700">45 anos</div>
                </div>

                <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                  <div className="text-sm font-medium text-green-800">
                    R$ 3.173.960,00 +18,37%
                  </div>
                  <div className="text-2xl font-bold text-green-900">2035</div>
                  <div className="text-sm text-green-700">55 anos</div>
                </div>

                <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                  <div className="text-sm font-medium text-orange-800">
                    R$ 4.500.000,00 +10,30%
                  </div>
                  <div className="text-2xl font-bold text-orange-900">2045</div>
                  <div className="text-sm text-orange-700">65 anos</div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <div className="text-sm font-medium text-orange-800">
                      Sugestão
                    </div>
                    <div className="mt-1 text-xs text-orange-700">
                      Economize R$ 4.110 por 24 meses para voltar ao plano
                      original
                    </div>
                    <button className="mt-2 rounded border border-orange-300 bg-orange-100 px-3 py-1 text-xs text-orange-700">
                      Acertar
                    </button>
                  </div>

                  <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
                    <div className="text-sm font-medium text-orange-800">
                      Sugestão
                    </div>
                    <div className="mt-1 text-xs text-orange-700">
                      Adie sua aposentadoria em 2 anos para voltar ao plano
                      original
                    </div>
                    <button className="mt-2 rounded border border-orange-300 bg-orange-100 px-3 py-1 text-xs text-orange-700">
                      Acertar
                    </button>
                  </div>
                </div>

                <div className="text-center">
                  <button className="rounded border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200">
                    + Adicionar Simulação
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
