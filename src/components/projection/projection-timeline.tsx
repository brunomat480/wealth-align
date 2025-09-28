'use client';

export function ProjectionTimeline() {
  const timelineData = {
    salary: [
      { year: 2025, age: 45, label: 'CLT: R$ 15.000', value: 'R$ 15.000' },
      {
        year: 2030,
        age: 50,
        label: 'CLT: R$ 15.000\nAutônomo: R$ 5.000',
        value: 'R$ 20.000',
      },
      { year: 2035, age: 55, label: 'Autônomo: R$ 35.000', value: 'R$ 35.000' },
      { year: 2045, age: 65, label: 'Aposentadoria', value: '' },
    ],
    costOfLiving: [
      { year: 2025, age: 45, value: 'R$ 8.000' },
      { year: 2030, age: 50, value: 'R$ 12.000' },
      { year: 2035, age: 55, value: 'R$ 20.000' },
      { year: 2045, age: 65, value: 'R$ 10.000' },
      { year: 2055, age: 75, value: 'R$ 15.000' },
    ],
  };

  const years = [2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060];
  const ages = [45, 50, 55, 60, 65, 70, 75, 80];

  return (
    <div className="w-full p-8 text-white">
      <h1 className="mb-8 text-2xl font-normal text-green-400">Timeline</h1>

      <div className="space-y-12">
        <div className="relative">
          <div className="mb-4 flex justify-start space-x-8">
            {timelineData.salary.map((item, index) => (
              <div key={index} className="relative">
                <div className="whitespace-pre-line text-sm leading-tight text-green-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-2 flex items-center">
            <span className="mr-4 w-16 text-sm text-green-400">Salário</span>
            <div className="relative flex-1">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-600"></div>

              {years.map((year, index) => (
                <div
                  key={year}
                  className="absolute top-1/2"
                  style={{ left: `${(index / (years.length - 1)) * 100}%` }}
                >
                  <div className="-mt-1.5 h-3 w-0.5 bg-gray-400"></div>
                </div>
              ))}

              {timelineData.salary.map((item, index) => {
                const yearIndex = years.indexOf(item.year);
                return (
                  <div
                    key={index}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
                    style={{
                      left: `${(yearIndex / (years.length - 1)) * 100}%`,
                    }}
                  >
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex">
          <div className="w-16"></div>
          <div className="relative flex-1">
            {years.map((year, index) => (
              <div
                key={year}
                className="absolute -translate-x-1/2 transform"
                style={{ left: `${(index / (years.length - 1)) * 100}%` }}
              >
                <div className="text-sm font-medium text-white">{year}</div>
                <div className="text-center text-sm text-gray-400">
                  {ages[index]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="mb-2 flex items-center">
            <span className="mr-4 w-16 text-sm text-red-400">
              Custo de vida
            </span>
            <div className="relative flex-1">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-600"></div>

              {years.map((year, index) => (
                <div
                  key={year}
                  className="absolute top-1/2"
                  style={{ left: `${(index / (years.length - 1)) * 100}%` }}
                >
                  <div className="-mt-1.5 h-3 w-0.5 bg-gray-400"></div>
                </div>
              ))}

              {timelineData.costOfLiving.map((item, index) => {
                const yearIndex = years.indexOf(item.year);
                return (
                  <div
                    key={index}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
                    style={{
                      left: `${(yearIndex / (years.length - 1)) * 100}%`,
                    }}
                  >
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex">
            <div className="w-16"></div>
            <div className="relative flex-1">
              {timelineData.costOfLiving.map((item, index) => {
                const yearIndex = years.indexOf(item.year);
                return (
                  <div
                    key={index}
                    className="absolute -translate-x-1/2 transform"
                    style={{
                      left: `${(yearIndex / (years.length - 1)) * 100}%`,
                    }}
                  >
                    <div className="text-sm font-medium text-red-400">
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
