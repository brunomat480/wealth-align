import { HistoryHeader } from '@/components/history/history-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Ellipsis } from 'lucide-react';

import { Button } from '@/components/ui/button';
import circleBlue from '@/utils/images/circle-blue.svg';
import circleWhite from '@/utils/images/circle-white.svg';
import circleYellow from '@/utils/images/circle-yellow.svg';
import Image from 'next/image';

export default function HistoryPage() {
  return (
    <div className="container mx-auto mt-20 min-h-screen">
      <HistoryHeader />

      <div className="mt-12 flex items-center justify-between border-b border-gray-700 px-10 py-5">
        <h1 className="text-2xl text-gray-100">Histórico de simulações</h1>

        <Ellipsis className="text-gray-700" />
      </div>

      <div className="mt-10 space-y-7 px-10">
        <Card className="bg-transparent">
          <CardContent className="px-8 py-6">
            <CardHeader className="p-0">
              <div className="flex items-center gap-2">
                <Image
                  src={circleBlue}
                  alt=""
                  width={50}
                  height={50}
                  className="w-10"
                />
                <CardTitle className="text-xl font-normal text-gray-100">
                  Plano original
                </CardTitle>
              </div>
            </CardHeader>

            <div className="itec flex items-end justify-between">
              <div className="mt-6 flex gap-16">
                <div>
                  <span className="text-base font-medium text-gray-500">
                    Data
                  </span>
                  <div className="mt-5 flex flex-col space-y-6">
                    <span className="text-base font-medium text-gray-300">
                      01/02/25
                    </span>
                    <span className="text-base font-medium text-gray-300">
                      01/02/25
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-base font-medium text-gray-500">
                    Patrimônio final
                  </span>
                  <div className="mt-5 flex flex-col space-y-6">
                    <span className="text-base font-medium text-gray-300">
                      R$ 4.132.500
                    </span>
                    <span className="text-base font-medium text-gray-300">
                      R$ 4.132.500
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-base font-medium text-gray-500">
                    Data de Aposentadoria
                  </span>
                  <div className="mt-5 flex flex-col space-y-6 text-center">
                    <span className="text-base font-medium text-gray-300">
                      68
                    </span>
                    <span className="text-base font-medium text-gray-300">
                      68
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-base font-medium text-gray-500">
                    Versão
                  </span>
                  <div className="mt-5 flex flex-col space-y-6 text-center">
                    <span className="text-base font-medium text-gray-300">
                      1
                    </span>
                    <span className="text-base font-medium text-gray-300">
                      2
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col space-y-6 text-center">
                <Button className="rounded-[45px] bg-neutral-700 text-gray-300 hover:bg-neutral-600">
                  Ver no gráfico
                </Button>

                <Button className="rounded-[45px] bg-neutral-700 text-gray-300 hover:bg-neutral-600">
                  Ver no gráfico
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-transparent">
          <CardContent className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Image
                  src={circleYellow}
                  alt=""
                  width={50}
                  height={50}
                  className="w-10"
                />
                <CardTitle className="text-xl font-normal text-gray-100">
                  Adiantar aposentadoria 3 anos
                </CardTitle>
              </div>

              <Button className="rounded-[45px] bg-neutral-700 text-gray-300 hover:bg-neutral-600">
                Ver no gráfico
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-transparent">
          <CardContent className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Image
                  src={circleWhite}
                  alt=""
                  width={50}
                  height={50}
                  className="w-10"
                />
                <CardTitle className="text-xl font-normal text-gray-100">
                  Aposentadoria na praia
                </CardTitle>
              </div>

              <Button className="rounded-[45px] bg-neutral-700 text-gray-300 hover:bg-neutral-600">
                Ver no gráfico
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1">
        <Button
          size="icon"
          className="rounded-full bg-neutral-800 text-white hover:bg-neutral-700"
        >
          <ArrowLeft />
        </Button>

        <span className="text-gray-500">Página 1 de 10</span>

        <Button
          size="icon"
          className="rounded-full bg-neutral-800 text-white hover:bg-neutral-700"
        >
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
