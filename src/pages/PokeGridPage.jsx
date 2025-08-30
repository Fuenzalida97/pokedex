import React from 'react';
import PokemonCard from '../components/PokemonCard';
import LoaderHome from '../components/LoaderHome';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import { usePokemonData } from '../hooks/usePokemonData';

const PokeGridPage = () => {
  const {
    loading,
    isUpdating,
    displayPokemons,
    currentPage,
    setCurrentPage,
    totalPages,
    searchTerm,
    setSearchTerm,
    showOnlyFavorites,
    setShowOnlyFavorites,
    favorites,
  } = usePokemonData();

  const handleFavoritesToggle = () => {
    setShowOnlyFavorites(prev => !prev);
    setCurrentPage(0);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  if (loading) return <LoaderHome />;

  return (
    <div className="poke-grid-page p-4 max-w-7xl mx-auto">
      <img 
        src="/images/pokedex.png" 
        alt="PokéGrid Logo" 
        className="mx-auto my-6 h-20 md:h-24" 
      />
      
      <div className={`flex flex-col md:flex-row items-center ${
        showOnlyFavorites ? 'md:justify-end' : 'md:justify-between'
      } gap-4 mb-6`}>
        
        { !showOnlyFavorites && (
          <div className="w-full md:flex-grow">
            <SearchBar 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClearSearch={handleClearSearch}
            />
          </div>
        )}
        
        <button
          onClick={handleFavoritesToggle}
          className={`font-pixel text-sm py-2 px-4 border-b-4 rounded-lg active:translate-y-1 active:border-b-0 transition-all w-full md:w-auto whitespace-nowrap flex-shrink-0 ${
            showOnlyFavorites
              ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-500 border-blue-900 hover:border-blue-500' 
              : 'bg-blue-600 text-yellow-300 hover:bg-blue-900 disabled:opacity-50 hover:border-blue-500 border-yellow-200'
          }`}
          disabled={!showOnlyFavorites && (favorites || []).length === 0}
        >
          {showOnlyFavorites ? 'Show All' : `Show Favorites (${(favorites || []).length})`}
        </button>
      </div>
      
      <div className={`transition-opacity duration-300 ${isUpdating ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        {displayPokemons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {displayPokemons.map(pokemon => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-xl text-gray-500 font-pixel">
              {showOnlyFavorites && favorites.length === 0 ? 'You have no favorite Pokémon yet.' : 'No Pokémon found.'}
            </p>
          </div>
        )}
      </div>
      
      <Pagination 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
};

export default PokeGridPage;