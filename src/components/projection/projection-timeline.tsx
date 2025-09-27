'use client';

// interface ProjectionTimelineProps {
//   lifeStatus: LifeStatus;
// }

export function ProjectionTimeline(
  {
    // lifeStatus
  }
) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h3 className="mb-4 font-semibold text-gray-900">Timeline</h3>

      {/* Eventos da Timeline */}
      <div className="mb-6 space-y-4">
        <div className="flex items-start space-x-3">
          <div className="flex flex-col items-center">
            <div className="h-3 w-3 rounded-full bg-blue-500"></div>
            <div className="mt-1 h-12 w-0.5 bg-gray-300"></div>
          </div>
          <div>
            <div className="font-medium">CLT: R$ 15.000</div>
            <div className="font-medium">Autônomo: R$ 5.000</div>
            <div className="text-sm text-gray-500">2025 • 45 anos</div>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="flex flex-col items-center">
            <div className="h-3 w-3 rounded-full bg-blue-500"></div>
            <div className="mt-1 h-12 w-0.5 bg-gray-300"></div>
          </div>
          <div>
            <div className="font-medium">Autônomo: R$ 35.000</div>
            <div className="text-sm text-gray-500">2030 • 50 anos</div>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="mt-1 h-3 w-3 rounded-full bg-blue-500"></div>
          <div>
            <div className="font-medium">Aposentadoria</div>
            <div className="text-sm text-gray-500">2045 • 65 anos</div>
          </div>
        </div>
      </div>

      {/* Tabela de Salário e Idades - EXATAMENTE como na imagem */}
      <div>
        <h4 className="mb-3 font-medium text-gray-900">Salário</h4>

        {/* Linha de Anos */}
        <div className="mb-2 grid grid-cols-9 gap-1 text-sm">
          <div className="font-medium text-gray-600">Ano</div>
          <div className="text-center">2025</div>
          <div className="text-center">2030</div>
          <div className="text-center">2035</div>
          <div className="text-center">2040</div>
          <div className="text-center">2045</div>
          <div className="text-center">2050</div>
          <div className="text-center">2055</div>
          <div className="text-center">2060</div>
        </div>

        {/* Linha de Idades */}
        <div className="mb-4 grid grid-cols-9 gap-1 border-b pb-3 text-sm">
          <div className="font-medium text-gray-600">Idade</div>
          <div className="text-center">45</div>
          <div className="text-center">50</div>
          <div className="text-center">55</div>
          <div className="text-center">60</div>
          <div className="text-center">65</div>
          <div className="text-center">70</div>
          <div className="text-center">75</div>
          <div className="text-center">80</div>
        </div>

        {/* Custo de Vida */}
        <div>
          <h4 className="mb-2 font-medium text-gray-900">Custo de vida</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">R$ 8.000</span>
              <span className="text-gray-500">2025-2030</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">R$ 12.000</span>
              <span className="text-gray-500">2030-2035</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">R$ 20.000</span>
              <span className="text-gray-500">2035-2040</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">R$ 10.000</span>
              <span className="text-gray-500">2040-2045</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-medium">R$ 15.000</span>
              <span className="text-gray-500">2045+</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
