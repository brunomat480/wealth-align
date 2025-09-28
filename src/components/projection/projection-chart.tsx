'use client';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useState } from 'react';
import {
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

export function ProjectionChart() {
  const [selectedStatus, setSelectedStatus] = useState('morto');

  const chartData = [
    {
      x: 0,
      realizado: 1000000,
      situacaoAtual: 1000000,
      planoOriginal: 1000000,
    },
    {
      x: 1,
      realizado: 1800000,
      situacaoAtual: 2200000,
      planoOriginal: 2800000,
    },
    {
      x: 2,
      realizado: 2500000,
      situacaoAtual: 3200000,
      planoOriginal: 3500000,
    },
    { x: 3, realizado: null, situacaoAtual: 2800000, planoOriginal: 3200000 },
    { x: 4, realizado: null, situacaoAtual: 2400000, planoOriginal: 2800000 },
    { x: 5, realizado: null, situacaoAtual: 2000000, planoOriginal: 2400000 },
  ];

  const formatYAxis = (value: number) => {
    if (value >= 1000000) {
      return `R$ ${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `R$ ${value / 1000}K`;
    }
    return `R$ ${value}`;
  };

  return (
    <div className="dark mx-auto w-full max-w-6xl rounded-lg p-6">
      <div className="mb-8 flex justify-center">
        <RadioGroup
          value={selectedStatus}
          onValueChange={setSelectedStatus}
          className="flex gap-8"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem
              value="morto"
              id="morto"
              className="border-muted-foreground"
            />
            <Label
              htmlFor="morto"
              className="font-normal text-muted-foreground"
            >
              Morto
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem
              value="invalido"
              id="invalido"
              className="border-muted-foreground"
            />
            <Label
              htmlFor="invalido"
              className="font-normal text-muted-foreground"
            >
              Inválido
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="dark mx-auto w-full max-w-6xl rounded-[32px] bg-neutral-900 p-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-medium text-foreground">
            Projeção Patrimonial
          </h2>
          <div className="flex gap-4">
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground"
            >
              Ver com detalhes
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground"
            >
              Ver como Tabela
            </Button>
          </div>
        </div>

        <div className="relative h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
            >
              <XAxis
                dataKey="x"
                axisLine={false}
                tickLine={false}
                tick={false}
              />
              <YAxis
                domain={[0, 3500000]}
                tickFormatter={formatYAxis}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'rgb(156 163 175)' }}
                ticks={[
                  0, 500000, 1000000, 1500000, 2000000, 2500000, 3000000,
                  3500000,
                ]}
              />

              {[
                0, 500000, 1000000, 1500000, 2000000, 2500000, 3000000, 3500000,
              ].map((value) => (
                <ReferenceLine
                  key={value}
                  y={value}
                  stroke="rgb(64 64 64)"
                  strokeDasharray="2,2"
                  strokeOpacity={0.3}
                />
              ))}

              <Line
                type="monotone"
                dataKey="planoOriginal"
                stroke="rgb(59 130 246)"
                strokeWidth={2}
                strokeDasharray="8,4"
                dot={false}
                connectNulls={false}
              />

              <Line
                type="monotone"
                dataKey="situacaoAtual"
                stroke="rgb(34 197 94)"
                strokeWidth={2}
                strokeDasharray="8,4"
                dot={false}
                connectNulls={false}
              />

              <Line
                type="monotone"
                dataKey="realizado"
                stroke="rgb(249 115 22)"
                strokeWidth={2}
                dot={{ fill: 'rgb(249 115 22)', strokeWidth: 0, r: 4 }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
