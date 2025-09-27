// 'use client';

// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import { Allocation } from '@/types/allocation';
// import { format } from 'date-fns';
// import { ptBR } from 'date-fns/locale';
// import { Edit } from 'lucide-react';

// interface AllocationHistoryProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   allocation: Allocation;
//   onEditRecord?: (recordIndex: number) => void;
// }

// export function AllocationHistory({
//   open,
//   onOpenChange,
//   allocation,
//   onEditRecord,
// }: AllocationHistoryProps) {
//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat('pt-BR', {
//       style: 'currency',
//       currency: 'BRL',
//     }).format(value);
//   };

//   const getTypeLabel = (type: string) => {
//     return type === 'financial' ? 'Financeira Manual' : 'Imobilizada';
//   };

//   const sortedHistory = [...allocation.history].sort(
//     (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
//   );

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="flex items-center justify-between">
//             <span>Histórico - {allocation.name}</span>
//             <Badge
//               variant={
//                 allocation.type === 'financial' ? 'default' : 'secondary'
//               }
//             >
//               {getTypeLabel(allocation.type)}
//             </Badge>
//           </DialogTitle>
//         </DialogHeader>

//         <div className="space-y-6">
//           {/* Informações Gerais */}
//           <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
//             <div>
//               <div className="text-sm font-medium text-muted-foreground">
//                 Valor Atual
//               </div>
//               <div className="text-lg font-bold">
//                 {formatCurrency(allocation.currentValue)}
//               </div>
//             </div>
//             <div>
//               <div className="text-sm font-medium text-muted-foreground">
//                 Última Atualização
//               </div>
//               <div className="text-lg font-bold">
//                 {format(allocation.lastUpdate, 'dd/MM/yyyy', { locale: ptBR })}
//               </div>
//             </div>
//             <div>
//               <div className="text-sm font-medium text-muted-foreground">
//                 Status
//               </div>
//               <div className="text-lg font-bold">
//                 {allocation.financed ? (
//                   <Badge
//                     variant="outline"
//                     className="bg-orange-100 text-orange-800"
//                   >
//                     Financiado
//                   </Badge>
//                 ) : (
//                   <Badge variant="outline">Regular</Badge>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Tabela de Histórico */}
//           <div>
//             <h4 className="font-semibold mb-3">Timeline de Atualizações</h4>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>Data</TableHead>
//                   <TableHead>Valor</TableHead>
//                   <TableHead>Status</TableHead>
//                   {allocation.financed && (
//                     <TableHead>Detalhes do Financiamento</TableHead>
//                   )}
//                   <TableHead className="w-20">Ações</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {sortedHistory.map((record, index) => (
//                   <TableRow key={index}>
//                     <TableCell className="font-medium">
//                       {format(record.date, 'dd/MM/yyyy', { locale: ptBR })}
//                     </TableCell>
//                     <TableCell className="font-bold">
//                       {formatCurrency(record.value)}
//                     </TableCell>
//                     <TableCell>
//                       <Badge variant={index === 0 ? 'default' : 'outline'}>
//                         {index === 0 ? 'Atual' : 'Histórico'}
//                       </Badge>
//                     </TableCell>
//                     {allocation.financed && (
//                       <TableCell>
//                         {record.financing ? (
//                           <div className="text-sm">
//                             <div>
//                               {record.financing.numberOfInstallments} parcelas
//                             </div>
//                             <div className="text-muted-foreground">
//                               {record.financing.interestRate}% juros • Entrada:{' '}
//                               {formatCurrency(record.financing.downPayment)}
//                             </div>
//                           </div>
//                         ) : (
//                           <span className="text-muted-foreground">-</span>
//                         )}
//                       </TableCell>
//                     )}
//                     <TableCell>
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         onClick={() => onEditRecord?.(index)}
//                       >
//                         <Edit className="h-4 w-4" />
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </div>

//           {/* Informação sobre atualização única */}
//           {allocation.uniqueUpdate && (
//             <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//               <div className="text-sm text-yellow-800">
//                 <strong>Atualização Única:</strong> Este ativo não possui
//                 histórico de atualizações futuras.
//               </div>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Allocation } from '@/types/allocation';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Edit } from 'lucide-react';

interface AllocationHistoryProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  allocation: Allocation;
  onEditRecord?: (recordIndex: number) => void;
}

export function AllocationHistory({
  open,
  onOpenChange,
  allocation,
  onEditRecord,
}: AllocationHistoryProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getTypeLabel = (type: string) => {
    return type === 'financial' ? 'Financeira Manual' : 'Imobilizada';
  };

  const sortedHistory = [...(allocation.history ?? [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Histórico - {allocation.name}</span>
            <Badge
              variant={
                allocation.type === 'financial' ? 'default' : 'secondary'
              }
            >
              {getTypeLabel(allocation.type)}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações Gerais */}
          <div className="grid grid-cols-3 gap-4 rounded-lg bg-muted/50 p-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground">
                Valor Atual
              </div>
              <div className="text-lg font-bold">
                {formatCurrency(allocation.currentValue)}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">
                Última Atualização
              </div>
              <div className="text-lg font-bold">
                {format(allocation.lastUpdate, 'dd/MM/yyyy', { locale: ptBR })}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">
                Status
              </div>
              <div className="text-lg font-bold">
                {allocation.financed ? (
                  <Badge
                    variant="outline"
                    className="bg-orange-100 text-orange-800"
                  >
                    Financiado
                  </Badge>
                ) : (
                  <Badge variant="outline">Regular</Badge>
                )}
              </div>
            </div>
          </div>

          {/* Tabela de Histórico */}
          <div>
            <h4 className="mb-3 font-semibold">Timeline de Atualizações</h4>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Status</TableHead>
                  {allocation.financed && (
                    <TableHead>Detalhes do Financiamento</TableHead>
                  )}
                  <TableHead className="w-20">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedHistory.map((record, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {format(record.date, 'dd/MM/yyyy', { locale: ptBR })}
                    </TableCell>
                    <TableCell className="font-bold">
                      {formatCurrency(record.value)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={index === 0 ? 'default' : 'outline'}>
                        {index === 0 ? 'Atual' : 'Histórico'}
                      </Badge>
                    </TableCell>
                    {allocation.financed && (
                      <TableCell>
                        {record.financing ? (
                          <div className="text-sm">
                            <div>
                              {record.financing.numberOfInstallments} parcelas
                            </div>
                            <div className="text-muted-foreground">
                              {record.financing.interestRate}% juros • Entrada:{' '}
                              {formatCurrency(record.financing.downPayment)}
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    )}
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditRecord?.(index)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Informação sobre atualização única */}
          {allocation.uniqueUpdate && (
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-3">
              <div className="text-sm text-yellow-800">
                <strong>Atualização Única:</strong> Este ativo não possui
                histórico de atualizações futuras.
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
