import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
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

const createCustomIcon = (isSelected: boolean) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-8 h-8 bg-blue-500/20 rounded-full ${isSelected ? 'selected-marker-pulse' : ''}"></div>
        <div class="relative w-4 h-4 bg-blue-500 border-2 border-white rounded-full shadow-lg transition-transform ${isSelected ? 'scale-125' : ''}"></div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

export default function Map({ jobs, selectedJobId, onSelectJob, center = [13.3671, 103.8448] }: MapProps) {
  return (
    <MapContainer 
      center={center} 
      zoom={13} 
      scrollWheelZoom={true}
      className="h-full w-full"
      zoomControl={false}
    >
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
