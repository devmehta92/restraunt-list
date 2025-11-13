export type PriceRange = '$' | '$$' | '$$$';

export interface RestaurantDraft {
  name: string;
  type: string;
  image: string;
  location: string;
  rating: number;
  description?: string;
  priceRange: string;
}

export interface RestrauntData {
  Name: string,
  Type: string,
  Image: string,
  Location: string,
  Rating: number,
  Description: string,
  'Price range': string
}

export interface Restaurant extends RestaurantDraft {
  id: string;
}

export interface RestaurantCardProps {
  restaurant: Restaurant;
  onDelete: (id: string) => void;
  onRatingUpdate: (id: string, rating: number) => void;
}

export interface RestaurantGridProps {
  restaurants: Restaurant[];
  onDelete: (id: string) => void;
  onRatingUpdate: (id: string, rating: number) => void;
}