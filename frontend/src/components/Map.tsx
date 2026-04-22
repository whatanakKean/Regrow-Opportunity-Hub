import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Job } from '../services/geminiService';
import { useEffect } from 'react';

// Fix for default marker icons in Leaflet with React
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
  jobs: Job[];
  selectedJobId?: string | null;
  onSelectJob: (job: Job) => void;
  center?: [number, number];
}

function ChangeView({ center, mobileOffset = false }: { center: [number, number], mobileOffset?: boolean }) {
  const map = useMap();
  
  useEffect(() => {
    // On mobile, the card covers the bottom half, so we offset the center
    const targetCenter: [number, number] = mobileOffset && window.innerWidth < 1024
      ? [center[0] + 0.005, center[1]] // Offset latitude slightly (panning UP so marker moves UP)
      : center;
    
    map.panTo(targetCenter, { animate: true, duration: 1 });
  }, [center, map, mobileOffset]);
  
  return null;
}

function MapResizer() {
  const map = useMap();
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);
  return null;
}

const createCustomIcon = (isSelected: boolean) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="flex items-center justify-center w-10 h-10 cursor-pointer">
        <div class="relative flex items-center justify-center pointer-events-none">
          <div class="absolute w-10 h-10 bg-indigo-600/10 rounded-full ${isSelected ? 'scale-150 bg-indigo-600/20' : 'scale-0'} transition-transform duration-500"></div>
          <div class="absolute w-8 h-8 bg-indigo-600/20 rounded-full ${isSelected ? 'selected-marker-pulse' : ''}"></div>
          <div class="relative w-5 h-5 bg-slate-500 border-2 border-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-300 ${isSelected ? 'scale-125 bg-indigo-600' : ''}"></div>
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

function MapEvents({ onMapClick }: { onMapClick: () => void }) {
  useMapEvents({
    click: (e) => {
      // If the click is on the map background (not a marker/popup)
      // Leaflet's originalEvent.target will be the tile or the container
      const target = e.originalEvent.target as HTMLElement;
      if (target.classList.contains('leaflet-container') || 
          target.classList.contains('leaflet-tile') ||
          target.classList.contains('leaflet-zoom-animated')) {
        onMapClick();
      }
    },
  });
  return null;
}

export default function Map({ jobs, selectedJobId, onSelectJob, center = [13.3671, 103.8448] }: MapProps) {
  return (
    <MapContainer 
      center={center} 
      zoom={13} 
      scrollWheelZoom={true}
      className="h-full w-full z-0"
      zoomControl={false}
      // @ts-ignore - tap is a valid Leaflet option but not always in types
      tap={false}
    >
      <MapResizer />
      <MapEvents onMapClick={() => onSelectJob(null as any)} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      <ChangeView center={center} mobileOffset={!!selectedJobId} />
      {jobs.map((job) => (
        <Marker 
          key={job.id} 
          position={[job.location.lat, job.location.lng]}
          icon={createCustomIcon(selectedJobId === job.id)}
          eventHandlers={{
            click: () => onSelectJob(job),
          }}
        />
      ))}
    </MapContainer>
  );
}
