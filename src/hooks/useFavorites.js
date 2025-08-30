import { useContext } from 'react';
import { FavoritesContext } from '../context/context';

export const useFavorites = () => useContext(FavoritesContext);