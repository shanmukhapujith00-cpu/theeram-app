import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockHotelOptions } from '@/lib/placeholder-data';
import { Star } from 'lucide-react';
import { HotelSearchForm } from './components/HotelSearchForm';
import { Badge } from '@/components/ui/badge';

export default function HotelBookingPage() {
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <div className="md:col-span-4 lg:col-span-3">
        <HotelSearchForm />
      </div>
      <div className="md:col-span-8 lg:col-span-9">
         <div className="mb-4">
          <h2 className="text-xl font-semibold">
            Hotels in San Francisco
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mockHotelOptions.map((hotel) => (
            <Card key={hotel.id} className="overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src={hotel.image.imageUrl}
                  alt={hotel.image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={hotel.image.imageHint}
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold">{hotel.name}</h3>
                <p className="text-sm text-muted-foreground">{hotel.location}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{hotel.rating}</span>
                  </Badge>
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between bg-secondary/50 p-4">
                <div>
                  <p className="text-lg font-bold">${hotel.price}</p>
                  <p className="text-xs text-muted-foreground">/ night</p>
                </div>
                <Button>Book Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
