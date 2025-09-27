import { Navbar } from '@/components/global/navbar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-black pb-12">
      <Navbar />
      {children}
    </div>
  );
}
