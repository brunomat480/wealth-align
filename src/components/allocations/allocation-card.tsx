'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Allocation } from '@/types/allocation';
import { EllipsisVertical, Pencil } from 'lucide-react';
import { useState } from 'react';

interface AllocationCardProps {
  allocation: Allocation;
  onUpdateValue: (id: string, value: number) => void;
  // onViewHistory: () => void;
  onEdit: () => void;
}

export function AllocationCard({
  allocation,
  onUpdateValue,
  // onViewHistory,
  onEdit,
}: AllocationCardProps) {
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [newValue, setNewValue] = useState('');

  const getTypeLabel = (type: string) => {
    return type === 'financial' ? 'Financeira Manual' : 'Imobilizada';
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR');
  };

  const handleUpdateConfirm = () => {
    if (newValue && !isNaN(Number(newValue))) {
      onUpdateValue(allocation.id, Number(newValue));
      setIsUpdateModalOpen(false);
      setNewValue('');
    }
  };

  const handleOpenUpdateModal = () => {
    setNewValue(allocation.currentValue.toString());
    setIsUpdateModalOpen(true);
  };

  return (
    <>
      <Card className="relative mb-4 ml-8 rounded-[15px]">
        <CardContent className="rounded-[15px] bg-neutral-900 p-4 px-5 py-2.5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-4">
                <h3 className="e text-lg font-semibold text-gray-100">
                  {allocation.name}
                </h3>
                <Badge
                  variant="outline"
                  className={`rounded-[35px] text-xs ${allocation.type === 'financial' ? 'bg-green-100 text-green-600' : 'bg-green-100 text-green-600'}`}
                >
                  {getTypeLabel(allocation.type)}
                </Badge>
              </div>

              <div className="space-y-1">
                {allocation.uniqueUpdate ? (
                  <div className="text-xs text-gray-500">Atualização única</div>
                ) : (
                  <div className="text-xs text-gray-100">
                    Início: {formatDate(allocation.lastUpdate)}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-28">
              <Button
                className="rounded-[40px] border border-orange-600 bg-orange-50 px-6 text-xs font-normal text-orange-600 hover:bg-orange-100"
                onClick={handleOpenUpdateModal}
              >
                <Pencil />
                Atualizar
              </Button>

              <div className="flex items-center gap-4">
                <div className="text-end">
                  <div className="mb-2 text-2xl font-normal text-gray-100">
                    {formatCurrency(allocation.currentValue)}
                  </div>

                  <div>
                    <span className="text-sm text-orange-600">
                      Última atualização: 10/06/2025
                    </span>
                  </div>
                </div>

                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger
                    asChild
                    className="cursor-pointer rounded-sm p-0.5 hover:bg-white/10"
                  >
                    <EllipsisVertical className="text-blue-900" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="z-10 w-56 rounded bg-black"
                  >
                    <DropdownMenuItem className="text-gray-300" asChild>
                      <button onClick={onEdit} className="w-full">
                        Editar simulação
                      </button>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-gray-300">
                      Deletar simulação
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-gray-300">
                      Criar nova versão
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isUpdateModalOpen} onOpenChange={setIsUpdateModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Atualizar Valor</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="newValue" className="text-right">
                Novo valor para {allocation.name}
              </Label>
              <Input
                id="newValue"
                type="number"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Digite o novo valor"
                className="mt-2"
              />
            </div>

            <div className="text-sm text-muted-foreground">
              Valor atual: {formatCurrency(allocation.currentValue)}
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsUpdateModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleUpdateConfirm}>Confirmar Atualização</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
