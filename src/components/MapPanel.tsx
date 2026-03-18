import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet';
import type { Restaurant } from '../types/restaurant';
import { RestaurantClusterLayer } from './RestaurantClusterLayer';

const TURKEY_CENTER: [number, number] = [39.0, 35.0];
const TURKEY_BOUNDS: [[number, number], [number, number]] = [
  [35.7, 25.3],
  [42.7, 45.2],
];

export function MapPanel({ restaurants }: { restaurants: Restaurant[] }) {
  return (
    <section className="map-panel">
      <div className="map-panel__header">
        <div>
          <p className="section-kicker">Harita</p>
          <h2>Leaflet üzerinde restoran kümeleri</h2>
        </div>
        <p className="map-panel__subtitle">
          Yakın şubeler otomatik olarak kümelenir. Bir kümeye yakınlaştırarak tekil şubeleri aç.
        </p>
      </div>

      <div className="map-panel__map">
        <MapContainer
          center={TURKEY_CENTER}
          zoom={6}
          minZoom={5}
          maxZoom={18}
          scrollWheelZoom
          zoomControl={false}
          maxBounds={TURKEY_BOUNDS}
          maxBoundsViscosity={1}
          className="leaflet-map"
        >
          <ZoomControl position="bottomright" />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RestaurantClusterLayer restaurants={restaurants} />
        </MapContainer>

        <div className="map-legend" aria-label="Harita açıklaması">
          <span className="legend-item">
            <span className="legend-swatch legend-swatch--pin" />
            Şube
          </span>
          <span className="legend-item">
            <span className="legend-swatch legend-swatch--cluster" />
            Küme
          </span>
        </div>
      </div>
    </section>
  );
}
