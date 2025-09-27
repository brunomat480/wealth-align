'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();

  return (
    <div className="mb-8 dark:bg-gray-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-center">
          <div className="mt-4 flex space-x-8">
            <Link
              data-selected={pathname === '/'}
              href="#"
              className="font-normal text-gray-300 hover:text-gray-600 hover:underline data-[selected=true]:text-gray-600 data-[selected=true]:underline"
            >
              Alocações
            </Link>
            <Link
              data-selected={pathname === '/projection'}
              href="/projection"
              className="font-normal text-gray-300 hover:text-gray-600 hover:underline data-[selected=true]:text-gray-600 data-[selected=true]:underline"
            >
              Projeção
            </Link>
            <Link
              data-selected={pathname === '/history'}
              href="/history"
              className="font-normal text-gray-300 hover:text-gray-600 hover:underline data-[selected=true]:text-gray-600 data-[selected=true]:underline"
            >
              Histórico
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
