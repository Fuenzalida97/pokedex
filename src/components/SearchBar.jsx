import React from 'react';

const SearchBar = ({ value, onChange, onClearSearch }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  return (
    <div className="flex w-full items-center gap-2">
      <input 
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder="Search Pokémon..."
        className="w-full px-4 py-2 bg-white font-pixel text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 border-b-4 border-gray-400"
      />

      {value && (
        <button
          onClick={onClearSearch}
          className="bg-red-500 text-white font-pixel text-sm py-2 px-4 border-b-4 rounded-lg border-red-800 hover:bg-red-400 hover:border-red-700 active:translate-y-1 active:border-b-0 transition-all flex-shrink-0"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default SearchBar;