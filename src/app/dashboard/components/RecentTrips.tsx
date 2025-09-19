'use client';

import { useState } from 'react';
import { ArrowRight, BrainCircuit, Car, Plane } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockTrips } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AiNudge } from './AiNudge';
import type { Trip } from '@/types';


export function RecentTrips() {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  const getIcon = (mode: string) => {
    switch (mode) {
      case 'flight':
        return <Plane className="h-5 w-5 text-muted-foreground" />;
      case 'car':
        return <Car className="h-5 w-5 text-muted-foreground" />;
      default:
        return <ArrowRight className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Recent Trips</CardTitle>
          <CardDescription>
            Your automatically detected travel history.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTrips.map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-secondary p-2">
                    {getIcon(trip.mode)}
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold">{trip.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {trip.start} to {trip.end} &middot; {trip.date}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedTrip(trip)}>
                  <BrainCircuit className="mr-2 h-4 w-4" />
                  Add Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Dialog open={!!selectedTrip} onOpenChange={(open) => !open && setSelectedTrip(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enhance Your Trip Data</DialogTitle>
          </DialogHeader>
          {selectedTrip && <AiNudge trip={selectedTrip} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
