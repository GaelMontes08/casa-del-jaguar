import { useRef, useState } from 'react';
import {
  Map,
  MapControls,
  MapMarker,
  MapRoute,
  MarkerContent,
  MarkerPopup,
  MarkerTooltip,
  type MapRef,
} from '@/components/ui/map';
import {
  Compass,
  ExternalLink,
  Hospital,
  Landmark,
  MapPin,
  Moon,
  Plane,
  Sun,
} from 'lucide-react';

export interface SanctuaryMapProps {
  lang?: 'es' | 'en';
  compact?: boolean;
}

type LandmarkId = 'sanctuary' | 'hospital' | 'plaza' | 'airport';

interface MapLandmark {
  id: LandmarkId;
  lng: number;
  lat: number;
  zoom: number;
  shortLabel: string;
  name: string;
  time: string;
  detail: string;
}

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/25mFXhWBx2a1Pznd8';

const SANCTUARY_COORDS: [number, number] = [-73.2688528, -3.7321581];

function getLandmarks(es: boolean): MapLandmark[] {
  return [
    {
      id: 'sanctuary',
      lng: SANCTUARY_COORDS[0],
      lat: SANCTUARY_COORDS[1],
      zoom: 15.2,
      shortLabel: 'Casa del Jaguar',
      name: 'Casa del Jaguar',
      time: es ? 'Calle Jaén 454' : 'Calle Jaén 454',
      detail: es
        ? 'Maloca ceremonial, habitaciones privadas con A/C y cocina orgánica en zona urbana tranquila.'
        : 'Ceremonial Maloca, private A/C rooms, and organic kitchen in a quiet urban neighborhood.',
    },
    {
      id: 'hospital',
      lng: -73.25382,
      lat: -3.72598,
      zoom: 14.5,
      shortLabel: es ? 'Hospital · 8 min' : 'Hospital · 8 min',
      name: 'Hospital Regional de Loreto',
      time: es ? '8 min en vehículo' : '8 min drive',
      detail: es
        ? 'Atención hospitalaria de emergencia 24/7 a minutos por vía pavimentada.'
        : '24/7 regional emergency hospital minutes away on paved city roads.',
    },
    {
      id: 'plaza',
      lng: -73.2445,
      lat: -3.74936,
      zoom: 14.2,
      shortLabel: es ? 'Plaza de Armas · 15 min' : 'Plaza de Armas · 15 min',
      name: 'Plaza de Armas de Iquitos',
      time: es ? '15 min en vehículo' : '15 min drive',
      detail: es
        ? 'Centro histórico de Iquitos, malecón Tarapacá y salida hacia el río Amazonas.'
        : 'Historic center of Iquitos, Tarapacá boardwalk, and riverfront access.',
    },
    {
      id: 'airport',
      lng: -73.3088,
      lat: -3.78474,
      zoom: 13.2,
      shortLabel: es ? 'Aeropuerto IQT · 15–20 min' : 'IQT Airport · 15–20 min',
      name: es
        ? 'Aeropuerto Internacional de Iquitos (IQT)'
        : 'Iquitos International Airport (IQT)',
      time: es ? '15–20 min en traslado' : '15–20 min transfer',
      detail: es
        ? 'Coordinamos tu recogida directa al llegar, sin botes nocturnos ni trochas.'
        : 'We coordinate your direct arrival pickup—no mud tracks or night boats.',
    },
  ];
}

export default function SanctuaryMap({
  lang = 'es',
  compact = false,
}: SanctuaryMapProps) {
  const es = lang !== 'en';
  const landmarks = getLandmarks(es);
  const mapRef = useRef<MapRef>(null);

  const [activeId, setActiveId] = useState<LandmarkId | 'overview'>('sanctuary');
  const [mapTheme, setMapTheme] = useState<'dark' | 'light'>('dark');

  const activeLandmark = landmarks.find((l) => l.id === activeId);

  const flyToLandmark = (landmark: MapLandmark) => {
    setActiveId(landmark.id);
    const map = mapRef.current;
    if (!map) return;

    if (landmark.id === 'sanctuary') {
      map.flyTo({
        center: [landmark.lng, landmark.lat],
        zoom: landmark.zoom,
        pitch: 28,
        duration: 1100,
      });
      return;
    }

    // Frame both Casa del Jaguar and the chosen landmark cleanly
    const minLng = Math.min(SANCTUARY_COORDS[0], landmark.lng);
    const maxLng = Math.max(SANCTUARY_COORDS[0], landmark.lng);
    const minLat = Math.min(SANCTUARY_COORDS[1], landmark.lat);
    const maxLat = Math.max(SANCTUARY_COORDS[1], landmark.lat);

    map.fitBounds(
      [
        [minLng, minLat],
        [maxLng, maxLat],
      ],
      { padding: { top: 64, bottom: 64, left: 52, right: 52 }, duration: 1100, maxZoom: 14.5 },
    );
  };

  const showOverview = () => {
    setActiveId('overview');
    const map = mapRef.current;
    if (!map) return;
    map.fitBounds(
      [
        [-73.314, -3.79],
        [-73.238, -3.719],
      ],
      { padding: { top: 56, bottom: 56, left: 44, right: 44 }, duration: 1100 },
    );
  };

  const routeCoords: [number, number][] | null =
    activeLandmark && activeLandmark.id !== 'sanctuary'
      ? [SANCTUARY_COORDS, [activeLandmark.lng, activeLandmark.lat]]
      : null;

  return (
    <div className="rounded-2xl overflow-hidden border border-[#F2E8D5]/15 bg-[#1A110B] text-[#F2E8D5] shadow-xl shadow-black/25">
      {/* Top interactive landmark bar */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-[#F2E8D5]/12 bg-[#22160F] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={es ? 'Puntos de referencia cercanos' : 'Nearby landmarks'}>
          {landmarks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => flyToLandmark(item)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-gotham font-medium transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#F2AB27] text-[#1A110B] border-[#F2AB27] shadow-sm'
                    : 'bg-white/[0.04] text-[#F2E8D5]/85 border-[#F2E8D5]/15 hover:border-[#F2AB27]/50 hover:text-white'
                }`}
              >
                {item.id === 'sanctuary' && <MapPin className="w-3.5 h-3.5" />}
                {item.id === 'hospital' && <Hospital className="w-3.5 h-3.5" />}
                {item.id === 'plaza' && <Landmark className="w-3.5 h-3.5" />}
                {item.id === 'airport' && <Plane className="w-3.5 h-3.5" />}
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={showOverview}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-gotham font-medium transition-all cursor-pointer border ${
              activeId === 'overview'
                ? 'bg-[#F2AB27] text-[#1A110B] border-[#F2AB27]'
                : 'bg-white/[0.04] text-[#F2E8D5]/75 border-[#F2E8D5]/15 hover:border-[#F2AB27]/50 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{es ? 'Ver todo Iquitos' : 'All Iquitos'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMapTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-gotham text-[#F2E8D5]/80 hover:text-[#F2AB27] border border-[#F2E8D5]/15 bg-white/[0.03] transition-colors cursor-pointer"
          aria-label={es ? 'Cambiar estilo claro u oscuro del mapa' : 'Toggle light or dark map style'}
        >
          {mapTheme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{mapTheme === 'dark' ? (es ? 'Mapa claro' : 'Light map') : (es ? 'Mapa oscuro' : 'Dark map')}</span>
        </button>
      </div>

      {/* Interactive mapcn Map canvas */}
      <div className={`relative w-full ${compact ? 'h-[340px] sm:h-[380px]' : 'h-[380px] sm:h-[430px]'}`}>
        <Map
          ref={mapRef}
          theme={mapTheme}
          center={[-73.261, -3.736]}
          zoom={12.8}
          pitch={20}
          scrollZoom={false}
          attributionControl={{ compact: true }}
        >
          <MapControls position="bottom-right" showZoom showCompass showFullscreen />

          {/* Connecting golden route line when a nearby landmark is selected */}
          {routeCoords && (
            <MapRoute
              id="sanctuary-landmark-route"
              coordinates={routeCoords}
              color="#F2AB27"
              width={3}
              opacity={0.9}
              dashArray={[2, 2]}
              interactive={false}
            />
          )}

          {/* Casa del Jaguar primary sanctuary marker */}
          <MapMarker
            longitude={SANCTUARY_COORDS[0]}
            latitude={SANCTUARY_COORDS[1]}
            onClick={() => flyToLandmark(landmarks[0])}
          >
            <MarkerContent>
              <div className="relative flex items-center justify-center">
                <span className="absolute inline-flex h-10 w-10 rounded-full bg-[#F2AB27]/30 animate-ping motion-reduce:animate-none" />
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#F2AB27] text-[#1A110B] ring-2 ring-[#1A110B] shadow-lg shadow-black/50">
                  <MapPin className="w-4 h-4 stroke-[2.4]" />
                </span>
              </div>
            </MarkerContent>
            <MarkerTooltip className="bg-[#1A110B] text-[#F2E8D5] border border-[#F2AB27]/40 font-gotham text-xs px-2.5 py-1">
              Casa del Jaguar · Calle Jaén 454
            </MarkerTooltip>
            <MarkerPopup
              closeButton
              className="w-64 p-0 overflow-hidden bg-[#1A110B] text-[#F2E8D5] border border-[#F2AB27]/35 shadow-2xl"
            >
              <img
                src="/img/centro-pileta.webp"
                alt="Casa del Jaguar — Calle Jaén 454, Iquitos"
                className="w-full h-24 object-cover"
              />
              <div className="p-3.5 space-y-1.5 font-gotham">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#F2AB27] font-semibold">
                  {es ? 'Santuario principal' : 'Main sanctuary'}
                </p>
                <p className="font-editorial text-base text-white leading-snug">
                  Casa del Jaguar
                </p>
                <p className="text-xs text-[#F2E8D5]/80 leading-relaxed">
                  Calle Jaén 454, Iquitos 16002, Perú
                </p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F2AB27] hover:underline pt-1"
                >
                  <span>{es ? 'Cómo llegar en Google Maps' : 'Directions in Google Maps'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </MarkerPopup>
          </MapMarker>

          {/* Secondary nearby reference markers */}
          {landmarks.slice(1).map((landmark) => {
            const isSelected = activeId === landmark.id;
            return (
              <MapMarker
                key={landmark.id}
                longitude={landmark.lng}
                latitude={landmark.lat}
                onClick={() => flyToLandmark(landmark)}
              >
                <MarkerContent>
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full border shadow-md transition-transform duration-200 ${
                      isSelected
                        ? 'scale-115 bg-[#F2AB27] text-[#1A110B] border-[#1A110B]'
                        : landmark.id === 'hospital'
                          ? 'bg-[#1D3B2A] text-[#A7F3D0] border-[#6EE7B7]/60 hover:scale-110'
                          : 'bg-[#251810] text-[#F2E8D5] border-[#F2E8D5]/45 hover:scale-110'
                    }`}
                  >
                    {landmark.id === 'hospital' && <Hospital className="w-3.5 h-3.5" />}
                    {landmark.id === 'plaza' && <Landmark className="w-3.5 h-3.5" />}
                    {landmark.id === 'airport' && <Plane className="w-3.5 h-3.5" />}
                  </div>
                </MarkerContent>
                <MarkerTooltip className="bg-[#1A110B] text-[#F2E8D5] border border-[#F2E8D5]/25 font-gotham text-xs px-2.5 py-1">
                  {landmark.name} ({landmark.time})
                </MarkerTooltip>
                <MarkerPopup
                  closeButton
                  className="w-60 bg-[#1A110B] text-[#F2E8D5] border border-[#F2E8D5]/25 shadow-xl font-gotham"
                >
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#F2AB27] font-semibold">
                    {landmark.time}
                  </p>
                  <p className="font-editorial text-sm text-white mt-0.5">{landmark.name}</p>
                  <p className="text-xs text-[#F2E8D5]/80 mt-1.5 leading-relaxed">
                    {landmark.detail}
                  </p>
                </MarkerPopup>
              </MapMarker>
            );
          })}
        </Map>

        {/* Subtle bottom-left live info pill */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 max-w-[78%] sm:max-w-xs rounded-xl bg-[#1A110B]/88 backdrop-blur-md border border-[#F2E8D5]/15 px-3.5 py-2.5 shadow-lg">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#F2AB27] font-gotham font-semibold">
            {activeLandmark ? activeLandmark.time : es ? 'Vista general · Iquitos' : 'Overview · Iquitos'}
          </p>
          <p className="font-editorial text-sm text-white leading-snug mt-0.5">
            {activeLandmark ? activeLandmark.name : 'Casa del Jaguar & Iquitos'}
          </p>
          <p className="text-[11px] text-[#F2E8D5]/75 font-gotham leading-snug mt-0.5 line-clamp-2">
            {activeLandmark
              ? activeLandmark.detail
              : es
                ? 'Haz clic en cualquier pin o botón superior para explorar distancias reales.'
                : 'Tap any pin or button above to explore real city distances.'}
          </p>
        </div>
      </div>

      {/* Footer bar with exact address + Google Maps CTA */}
      <div className="px-4 sm:px-5 py-3.5 border-t border-[#F2E8D5]/12 bg-[#22160F] flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-gotham text-[#F2E8D5]/85">
          <span className="font-semibold text-white">Calle Jaén 454</span>
          <span className="text-[#F2E8D5]/60"> · Iquitos 16002, Loreto, Perú</span>
        </div>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F2AB27] text-[#1A110B] text-xs font-gotham font-semibold hover:bg-[#f7be4f] transition-colors"
        >
          <span>{es ? 'Abrir en Google Maps' : 'Open in Google Maps'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
