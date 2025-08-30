import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/pokegrid');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <div>
        <img 
          src="/images/pokemon.png"
          alt="Logo de Pokémon" 
          className="h-32 md:h-32 lg:h-32 w-auto object-contain mb-10" 
        />
      </div>

      <button 
        onClick={handleStart} 
        className="px-8 py-3 bg-red-500 text-white font-bold font-pixel text-2xl rounded-full hover:bg-red-700 transition-all duration-300 transform hover:scale-110"
      >
        START
      </button>
      
    </div>
  );
};

export default LandingPage;