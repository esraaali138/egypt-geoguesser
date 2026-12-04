import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import type { LatLngLiteral } from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const pinIcon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

type Props = {
  guess: LatLngLiteral | null;
  onGuess: (point: LatLngLiteral) => void;
};

function ClickHandler({
  onGuess,
}: {
  onGuess: (point: LatLngLiteral) => void;
}) {
  useMapEvents({
    click(e) {
      onGuess(e.latlng);
    },
  });
  return null;
}

function GuessMap({ guess, onGuess }: Props) {
  return (
    <div dir="ltr" className="h-[400px] rounded-2xl overflow-hidden">
      <MapContainer center={[26.8, 30.8]} zoom={6} className="h-full w-full">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onGuess={onGuess} />
        {guess && (
          <Marker
            position={guess}
            icon={pinIcon}
            draggable
            eventHandlers={{ dragend: (e) => onGuess(e.target.getLatLng()) }}
          />
        )}
      </MapContainer>
    </div>
  );
}

export default GuessMap;
