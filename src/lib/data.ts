
import type { Restaurant } from './types';

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Gidan Abinci Mai Dadi',
    rating: 4.5,
    deliveryTime: '25-35 min',
    cuisine: ['Pizza', 'Italian'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'pizza restaurant',
    menu: [
      { id: 'm1', name: 'Pizza Margherita', price: 6500, description: 'Pizza mai cuku da tumatir.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'margherita pizza' },
      { id: 'm2', name: 'Pizza mai nama', price: 7500, description: 'Pizza mai yaji da nama.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'pepperoni pizza' },
      { id: 'm3', name: 'Gurasa da Tafarnuwa', price: 3000, description: 'Gurasa mai dumi da cuku.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'garlic bread' },
    ],
    reviews: [
      { id: 'r1', author: 'Fatima Garba', rating: 5, text: 'Pizza mafi dadi a gari!', date: '2023-10-26' },
      { id: 'r2', author: 'Adamu Bello', rating: 4, text: 'Farashi mai sauki da saurin kawowa.', date: '2023-10-25' },
    ],
  },
  {
    id: '2',
    name: 'Dandalin Kayan Ganye',
    rating: 4.8,
    deliveryTime: '30-40 min',
    cuisine: ['Kayan Ganye', 'Lafiyayye'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'vegan food',
    menu: [
      { id: 'm4', name: 'Burger na Ganye', price: 8500, description: 'Burger na shuke-shuke da kayan hadi.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'vegan burger' },
      { id: 'm5', name: 'Salad na Quinoa', price: 6000, description: 'Salad mai lafiya da sanyaya jiki.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'quinoa salad' },
    ],
    reviews: [
      { id: 'r3', author: 'Aisha Lawal', rating: 5, text: 'Zabi mai ban mamaki na kayan ganye!', date: '2023-10-24' },
    ],
  },
  {
    id: '3',
    name: 'Sarki Shawarma',
    rating: 4.2,
    deliveryTime: '20-30 min',
    cuisine: ['Gabas ta Tsakiya', 'Shawarma'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'shawarma wrap',
    menu: [
        { id: 'm6', name: 'Shawarma Kaza', price: 5500, description: 'Shawarma na kaza na gargajiya.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'chicken shawarma' },
        { id: 'm7', name: 'Shawarma Nama', price: 6000, description: 'Shawarma na nama mai gamsarwa.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'beef shawarma' },
    ],
    reviews: [
        { id: 'r4', author: 'Musa Ibrahim', rating: 4, text: 'Mai sauri da dadi.', date: '2023-10-23' },
    ],
  },
  {
    id: '4',
    name: 'Gidan Sushi',
    rating: 4.9,
    deliveryTime: '40-50 min',
    cuisine: ['Jafananci', 'Sushi'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'sushi platter',
    menu: [
        { id: 'm8', name: 'Kalifoniya Roll', price: 4500, description: 'Kaguwa, avocado, da kokwamba.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'sushi roll' },
        { id: 'm9', name: 'Tuna Nigiri', price: 6500, description: 'Sabon tuna akan shinkafa.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'tuna nigiri' },
    ],
    reviews: [
        { id: 'r5', author: 'Bello Sani', rating: 5, text: 'Sushi mafi sabo!', date: '2023-10-22' },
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
