import { Navbar } from '@/components/global/navbar';
import React from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-black">
      <Navbar />
      {children}
    </div>
  );
}
