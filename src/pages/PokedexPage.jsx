import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { fetchPokemonDetails } from '../services/pokeapi';
import { useFavorites } from '../hooks/useFavorites';
import { typeColors, POKEBALL_PLACEHOLDER, FALLBACK_IMAGE_URL } from '../utils/constants';

const formatHeightToImperial = (decimeters) => {
  if (decimeters === undefined || decimeters === null) return "???";
  const meters = decimeters / 10;
  const totalInches = meters * 39.3701;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return `${feet}'${inches.toString().padStart(2, '0')}"`;
};

const formatWeightToImperial = (hectograms) => {
  if (hectograms === undefined || hectograms === null) return "???";
  const kilograms = hectograms / 10;
  const pounds = kilograms * 2.20462;
  return `${pounds.toFixed(1)} lbs`;
};

const PokedexPage = () => {
  const { pokemonName } = useParams();
  const navigate = useNavigate();
  const [pokemonData, setPokemonData] = useState(null);
  const [speciesData, setSpeciesData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      try {
        const data = await fetchPokemonDetails(pokemonName);
        setPokemonData(data?.details || null);
        setSpeciesData(data?.species || null);
      } catch (error) {
        console.error("An error occurred while fetching Pokémon details:", error);
        setPokemonData(null);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [pokemonName]);

  if (loading) {
    return <Loader />;
  }

  if (!pokemonData) {
    return (
      <div className="text-center p-8 max-w-lg mx-auto bg-white rounded-lg shadow-md my-8 font-pixel">
        <h1 className="text-2xl font-bold text-red-500 mb-4">Pokémon Not Found!</h1>
        <p className="text-gray-600 font-pixel-body">Data for the requested Pokémon could not be found.</p>
        <button 
          onClick={() => navigate('/pokegrid')}
          className="mt-4 font-pixel text-sm py-2 px-4 border-b-4 rounded-lg active:translate-y-1 active:border-b-0 transition-all bg-blue-500 border-blue-700 text-white hover:bg-blue-600 hover:border-blue-800"
        >
          Back to Grid
        </button>
      </div>
    );
  }

  const imageUrl = pokemonData.sprites.front_default || FALLBACK_IMAGE_URL;
  const description = speciesData?.flavor_text_entries?.find(entry => entry.language.name === 'en')?.flavor_text.replace(/[\n\f]/g, ' ') ?? '???';
  
  const handleFavoriteClick = () => {
    if (isFavorite(pokemonData.id)) {
      removeFavorite(pokemonData.id);
    } else {
      addFavorite(pokemonData);
    }
  };
  const isPokemonFavorite = isFavorite(pokemonData.id);

  return (
    <div className="p-4 flex flex-col items-center">
      
      <div className="w-full max-w-lg flex justify-between items-center mb-4">
        <button
          onClick={() => navigate('/pokegrid')}
          className="font-pixel text-sm py-2 px-4 border-b-4 rounded-lg active:translate-y-1 active:border-b-0 transition-all bg-blue-500 border-blue-700 text-white hover:bg-blue-600 hover:border-blue-800"
        >
          Back to Grid
        </button>

        <button
          onClick={handleFavoriteClick}
          className={`font-pixel text-sm py-2 px-4 border-b-4 rounded-lg active:translate-y-1 active:border-b-0 transition-all ${
            isPokemonFavorite
              ? 'bg-yellow-400 border-yellow-600 text-black hover:bg-yellow-500 hover:border-yellow-700'
              : 'bg-green-500 border-green-700 text-white hover:bg-green-600 hover:border-green-800'
          }`}
        >
          {isPokemonFavorite ? 'Remove Favorite' : 'Add to Favorites'}
        </button>
      </div>

      <div className="font-pixel w-full max-w-lg bg-[#D6F5D6] border-4 border-gray-700 rounded-t-2xl p-4 shadow-xl text-black">
        <div className="text-center border-b-2 border-gray-500 pb-2 mb-2">
          <p className="text-sm">Pokédex registration completed.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white border-4 border-yellow-200 rounded-lg p-2 w-full">
              <div className="border-4 border-green-300 rounded-lg w-full">
                <img 
                  src={imageUrl} 
                  alt={pokemonData.name} 
                  className="mx-auto w-36 h-36 image-pixelated object-contain" 
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-start text-sm space-y-2">
            <div className="bg-yellow-100 rounded-lg p-1">
              <div className="flex items-start gap-2">
                <img src={POKEBALL_PLACEHOLDER} alt="pokeball" className="w-5 h-5 mt-1" />
                <div className="flex-grow">
                  <p className="capitalize text-base md:text-lg">
                    {pokemonData.id.toString().padStart(3, '0')} {pokemonData.name.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              {pokemonData.types.map(({ type }) => (
                <span 
                  key={type.name} 
                  className={`px-3 py-1 text-xs text-white rounded-md shadow-sm ${typeColors[type.name] || 'bg-gray-500'}`}
                >
                  {type.name.toUpperCase()}
                </span>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              <p>HT <span className="float-right">{formatHeightToImperial(pokemonData.height)}</span></p>
              <p>WT <span className="float-right">{formatWeightToImperial(pokemonData.weight)}</span></p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="font-pixel w-full max-w-lg bg-blue-300 border-gray-700 border-l-4 border-r-4 border-b-4 rounded-b-2xl p-4 shadow-xl text-black">
        <div className="bg-white rounded-lg p-3 text-xs shadow-inner">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default PokedexPage;