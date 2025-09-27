'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function ProjectionSuggestions() {
  const suggestions = [
    {
      id: 1,
      description:
        'Economize R$ 4.110 por 24 meses para voltar ao plano original',
      action: 'Acertar',
    },
    {
      id: 2,
      description:
        'Adie sua aposentadoria em 2 anos para voltar ao plano original',
      action: 'Acertar',
    },
  ];

  return (
    <div className="mt-6 space-y-4">
      {suggestions.map((suggestion) => (
        <Card key={suggestion.id} className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-orange-800">Sugestão</div>
                <div className="text-sm text-orange-700">
                  {suggestion.description}
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-orange-300 text-orange-700"
              >
                {suggestion.action}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
