'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'foodie-go-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage', error);
      setFavorites([]);
    }
    setIsLoaded(true);
  }, []);

  const toggleFavorite = useCallback((restaurantId: string) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(restaurantId)
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      } catch (error) {
        console.error('Failed to save favorites to localStorage', error);
      }
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback(
    (restaurantId: string) => {
      return favorites.includes(restaurantId);
    },
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite, isLoaded };
};
