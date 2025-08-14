
import type { Restaurant } from './types';

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Jollof & Co.',
    rating: 4.5,
    deliveryTime: '25-35 min',
    cuisine: ['Nigerian', 'Jollof'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'jollof rice',
    menu: [
      { id: 'm1', name: 'Jollof Rice & Chicken', price: 6500, description: 'Classic Nigerian party jollof.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'jollof rice' },
      { id: 'm2', name: 'Egusi Soup & Pounded Yam', price: 7500, description: 'Hearty melon seed soup.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'egusi soup' },
      { id: 'm3', name: 'Beef Suya', price: 3000, description: 'Spicy grilled beef skewers.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'beef suya' },
    ],
    reviews: [
      { id: 'r1', author: 'Fatima Garba', rating: 5, text: 'The best Jollof in town!', date: '2023-10-26' },
      { id: 'r2', author: 'Adamu Bello', rating: 4, text: 'Great price and fast delivery.', date: '2023-10-25' },
    ],
  },
  {
    id: '2',
    name: 'The Suya Spot',
    rating: 4.8,
    deliveryTime: '30-40 min',
    cuisine: ['Street Food', 'Grilled'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'suya spot',
    menu: [
      { id: 'm4', name: 'Chicken Suya', price: 8500, description: 'Tender grilled chicken suya.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'chicken suya' },
      { id: 'm5', name: 'Ram Suya', price: 6000, description: 'Flavorful and spicy ram skewers.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'ram suya' },
    ],
    reviews: [
      { id: 'r3', author: 'Aisha Lawal', rating: 5, text: 'Amazing Suya selection!', date: '2023-10-24' },
    ],
  },
  {
    id: '3',
    name: 'Mama Put',
    rating: 4.2,
    deliveryTime: '20-30 min',
    cuisine: ['Local', 'Buka'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'local food stall',
    menu: [
        { id: 'm6', name: 'Amala & Ewedu', price: 5500, description: 'Classic yoruba swallow dish.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'amala ewedu' },
        { id: 'm7', name: 'Ofada Rice & Stew', price: 6000, description: 'Local ofada rice with spicy stew.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'ofada rice' },
    ],
    reviews: [
        { id: 'r4', author: 'Musa Ibrahim', rating: 4, text: 'Fast and delicious.', date: '2023-10-23' },
    ],
  },
  {
    id: '4',
    name: 'Buka Specials',
    rating: 4.9,
    deliveryTime: '40-50 min',
    cuisine: ['Nigerian', 'Home-style'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'nigerian buka',
    menu: [
        { id: 'm8', name: 'Efo Riro & Semo', price: 4500, description: 'Rich vegetable soup with semolina.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'efo riro' },
        { id: 'm9', name: 'Peppered Snails', price: 6500, description: 'Spicy and savory snails.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'peppered snail' },
    ],
    reviews: [
        { id: 'r5', author: 'Bello Sani', rating: 5, text: 'Freshest local ingredients!', date: '2023-10-22' },
    ],
  }
];

export const getAllRestaurants = (): Restaurant[] => restaurants;

export const getRestaurantById = (id: string): Restaurant | undefined =>
  restaurants.find((r) => r.id === id);

export const getPopularRestaurants = (): Restaurant[] =>
  [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 3);
  
export const getFeaturedMeals = () => {
    const allMeals = restaurants.flatMap(r => r.menu);
    return allMeals.slice(0, 4);
};
