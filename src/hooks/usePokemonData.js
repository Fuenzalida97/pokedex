import { useState, useEffect, useMemo } from 'react'; 
import { useSearchParams } from 'react-router-dom';
import { useFavorites } from './useFavorites';
import { fetchPokemons, fetchAllPokemonNames, fetchPokemonByUrl } from '../services/pokeapi';
import { useDebounce } from './useDebounce';
import { POKEMONS_PER_PAGE} from '../utils/constants';

export const usePokemonData = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useFavorites();
  const initialPage = Math.max(0, (parseInt(searchParams.get('page')) || 1) - 1);

  const [masterList, setMasterList] = useState([]);
  const [allPokemonNames, setAllPokemonNames] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  useEffect(() => {
    setLoading(true);
    const loadInitialData = async () => {
      const [allNames, initialPageData] = await Promise.all([
        fetchAllPokemonNames(),
        fetchPokemons(0)
      ]);
      setAllPokemonNames(allNames);
      setMasterList(initialPageData.pokemons);
      setTotalPages(Math.ceil(initialPageData.totalCount / POKEMONS_PER_PAGE));
      setLoading(false);
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    if (loading) return;
    setCurrentPage(0);

    if (showOnlyFavorites) {
      setMasterList(favorites);
      setTotalPages(Math.ceil(favorites.length / POKEMONS_PER_PAGE));
      return;
    }

    if (debouncedSearchTerm) {
      setIsUpdating(true);
      const filteredByName = allPokemonNames.filter(p => p.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
      
      Promise.all(filteredByName.map(p => fetchPokemonByUrl(p.url)))
        .then(detailedResults => {
          setMasterList(detailedResults.filter(Boolean));
          setTotalPages(Math.ceil(detailedResults.length / POKEMONS_PER_PAGE));
        })
        .finally(() => setIsUpdating(false));
      return;
    }
    
    setIsUpdating(true);
    fetchPokemons(0).then(data => {
      setMasterList(data.pokemons);
      setTotalPages(Math.ceil(data.totalCount / POKEMONS_PER_PAGE));
    }).finally(() => setIsUpdating(false));

  }, [debouncedSearchTerm, showOnlyFavorites, favorites]);

  useEffect(() => {
    if (loading || debouncedSearchTerm || showOnlyFavorites) return;

    setIsUpdating(true);
    fetchPokemons(currentPage).then(data => {
      setMasterList(data.pokemons);
    }).finally(() => setIsUpdating(false));
  }, [currentPage]);
  
  const displayPokemons = useMemo(() => {
    if (showOnlyFavorites || debouncedSearchTerm) {
      const offset = currentPage * POKEMONS_PER_PAGE;
      return masterList.slice(offset, offset + POKEMONS_PER_PAGE);
    }
    return masterList;
  }, [masterList, currentPage, showOnlyFavorites, debouncedSearchTerm]);
  
  useEffect(() => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('page', String(currentPage + 1));
    setSearchParams(newSearchParams, { replace: true });
  }, [currentPage, setSearchParams]);

  return {
    loading,
    isUpdating,
    displayPokemons, currentPage, setCurrentPage, totalPages,
    searchTerm, setSearchTerm,
    showOnlyFavorites, setShowOnlyFavorites, favorites,
  };
};