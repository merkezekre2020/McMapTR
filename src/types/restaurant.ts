export interface RestaurantCapabilities {
  inShoppingCenter: boolean;
  birthdayParty: boolean;
  delivery: boolean;
  open24Hours: boolean;
  breakfast: boolean;
  mcdCafe: boolean;
  driveThru: boolean;
  kiosk: boolean;
  twoInOne: boolean;
  iceCreamWindow: boolean;
  nightService: boolean;
}

export interface RestaurantHours {
  open: string | null;
  close: string | null;
}

export interface RestaurantCoordinates {
  lat: number;
  lng: number;
}

export interface Restaurant {
  id: number;
  name: string;
  address: string;
  province: string;
  district: string | null;
  coordinates: RestaurantCoordinates;
  phone: string | null;
  hours: RestaurantHours;
  capabilities: RestaurantCapabilities;
}

export interface RestaurantDataset {
  generatedAt: string;
  sourceUrl: string;
  sourceCount: number;
  totalCount: number;
  restaurants: Restaurant[];
}
