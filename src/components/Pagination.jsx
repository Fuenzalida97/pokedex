import React from 'react';

const Pagination = ({ currentPage, setCurrentPage, totalPages }) => {
  if (!totalPages || totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-2 sm:gap-4 my-8">
      <button className="bg-blue-500 text-white font-pixel text-sm py-2 px-4 border-b-4 rounded-lg border-blue-800 hover:bg-blue-400 hover:border-blue-700 active:translate-y-1 active:border-b-0" onClick={() => setCurrentPage(0)} disabled={currentPage === 0}>First</button>
      <button className="bg-blue-500 text-white font-pixel text-sm py-2 px-4 border-b-4 rounded-lg border-blue-800 hover:bg-blue-400 hover:border-blue-700 active:translate-y-1 active:border-b-0" onClick={() => setCurrentPage(c => c - 1)} disabled={currentPage === 0}>Previous</button>
      <span className="font-pixel">Page {currentPage + 1} of {totalPages}</span>
      <button className="bg-blue-500 text-white font-pixel text-sm py-2 px-4 border-b-4 rounded-lg border-blue-800 hover:bg-blue-400 hover:border-blue-700 active:translate-y-1 active:border-b-0" onClick={() => setCurrentPage(c => c + 1)} disabled={currentPage >= totalPages - 1}>Next</button>
      <button className="bg-blue-500 text-white font-pixel text-sm py-2 px-4 border-b-4 rounded-lg border-blue-800 hover:bg-blue-400 hover:border-blue-700 active:translate-y-1 active:border-b-0" onClick={() => setCurrentPage(totalPages - 1)} disabled={currentPage >= totalPages - 1}>Last</button>
    </div>
  );
};

export default Pagination;