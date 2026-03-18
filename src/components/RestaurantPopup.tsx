import type { Restaurant } from '../types/restaurant';

const FEATURE_LABELS: Array<{ key: keyof Restaurant['capabilities']; label: string }> = [
  { key: 'open24Hours', label: '24 Saat Açık' },
  { key: 'delivery', label: 'Paket Servis' },
  { key: 'driveThru', label: 'Araca Servis' },
  { key: 'mcdCafe', label: 'McD Cafe' },
  { key: 'breakfast', label: 'Kahvaltı' },
  { key: 'inShoppingCenter', label: 'AVM İçerisinde' },
  { key: 'birthdayParty', label: 'Doğum Günü' },
  { key: 'kiosk', label: 'Kiosk' },
];

function formatLocation(restaurant: Restaurant) {
  if (restaurant.district) {
    return `${restaurant.district} / ${restaurant.province}`;
  }

  return restaurant.province;
}

function formatHours(restaurant: Restaurant) {
  if (restaurant.capabilities.open24Hours) {
    return '24 Saat Açık';
  }

  if (restaurant.hours.open && restaurant.hours.close) {
    return `${restaurant.hours.open} - ${restaurant.hours.close}`;
  }

  if (restaurant.hours.open) {
    return `Açılış ${restaurant.hours.open}`;
  }

  if (restaurant.hours.close) {
    return `Kapanış ${restaurant.hours.close}`;
  }

  return null;
}

export function RestaurantPopup({ restaurant }: { restaurant: Restaurant }) {
  const featureLabels = FEATURE_LABELS.filter(({ key }) => restaurant.capabilities[key]);
  const hours = formatHours(restaurant);

  return (
    <article className="restaurant-popup">
      <p className="restaurant-popup__eyebrow">McDonald&apos;s Türkiye</p>
      <h3 className="restaurant-popup__title">{restaurant.name}</h3>
      <dl className="restaurant-popup__meta">
        <div>
          <dt>Adres</dt>
          <dd>{restaurant.address || 'Adres bilgisi yok'}</dd>
        </div>
        <div>
          <dt>İl / İlçe</dt>
          <dd>{formatLocation(restaurant)}</dd>
        </div>
        {hours ? (
          <div>
            <dt>Çalışma Saati</dt>
            <dd>{hours}</dd>
          </div>
        ) : null}
        {restaurant.phone ? (
          <div>
            <dt>Telefon</dt>
            <dd>{restaurant.phone}</dd>
          </div>
        ) : null}
      </dl>
      {featureLabels.length > 0 ? (
        <div className="restaurant-popup__chips" aria-label="Restoran özellikleri">
          {featureLabels.map((feature) => (
            <span key={feature.key} className="chip">
              {feature.label}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
