import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="pokeball"></div>
      <p className='font-pixel'>Loading...</p>
    </div>
  );
};

export default Loader;