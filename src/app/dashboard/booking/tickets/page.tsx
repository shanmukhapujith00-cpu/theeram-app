import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockTicketOptions } from '@/lib/placeholder-data';
import { Bus, Plane, Train, ArrowRight, Clock } from 'lucide-react';
import { TicketSearchForm } from './components/TicketSearchForm';
import { Separator } from '@/components/ui/separator';

const getIcon = (type: string) => {
  switch (type) {
    case 'flight':
      return <Plane className="h-5 w-5 text-primary" />;
    case 'train':
      return <Train className="h-5 w-5 text-primary" />;
    case 'bus':
      return <Bus className="h-5 w-5 text-primary" />;
    default:
      return null;
  }
};

export default function TicketBookingPage() {
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <div className="md:col-span-4 lg:col-span-3">
        <TicketSearchForm />
      </div>
      <div className="md:col-span-8 lg:col-span-9">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Results for San Francisco
          </h2>
          {mockTicketOptions.map((ticket) => (
            <Card key={ticket.id}>
              <CardContent className="grid items-center gap-4 p-4 md:grid-cols-4">
                <div className="flex items-center gap-4 md:col-span-1">
                  {getIcon(ticket.type)}
                  <div>
                    <p className="font-semibold">{ticket.carrier}</p>
                    <p className="text-sm capitalize text-muted-foreground">
                      {ticket.type}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:col-span-2 md:justify-center md:gap-4">
                  <div className="text-center">
                    <p className="font-bold">{ticket.departureTime}</p>
                    <p className="text-sm text-muted-foreground">NYC</p>
                  </div>
                  <div className="flex flex-col items-center text-muted-foreground">
                    <p className="text-xs">{ticket.duration}</p>
                    <div className="w-16 border-t border-dashed" />
                  </div>
                  <div className="text-center">
                    <p className="font-bold">{ticket.arrivalTime}</p>
                    <p className="text-sm text-muted-foreground">SFO</p>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-4 md:col-span-1">
                   <div className="text-right">
                    <p className="text-xl font-bold">₹{ticket.price}</p>
                    <p className="text-sm text-muted-foreground">per person</p>
                  </div>
                  <Button>Book</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
