import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemons = async (page, limit = 30) => {
  try {
    const offset = page * limit;
    const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const pokemonList = response.data.results;
    const totalCount = response.data.count;

    const promises = pokemonList.map(pokemon => axios.get(pokemon.url));
    const results = await Promise.all(promises);
    const pokemons = results.map(res => res.data);

    return { pokemons, totalCount };
  } catch (error) {
    console.error("Error fetching Pokémon list:", error);
    return { pokemons: [], totalCount: 0 };
  }
};

export const fetchPokemonDetails = async (pokemonName) => {
  try {
    const detailsResponse = await axios.get(`${BASE_URL}/pokemon/${pokemonName}`);
    const details = detailsResponse.data;

    const speciesResponse = await axios.get(details.species.url);
    const species = speciesResponse.data;

    return { details, species };
  } catch (error) {
    console.error(`Error fetching details for ${pokemonName}:`, error);
    return null;
  }
};

export const fetchAllPokemonNames = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=1302`);
    return response.data.results;
  } catch (error) {
    console.error("Error fetching all Pokémon names:", error);
    return [];
  }
};

export const fetchPokemonByUrl = async (url) => {
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error(`Error fetching data from ${url}:`, error);
    return null;
  }
};