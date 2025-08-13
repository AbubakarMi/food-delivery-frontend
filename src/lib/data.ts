import type { Restaurant } from './types';

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizza Palace',
    rating: 4.5,
    deliveryTime: '25-35 min',
    cuisine: ['Pizza', 'Italian'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'pizza restaurant',
    menu: [
      { id: 'm1', name: 'Margherita Pizza', price: 12.99, description: 'Classic cheese and tomato pizza.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'margherita pizza' },
      { id: 'm2', name: 'Pepperoni Pizza', price: 14.99, description: 'Pizza with spicy pepperoni.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'pepperoni pizza' },
      { id: 'm3', name: 'Garlic Bread', price: 5.99, description: 'Warm garlic bread with cheese.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'garlic bread' },
    ],
    reviews: [
      { id: 'r1', author: 'Jane Doe', rating: 5, text: 'Best pizza in town!', date: '2023-10-26' },
      { id: 'r2', author: 'John Smith', rating: 4, text: 'Great value and fast delivery.', date: '2023-10-25' },
    ],
  },
  {
    id: '2',
    name: 'The Vegan Spot',
    rating: 4.8,
    deliveryTime: '30-40 min',
    cuisine: ['Vegan', 'Healthy'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'vegan food',
    menu: [
      { id: 'm4', name: 'Vegan Burger', price: 15.99, description: 'Plant-based burger with all the fixings.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'vegan burger' },
      { id: 'm5', name: 'Quinoa Salad', price: 11.99, description: 'Healthy and refreshing quinoa salad.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'quinoa salad' },
    ],
    reviews: [
      { id: 'r3', author: 'Alice Johnson', rating: 5, text: 'Amazing vegan options!', date: '2023-10-24' },
    ],
  },
  {
    id: '3',
    name: 'Shawarma King',
    rating: 4.2,
    deliveryTime: '20-30 min',
    cuisine: ['Middle Eastern', 'Shawarma'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'shawarma wrap',
    menu: [
        { id: 'm6', name: 'Chicken Shawarma', price: 10.99, description: 'Classic chicken shawarma wrap.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'chicken shawarma' },
        { id: 'm7', name: 'Beef Shawarma', price: 11.99, description: 'Hearty beef shawarma wrap.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'beef shawarma' },
    ],
    reviews: [
        { id: 'r4', author: 'Bob Brown', rating: 4, text: 'Quick and tasty.', date: '2023-10-23' },
    ],
  },
  {
    id: '4',
    name: 'Sushi Central',
    rating: 4.9,
    deliveryTime: '40-50 min',
    cuisine: ['Japanese', 'Sushi'],
    imageUrl: 'https://placehold.co/600x400',
    dataAiHint: 'sushi platter',
    menu: [
        { id: 'm8', name: 'California Roll', price: 8.99, description: 'Crab, avocado, and cucumber.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'sushi roll' },
        { id: 'm9', name: 'Tuna Nigiri', price: 12.99, description: 'Fresh tuna on rice.', imageUrl: 'https://placehold.co/300x200', dataAiHint: 'tuna nigiri' },
    ],
    reviews: [
        { id: 'r5', author: 'Charlie Davis', rating: 5, text: 'The freshest sushi!', date: '2023-10-22' },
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
