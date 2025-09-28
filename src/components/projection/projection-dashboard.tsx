'use client';

import { ProjectionCarousel } from '@/components/projection/projection-carousel';
import { ProjectionTimeline } from '@/components/projection/projection-timeline';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDown, ArrowUp, MoreHorizontal, Plus } from 'lucide-react';
import { useState } from 'react';
import { ProjectionChart } from './projection-chart';
import { ClientHeader, mockClients } from './projection-header';

// interface ProjectionDashboardProps {
//   // initialData: ProjectionData[];
// }

export function ProjectionDashboard(
  {
    // initialData
  }
) {
  // const [lifeStatus, setLifeStatus] = useState<LifeStatus>('alive');
  // const [viewMode, setViewMode] = useState<ViewMode>('chart');
  // const [activeTab, setActiveTab] = useState<
  //   'plano-original' | 'situacao-atual'
  // >('plano-original');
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

        <div className="p-6">
          <div className="lg:col-span-3">
            <div className="flex items-center">
              <ProjectionChart
              // data={currentSimulation?.data || initialData}
              // viewMode={viewMode}
              // lifeStatus={lifeStatus}
              />
              <div className="space-y-6">
                <Card className="w-[350px] min-w-80 rounded-[32px] border-0 border-blue-200 bg-neutral-900 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                      <Badge
                        variant="outline"
                        className="border-0 border-blue-200 bg-green-800 text-green-500"
                      >
                        Sugestão
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <p className="text-sm text-gray-200">
                        Economize R$ 4.110 por 24 meses para voltar ao plano
                        original
                      </p>

                      <div className="flex justify-end">
                        <Button className="rounded-[45px] bg-neutral-700 text-gray-500 hover:bg-neutral-600">
                          Aceitar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="w-[350px] min-w-80 rounded-[32px] border-0 border-blue-200 bg-neutral-900 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                      <Badge
                        variant="outline"
                        className="border-0 border-blue-200 bg-green-800 text-green-500"
                      >
                        Sugestão
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <p className="text-sm text-gray-200">
                        Adie sua aposentadoria em 2 anos para voltar ao plano
                        original
                      </p>

                      <div className="flex justify-end">
                        <Button className="rounded-[45px] bg-neutral-700 text-gray-500 hover:bg-neutral-600">
                          Aceitar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="outline"
                className="flex items-center gap-2 border-blue-500 bg-transparent text-blue-400 hover:bg-transparent hover:text-blue-400"
              >
                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                Plano Original
                <MoreHorizontal className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2 border-green-500 bg-transparent text-green-400 hover:bg-transparent hover:text-green-400"
              >
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                Situação atual 05/2025
                <MoreHorizontal className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2 border-orange-500 bg-transparent text-orange-400 hover:bg-transparent hover:text-orange-400"
              >
                <div className="h-3 w-3 rounded-full bg-orange-500"></div>
                Realizado
              </Button>

              <Button
                variant="ghost"
                className="flex items-center gap-2 bg-transparent text-muted-foreground hover:bg-transparent hover:text-muted-foreground"
              >
                <Plus className="h-4 w-4" />
                Adicionar Simulação
              </Button>
            </div>
          </div>
        </div>

        <ProjectionTimeline />

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-normal text-green-400">
              Movimentação
            </span>

            <div className="space-x-2">
              <Button className="rounded-[47px] bg-neutral-800 text-neutral-500 hover:bg-gray-100">
                Financeiras
              </Button>

              <Button className="rounded-[47px] bg-gray-100 text-neutral-500 hover:bg-gray-100">
                Financeiras
              </Button>
            </div>
          </div>

          <div className="mt-4 flex gap-4">
            <div className="w-full space-y-4">
              <Card className="rounded-[15px] border-green-500">
                <CardContent className="rounded-[15px] bg-stone-900 px-10 py-6">
                  <CardHeader className="p-0">
                    <CardTitle className="text-2xl font-medium text-gray-300">
                      Herança
                    </CardTitle>
                  </CardHeader>

                  <div className="flex items-end justify-between">
                    <ul className="mt-3">
                      <li className="text-sm font-bold text-gray-500">
                        09/07/23 - 22/07/23
                      </li>
                      <li className="text-sm font-medium text-gray-500">
                        Frequência: Única
                      </li>
                      <li className="text-sm font-bold text-gray-500">
                        Crédito
                      </li>
                    </ul>

                    <span className="flex items-center gap-3 text-xl font-bold text-green-600">
                      <ArrowUp className="size-6" />
                      R$ 220.000
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[15px] border-green-500">
                <CardContent className="rounded-[15px] bg-stone-900 px-10 py-6">
                  <CardHeader className="p-0">
                    <CardTitle className="text-2xl font-medium text-gray-300">
                      Comissão
                    </CardTitle>
                  </CardHeader>

                  <div className="flex items-end justify-between">
                    <ul className="mt-3">
                      <li className="text-sm font-bold text-gray-500">
                        09/07/23 - 22/07/23
                      </li>
                      <li className="text-sm font-medium text-gray-500">
                        Frequência: Anual
                      </li>
                      <li className="text-sm font-bold text-gray-500">
                        Crédito
                      </li>
                    </ul>

                    <span className="flex items-center gap-3 text-xl font-bold text-green-600">
                      <ArrowUp className="size-6" />
                      R$ 500.000
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="w-full">
              <Card className="rounded-[15px] border-green-500">
                <CardContent className="rounded-[15px] bg-stone-900 px-10 py-6">
                  <CardHeader className="p-0">
                    <CardTitle className="text-2xl font-medium text-gray-300">
                      Custo do filho
                    </CardTitle>
                  </CardHeader>

                  <div className="flex items-end justify-between">
                    <ul className="mt-3">
                      <li className="text-sm font-bold text-gray-500">
                        09/07/23 - 22/07/43
                      </li>
                      <li className="text-sm font-medium text-gray-500">
                        Frequência: Mensal
                      </li>
                      <li className="text-sm font-bold text-gray-500">
                        Dependente
                      </li>
                    </ul>

                    <span className="flex items-center gap-3 text-xl font-bold text-red-400">
                      <ArrowDown className="size-6" />
                      R$ 1.500
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-6">
            <span className="text-2xl font-normal text-green-400">Seguros</span>
            <div className="mt-4 flex gap-4">
              <Card className="w-full rounded-[15px] border-green-500">
                <CardContent className="rounded-[15px] bg-stone-900 px-10 py-6">
                  <CardHeader className="p-0">
                    <CardTitle className="text-2xl font-medium text-gray-300">
                      Herança
                    </CardTitle>
                  </CardHeader>

                  <div className="flex items-end justify-between">
                    <ul className="mt-3">
                      <li className="text-sm font-bold text-gray-500">
                        09/07/23 - 22/07/23
                      </li>
                      <li className="text-sm font-medium text-gray-500">
                        Frequência: Única
                      </li>
                      <li className="text-sm font-bold text-gray-500">
                        Crédito
                      </li>
                    </ul>

                    <span className="flex items-center gap-3 text-xl font-bold text-purple-600">
                      R$ 220.000
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="w-full rounded-[15px] border-green-500">
                <CardContent className="rounded-[15px] bg-stone-900 px-10 py-6">
                  <CardHeader className="p-0">
                    <CardTitle className="text-2xl font-medium text-gray-300">
                      Comissão
                    </CardTitle>
                  </CardHeader>

                  <div className="flex items-end justify-between">
                    <ul className="mt-3">
                      <li className="text-sm font-bold text-gray-500">
                        09/07/23 - 22/07/23
                      </li>
                      <li className="text-sm font-medium text-gray-500">
                        Frequência: Anual
                      </li>
                      <li className="text-sm font-bold text-gray-500">
                        Crédito
                      </li>
                    </ul>

                    <span className="flex items-center gap-3 text-xl font-bold text-purple-600">
                      R$ 500.000
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
