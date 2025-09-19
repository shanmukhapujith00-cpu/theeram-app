import { ChartConfig } from '@/components/ui/chart';

export const mockTrips = [
  {
    id: 'trip-1',
    description: 'Tech conference in San Francisco',
    start: 'New York, NY',
    end: 'San Francisco, CA',
    duration: '5 days',
    date: '2024-05-10',
    mode: 'flight',
  },
  {
    id: 'trip-2',
    description: 'Client meeting in Chicago',
    start: 'Boston, MA',
    end: 'Chicago, IL',
    duration: '2 days',
    date: '2024-05-22',
    mode: 'flight',
  },
  {
    id: 'trip-3',
    description: 'Weekend getaway to the mountains',
    start: 'Denver, CO',
    end: 'Aspen, CO',
    duration: '3 days',
    date: '2024-06-01',
    mode: 'car',
  },
];

export const analyticsChartData = [
  { month: 'January', business: 4, personal: 2, other: 1 },
  { month: 'February', business: 3, personal: 3, other: 1 },
  { month: 'March', business: 5, personal: 2, other: 2 },
  { month: 'April', business: 4, personal: 4, other: 1 },
  { month: 'May', business: 6, personal: 3, other: 1 },
  { month: 'June', business: 5, personal: 4, other: 0 },
];

export const analyticsChartConfig = {
  business: {
    label: 'Business',
    color: 'hsl(var(--chart-1))',
  },
  personal: {
    label: 'Personal',
    color: 'hsl(var(--chart-2))',
  },
  other: {
    label: 'Other',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

export const engagementChartData = [
  { name: 'Ticket Booking', value: 45, fill: 'hsl(var(--chart-1))' },
  { name: 'Hotel Booking', value: 28, fill: 'hsl(var(--chart-2))' },
  { name: 'SOS Used', value: 2, fill: 'hsl(var(--chart-4))' },
  { name: 'Medical History', value: 15, fill: 'hsl(var(--chart-5))' },
];

export const mockHotelOptions = [
  {
    id: 'hotel-1',
    name: 'The Urban Oasis',
    location: 'San Francisco, CA',
    price: 299,
    rating: 4.8,
    image: {
      id: 'hotel-1',
      description: 'Modern hotel exterior with glass facade',
      imageUrl: 'https://picsum.photos/seed/h1/600/400',
      imageHint: 'hotel exterior',
    },
  },
  {
    id: 'hotel-2',
    name: 'Lakeside Resort & Spa',
    location: 'Chicago, IL',
    price: 350,
    rating: 4.9,
    image: {
      id: 'hotel-2',
      description: 'Luxury hotel resort pool area at twilight',
      imageUrl: 'https://picsum.photos/seed/h2/600/400',
      imageHint: 'hotel resort',
    },
  },
  {
    id: 'hotel-3',
    name: 'The Metro Hub',
    location: 'New York, NY',
    price: 450,
    rating: 4.7,
    image: {
      id: 'hotel-3',
      description: 'Boutique hotel entrance with charming decor',
      imageUrl: 'https://picsum.photos/seed/h3/600/400',
      imageHint: 'hotel entrance',
    },
  },
  {
    id: 'hotel-4',
    name: 'Cityscape Views Inn',
    location: 'San Francisco, CA',
    price: 250,
    rating: 4.5,
    image: {
      id: 'hotel-4',
      description: 'Cozy hotel room with a city view',
      imageUrl: 'https://picsum.photos/seed/h4/600/400',
      imageHint: 'hotel room',
    },
  },
];

export const mockTicketOptions = [
  {
    id: 'ticket-1',
    type: 'flight',
    carrier: 'United Airlines',
    departureTime: '08:00',
    arrivalTime: '11:30',
    duration: '5h 30m',
    price: 450,
  },
  {
    id: 'ticket-2',
    type: 'flight',
    carrier: 'Delta',
    departureTime: '10:15',
    arrivalTime: '13:45',
    duration: '5h 30m',
    price: 485,
  },
  {
    id: 'ticket-3',
    type: 'train',
    carrier: 'Amtrak',
    departureTime: '09:00',
    arrivalTime: '12:00',
    duration: '3h 00m',
    price: 120,
  },
  {
    id: 'ticket-4',
    type: 'bus',
    carrier: 'Greyhound',
    departureTime: '07:30',
    arrivalTime: '13:00',
    duration: '5h 30m',
    price: 55,
  },
];
