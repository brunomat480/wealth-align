'use client';

import { SelectClient } from '@/components/global/select-client';
import { mockClients } from '@/components/projection/projection-header';
import { useState } from 'react';

export function HistoryHeader() {
  const [selectedClientId, setSelectedClientId] = useState('1');

  return (
    <div>
      <SelectClient
        clients={mockClients}
        selectedClientId={selectedClientId}
        onClientChange={setSelectedClientId}
      />
    </div>
  );
}
