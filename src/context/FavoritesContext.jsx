import React, { useState } from 'react';
import { FavoritesContext } from './context'; 

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (pokemon) => {
    if (!favorites.find(fav => fav.id === pokemon.id)) {
      setFavorites(prev => [...prev, pokemon]);
    }
  };

  const removeFavorite = (pokemonId) => {
    setFavorites(prev => prev.filter(p => p.id !== pokemonId));
  };

  const isFavorite = (pokemonId) => {
    return !!favorites.find(fav => fav.id === pokemonId);
  };

  const value = {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};