import React from 'react';

const POKEBALL_IMAGE_URL = '/images/pokeball.svg';

const LoaderHome = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <img 
        src={POKEBALL_IMAGE_URL} 
        alt="Loading..." 
        className="w-24 h-24 animate-spin-slow"
      />
      <p className="mt-4 text-xl font-pixel text-gray-700">Loading...</p>
    </div>
  );
};

export default LoaderHome;