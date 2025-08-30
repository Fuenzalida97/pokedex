import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { typeColors, FALLBACK_IMAGE_URL } from '../utils/constants';

const PokemonCard = ({ pokemon }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (isFavorite(pokemon.id)) {
      removeFavorite(pokemon.id);
    } else {
      addFavorite(pokemon);
    }
  };

  return (
    <Link to={`/pokemon/${pokemon.name}`}>
      <div className="border-4 border-black rounded-lg shadow-md hover:shadow-xl transition-shadow bg-red-600 text-center flex flex-col justify-between h-full p-6 font-pixel">
        
        <div className="bg-black p-2 rounded-lg">
          <img 
            src={pokemon.sprites.front_default || FALLBACK_IMAGE_URL} 
            alt={pokemon.name} 
            className='w-2/3 h-auto mx-auto image-pixelated'
          />
          <h3 className="font-bold text-lg capitalize mt-2 text-yellow-300">
            #{pokemon.id} {pokemon.name}
          </h3>
        </div>
        
        <div className="bg-yellow-100 p-2 mt-2 rounded-lg text-black text-sm min-h-[60px] flex justify-center items-center gap-2">
          {pokemon.types.map(({ type }) => (
            <span 
              key={type.name} 
              className={`px-2 py-1 text-xs text-white rounded-md shadow-sm ${typeColors[type.name] || 'bg-gray-500'}`}
            >
              {type.name.toUpperCase()}
            </span>
          ))}
        </div>
        
        <button 
          onClick={handleFavoriteClick}
          className={`w-full mt-2 font-pixel text-sm py-2 px-4 border-b-4 rounded-lg active:translate-y-1 active:border-b-0 transition-all ${
            isFavorite(pokemon.id)
              ? 'bg-yellow-400 border-yellow-600 text-black hover:bg-yellow-500 hover:border-yellow-700'
              : 'bg-green-500 border-green-700 text-white hover:bg-green-600 hover:border-green-800'
          }`}
        >
          {isFavorite(pokemon.id) ? 'Remove Favorite' : 'Add to Favorites'}
        </button>
      </div>
    </Link>
  );
};

export default React.memo(PokemonCard);