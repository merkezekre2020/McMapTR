import { useEffect, useState } from 'react';
import { loadRestaurantDataset } from '../services/restaurantRepository';
import type { Restaurant, RestaurantDataset } from '../types/restaurant';

type State =
  | { status: 'loading' }
  | {
      status: 'success';
      dataset: RestaurantDataset;
      restaurants: Restaurant[];
      skippedCount: number;
    }
  | {
      status: 'empty';
      dataset: RestaurantDataset;
      restaurants: Restaurant[];
      skippedCount: number;
    }
  | { status: 'error'; error: string };

function hasValidCoordinates(restaurant: Restaurant) {
  return Number.isFinite(restaurant.coordinates.lat) && Number.isFinite(restaurant.coordinates.lng);
}

export function useRestaurants() {
  const [reloadKey, setReloadKey] = useState(0);
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setState({ status: 'loading' });

      try {
        const dataset = await loadRestaurantDataset();
        if (cancelled) {
          return;
        }

        const restaurants = dataset.restaurants.filter(hasValidCoordinates);
        const skippedCount = Math.max(dataset.sourceCount - restaurants.length, 0);

        setState(
          restaurants.length > 0
            ? { status: 'success', dataset, restaurants, skippedCount }
            : { status: 'empty', dataset, restaurants, skippedCount }
        );
      } catch (error) {
        if (cancelled) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Restoran verisi yüklenemedi.';
        setState({ status: 'error', error: message });
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  return {
    state,
    retry: () => setReloadKey((value) => value + 1),
  };
}
