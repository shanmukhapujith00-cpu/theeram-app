import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, BedDouble, Plane } from 'lucide-react';
import Link from 'next/link';

export function BookingsOverview() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Upcoming Bookings</CardTitle>
        <CardDescription>A quick look at your next trips.</CardDescription>
      </CardHeader>
      <CardContent className="flex h-full flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-accent/50 p-2">
              <Plane className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="font-semibold">Flight to SFO</p>
              <p className="text-sm text-muted-foreground">May 28, 2024</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-accent/50 p-2">
              <BedDouble className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="font-semibold">The Urban Oasis</p>
              <p className="text-sm text-muted-foreground">May 28 - Jun 2, 2024</p>
            </div>
          </div>
        </div>
        <Button variant="outline" className="mt-6 w-full" asChild>
          <Link href="/dashboard/booking">
            View All Bookings
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
