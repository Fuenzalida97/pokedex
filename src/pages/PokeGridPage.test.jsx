import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import PokeGridPage from './PokeGridPage';
import { usePokemonData } from '../hooks/usePokemonData';
import { FavoritesProvider } from '../context/FavoritesContext';

vi.mock('../hooks/usePokemonData');

describe('PokeGridPage', () => {

  it('should render the loader while fetching data', () => {
    usePokemonData.mockReturnValue({ loading: true, displayPokemons: [] });

    render(
      <MemoryRouter>
        <FavoritesProvider>
          <PokeGridPage />
        </FavoritesProvider>
      </MemoryRouter>
    );
    
    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });

  it('should render a list of pokemon when data is loaded', async () => {
    usePokemonData.mockReturnValue({
      loading: false,
      displayPokemons: [
        { id: 1, name: 'bulbasaur', sprites: { front_default: '' }, types: [{ type: { name: 'grass' } }] },
        { id: 4, name: 'charmander', sprites: { front_default: '' }, types: [{ type: { name: 'fire' } }] },
      ],
      totalPages: 1, currentPage: 0, favorites: [],
    });

    render(
      <MemoryRouter>
        <FavoritesProvider>
          <PokeGridPage />
        </FavoritesProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/bulbasaur/i)).toBeInTheDocument();
      expect(screen.getByText(/charmander/i)).toBeInTheDocument();
    });
  });

  it('should render "No Pokémon found" message when there are no pokemons', () => {
    usePokemonData.mockReturnValue({
      loading: false, displayPokemons: [], totalPages: 0,
      currentPage: 0, favorites: [], showOnlyFavorites: false,
    });

    render(
      <MemoryRouter>
        <FavoritesProvider>
          <PokeGridPage />
        </FavoritesProvider>
      </MemoryRouter>
    );
    
    expect(screen.getByText(/no pokémon found/i)).toBeInTheDocument();
  });

  it('should render the main title logo', () => {
    usePokemonData.mockReturnValue({
      loading: false, displayPokemons: [], favorites: [],
    });

    render(
      <MemoryRouter>
        <FavoritesProvider>
          <PokeGridPage />
        </FavoritesProvider>
      </MemoryRouter>
    );
    
    expect(screen.getByAltText(/pokégrid logo/i)).toBeInTheDocument();
  });
});