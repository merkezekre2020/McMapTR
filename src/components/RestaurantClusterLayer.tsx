import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet.markercluster';
import { useMap } from 'react-leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Restaurant } from '../types/restaurant';
import { RestaurantPopup } from './RestaurantPopup';

function createRestaurantIcon() {
  return L.divIcon({
    className: 'restaurant-marker',
    html: '<span class="restaurant-marker__inner"></span>',
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -34],
  });
}

function createClusterIcon(cluster: L.MarkerCluster) {
  const count = cluster.getChildCount();
  const size = count < 10 ? 38 : count < 50 ? 46 : 54;

  return L.divIcon({
    className: 'restaurant-cluster',
    html: `<span class="restaurant-cluster__count">${count}</span>`,
    iconSize: L.point(size, size, true),
    iconAnchor: [size / 2, size / 2],
  });
}

export function RestaurantClusterLayer({ restaurants }: { restaurants: Restaurant[] }) {
  const map = useMap();

  useEffect(() => {
    const clusterGroup = L.markerClusterGroup({
      chunkedLoading: true,
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
      disableClusteringAtZoom: 15,
      maxClusterRadius: 56,
      iconCreateFunction: createClusterIcon,
    });

    const restaurantIcon = createRestaurantIcon();

    restaurants.forEach((restaurant) => {
      const marker = L.marker([restaurant.coordinates.lat, restaurant.coordinates.lng], {
        title: restaurant.name,
        icon: restaurantIcon,
      });

      marker.bindPopup(renderToStaticMarkup(<RestaurantPopup restaurant={restaurant} />), {
        className: 'restaurant-leaflet-popup',
        closeButton: true,
        autoPanPadding: [24, 24],
      });

      clusterGroup.addLayer(marker);
    });

    map.addLayer(clusterGroup);

    return () => {
      map.removeLayer(clusterGroup);
    };
  }, [map, restaurants]);

  return null;
}
