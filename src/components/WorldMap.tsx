'use client';

import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { icon, Map } from 'leaflet';
import { useEffect, useRef } from 'react';

const ICON = icon({
  iconUrl: '/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export function WorldMap() {
  const mapboxAccessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
  const mapRef = useRef<Map | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // This cleanup function will run when the component unmounts.
    // In React's StrictMode, components can be mounted, unmounted, and remounted
    // during development to check for side effects. This cleanup ensures
    // that the old map instance is destroyed before a new one is created.
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  if (
    !mapboxAccessToken ||
    mapboxAccessToken === 'YOUR_MAPBOX_ACCESS_TOKEN_HERE'
  ) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <div className="text-center">
          <p className="mb-2 font-semibold">Mapbox API Key Needed</p>
          <p className="text-sm">
            Please add your Mapbox access token to the
            <code className="mx-1 rounded bg-secondary px-1 py-0.5 font-mono text-xs">
              .env.local
            </code>
            file.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ height: '100%', width: '100%', borderRadius: 'var(--radius)' }}>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        whenCreated={(mapInstance) => {
          mapRef.current = mapInstance;
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.mapbox.com/about/maps/">Mapbox</a> &copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url={`https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=${mapboxAccessToken}`}
        />
        <Marker position={[51.505, -0.09]} icon={ICON}>
          <Popup>
            A pretty CSS3 popup. <br /> Easily customizable.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
