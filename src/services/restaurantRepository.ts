import type { RestaurantDataset } from '../types/restaurant';

const SOURCE_MODE = (import.meta.env.VITE_RESTAURANT_SOURCE ?? 'local').toLowerCase();
const REMOTE_DATASET_URL = import.meta.env.VITE_RESTAURANT_API_URL as string | undefined;

export async function loadRestaurantDataset(): Promise<RestaurantDataset> {
  if (SOURCE_MODE === 'remote' && REMOTE_DATASET_URL) {
    const response = await fetch(REMOTE_DATASET_URL);

    if (!response.ok) {
      throw new Error(`Veri kaynağı yanıt vermedi: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as RestaurantDataset;
  }

  const module = await import('../data/restaurants.json');
  return module.default as RestaurantDataset;
}
