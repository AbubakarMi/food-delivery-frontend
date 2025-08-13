export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  cuisine: string[];
  imageUrl: string;
  dataAiHint: string;
  menu: Meal[];
  reviews: Review[];
}

export interface Meal {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  dataAiHint: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}
