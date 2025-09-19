'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BedDouble, Ticket } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const activeTab = pathname.includes('hotels') ? 'hotels' : 'tickets';

  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Book Your Travel</h1>
        <p className="text-muted-foreground">Find and book flights, trains, and hotels.</p>
      </div>
      <Tabs value={activeTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="tickets" asChild>
            <Link href="/dashboard/booking/tickets">
              <Ticket className="mr-2 h-4 w-4" />
              Tickets
            </Link>
          </TabsTrigger>
          <TabsTrigger value="hotels" asChild>
            <Link href="/dashboard/booking/hotels">
              <BedDouble className="mr-2 h-4 w-4" />
              Hotels
            </Link>
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div>{children}</div>
    </div>
  );
}
