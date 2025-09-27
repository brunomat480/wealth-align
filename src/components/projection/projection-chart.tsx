'use client';

import { Button } from '@/components/ui/button';
import { ViewMode } from '@/types/projection';
import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface ProjectionChartProps {
  // data: ProjectionData[];
  viewMode: ViewMode;
  // lifeStatus: LifeStatus;
}

export function ProjectionChart({
  // data,
  viewMode,
  // lifeStatus,
}: ProjectionChartProps) {
  const [chartType, setChartType] = useState<'line' | 'area'>('line');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Dados do gráfico - EXATAMENTE como na imagem
  const chartData = [
    {
      year: 2025,
      total: 2679930,
      financial: 1600000,
      immobilized: 1079930,
      age: 45,
    },
    {
      year: 2030,
      total: 3173960,
      financial: 2000000,
      immobilized: 1173960,
      age: 50,
    },
    {
      year: 2035,
      total: 3800000,
      financial: 2500000,
      immobilized: 1300000,
      age: 55,
    },
    {
      year: 2040,
      total: 4200000,
      financial: 2800000,
      immobilized: 1400000,
      age: 60,
    },
    {
      year: 2045,
      total: 4500000,
      financial: 3000000,
      immobilized: 1500000,
      age: 65,
    },
    {
      year: 2050,
      total: 4800000,
      financial: 3200000,
      immobilized: 1600000,
      age: 70,
    },
    {
      year: 2055,
      total: 5000000,
      financial: 3300000,
      immobilized: 1700000,
      age: 75,
    },
    {
      year: 2060,
      total: 5200000,
      financial: 3400000,
      immobilized: 1800000,
      age: 80,
    },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded border border-gray-300 bg-white p-3 shadow-lg">
          <p className="font-bold">{`Ano: ${label}`}</p>
          <p className="text-blue-600">{`Total: ${formatCurrency(payload[0].value)}`}</p>
          <p className="text-green-600">{`Financeiro: ${formatCurrency(payload[1]?.value || 0)}`}</p>
          <p className="text-orange-600">{`Imobilizado: ${formatCurrency(payload[2]?.value || 0)}`}</p>
        </div>
      );
    }
    return null;
  };

  // View de Tabela
  if (viewMode === 'table') {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Projeção Patrimonial</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setChartType('line')}
          >
            Voltar ao Gráfico
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="border-b px-4 py-2 text-left">Ano</th>
                <th className="border-b px-4 py-2 text-left">Idade</th>
                <th className="border-b px-4 py-2 text-right">
                  Patrimônio Total
                </th>
                <th className="border-b px-4 py-2 text-right">Financeiro</th>
                <th className="border-b px-4 py-2 text-right">Imobilizado</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((item, index) => (
                <tr
                  key={item.year}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="border-b px-4 py-2">{item.year}</td>
                  <td className="border-b px-4 py-2">{item.age} anos</td>
                  <td className="border-b px-4 py-2 text-right font-medium">
                    {formatCurrency(item.total)}
                  </td>
                  <td className="border-b px-4 py-2 text-right">
                    {formatCurrency(item.financial)}
                  </td>
                  <td className="border-b px-4 py-2 text-right">
                    {formatCurrency(item.immobilized)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // View de Detalhes
  if (viewMode === 'details') {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            Projeção Patrimonial - Detalhes
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setChartType('line')}
          >
            Voltar ao Gráfico
          </Button>
        </div>

        {/* Cards de Dados - EXATAMENTE como na imagem */}
        <div className="mb-6 grid grid-cols-3 gap-4">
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
        </div>

        {/* Gráfico de Área Empilhada */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" stroke="#666" fontSize={12} />
              <YAxis
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `R$ ${value / 1000000}M`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="financial"
                stackId="1"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.6}
                name="Financeiro"
              />
              <Area
                type="monotone"
                dataKey="immobilized"
                stackId="1"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.6}
                name="Imobilizado"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  // View Principal do Gráfico - EXATAMENTE como na imagem
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Projeção Patrimonial</h2>
        {chartType === 'area' && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setChartType('line')}
          >
            Voltar ao Gráfico Linear
          </Button>
        )}
      </div>

      {/* Gráfico Principal */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
              <XAxis dataKey="year" stroke="#666" fontSize={12} />
              <YAxis
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `R$ ${value / 1000000}M`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="financial"
                stackId="1"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="immobilized"
                stackId="1"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.6}
              />
            </AreaChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
              <XAxis dataKey="year" stroke="#666" fontSize={12} />
              <YAxis
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => `R$ ${value / 1000000}M`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: '#1D4ED8' }}
              />
              <Line
                type="monotone"
                dataKey="financial"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: '#10B981', r: 3 }}
                strokeDasharray="5 5"
              />
              <Line
                type="monotone"
                dataKey="immobilized"
                stroke="#F59E0B"
                strokeWidth={2}
                dot={{ fill: '#F59E0B', r: 3 }}
                strokeDasharray="5 5"
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legenda - EXATAMENTE como na imagem */}
      <div className="mt-4 flex justify-center space-x-6 text-sm">
        <div className="flex items-center">
          <div className="mr-2 h-3 w-3 rounded-full bg-blue-500"></div>
          <span>Patrimônio Total</span>
        </div>
        <div className="flex items-center">
          <div className="mr-2 h-3 w-3 rounded-full bg-green-500"></div>
          <span>Financeiro</span>
        </div>
        <div className="flex items-center">
          <div className="mr-2 h-3 w-3 rounded-full bg-orange-500"></div>
          <span>Imobilizado</span>
        </div>
      </div>

      {/* Botões de Visualização - ABAIXO do gráfico como na imagem */}
      <div className="mt-6 flex justify-center space-x-3">
        <button
          className={`rounded-lg border px-4 py-2 text-sm ${
            chartType === 'line'
              ? 'border-blue-300 bg-blue-100 text-blue-700'
              : 'border-gray-300 bg-gray-100 text-gray-700'
          }`}
          onClick={() => setChartType('line')}
        >
          Gráfico Linear
        </button>
        <button
          className={`rounded-lg border px-4 py-2 text-sm ${
            chartType === 'area'
              ? 'border-blue-300 bg-blue-100 text-blue-700'
              : 'border-gray-300 bg-gray-100 text-gray-700'
          }`}
          onClick={() => setChartType('area')}
        >
          Gráfico de Área
        </button>
      </div>
    </div>
  );
}
