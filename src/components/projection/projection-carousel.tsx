'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface FinancialData {
  amount: string;
  percentage?: string;
  year: number;
  age: string;
  label: string;
  chartType: 'gradient' | 'bars';
  chartData?: number[];
}

const financialData: FinancialData[] = [
  {
    amount: 'R$ 2.679.930,00',
    year: 2035,
    age: '45 anos',
    label: 'Hoje',
    chartType: 'gradient',
  },
  {
    amount: 'R$ 3.173.960,00',
    percentage: '+18,37%',
    year: 2035,
    age: '55 anos',
    label: '',
    chartType: 'bars',
    chartData: [
      0.3, 0.5, 0.7, 0.4, 0.6, 0.8, 0.9, 0.7, 0.5, 0.6, 0.8, 0.4, 0.7, 0.9, 0.6,
      0.5, 0.8, 0.7, 0.4, 0.6, 0.9, 0.5, 0.7, 0.8, 0.6, 0.4, 0.9, 0.7, 0.5, 0.8,
    ],
  },
  {
    amount: 'R$ 2.173.960,00',
    percentage: '+10,25%',
    year: 2045,
    age: '65 anos',
    label: '',
    chartType: 'bars',
    chartData: [
      0.4, 0.6, 0.8, 0.5, 0.7, 0.9, 0.6, 0.4, 0.8, 0.7, 0.5, 0.9, 0.6, 0.8, 0.4,
      0.7, 0.9, 0.5, 0.6, 0.8, 0.7, 0.4, 0.9, 0.6, 0.5, 0.8, 0.7, 0.9, 0.4, 0.6,
    ],
  },
];

export function ProjectionCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % financialData.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + financialData.length) % financialData.length
    );
  };

  const GradientChart = () => (
    <div className="h-16 max-w-80 overflow-hidden rounded-lg">
      <div className="h-full w-full bg-gradient-to-r from-cyan-400 via-teal-500 to-blue-900"></div>
    </div>
  );

  const BarChart = ({ data = Array(32) }: { data: number[] }) => (
    <div className="flex h-16 max-w-80 items-end gap-1 rounded-sm bg-gray-900 p-1">
      {data.fill(1).map((value, index) => {
        const totalBars = ([] as number[]).fill(1).length;
        const position = index / (totalBars - 1);

        let gradientClass = '';
        if (position < 0.5) {
          gradientClass = 'bg-gradient-to-r from-blue-600 to-cyan-400';
        } else {
          gradientClass = 'bg-gradient-to-r from-cyan-400 to-blue-800';
        }

        return (
          <div
            key={index}
            className={`flex-1 ${gradientClass} w-2 rounded-full`}
            style={{ height: `${value * 100}%` }}
          />
        );
      })}
    </div>
  );

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="flex max-w-6xl overflow-hidden">
        <div
          className="flex max-w-80 transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {financialData.map((item, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <Card className="h-44 max-w-80 rounded-none border-b-0 border-t-0 border-gray-500 bg-black px-3 py-0">
                <div className="flex flex-col">
                  <div className="mb-4 flex items-baseline gap-2">
                    <span className="text-xl font-semibold text-white">
                      {item.amount}
                    </span>
                    {item.percentage && (
                      <span className="text-sm font-medium text-cyan-400">
                        {item.percentage}
                      </span>
                    )}
                  </div>

                  <div className="mb-4 flex-1 border-b border-gray-500 pb-2">
                    {item.chartType === 'gradient' ? (
                      <GradientChart />
                    ) : (
                      <BarChart data={item.chartData || []} />
                    )}
                  </div>

                  <div className="text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <span>{item.year}</span>
                      {item.label && (
                        <>
                          <span className="text-cyan-400">{item.label}</span>
                        </>
                      )}
                    </div>
                    <div className="font-medium text-cyan-400">{item.age}</div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute -left-8 top-1/2 -translate-x-4 -translate-y-1/2 border-gray-600 bg-gray-800 hover:bg-gray-700"
        onClick={prevSlide}
        disabled={currentIndex === 0}
      >
        <ChevronLeft className="h-4 w-4 text-white" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-8 top-1/2 -translate-y-1/2 translate-x-4 border-gray-600 bg-gray-800 hover:bg-gray-700"
        onClick={nextSlide}
        disabled={currentIndex === financialData.length - 1}
      >
        <ChevronRight className="h-4 w-4 text-white" />
      </Button>
    </div>
  );
}
