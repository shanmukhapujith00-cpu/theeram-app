'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { Skeleton } from './ui/skeleton';

export function DynamicWorldMap() {
  const Map = useMemo(
    () =>
      dynamic(() => import('@/components/WorldMap').then((mod) => mod.WorldMap), {
        loading: () => <Skeleton className="w-full h-full" />,
        ssr: false,
      }),
    []
  );

  return <Map />;
}
