import React, { useState } from 'react';

const Tusbax = () => {
  // State to manage the count value
  const [count, setCount] = useState(0);

  // Function to handle the increment of the count
  const handleCount = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Function to handle the reset of the count
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-gray-100 p-4">
      {/* Container for the Tusbax component */}
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-sm flex flex-col items-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white animate-pulse">
          Tusbax App
        </h1>
        
        {/* Display for the current count */}
        <div className="w-full text-center">
          <input
            type="text"
            readOnly
            value={count}
            className="w-full h-24 text-6xl md:text-7xl font-bold text-center bg-gray-700 text-white rounded-xl border-4 border-yellow-500 shadow-inner focus:outline-none"
          />
        </div>
        
        {/* Control buttons for reset and count */}
        <div className="flex w-full justify-between items-center space-x-4">
          <button
            onClick={handleReset}
            className="flex-1 px-6 py-3 rounded-lg bg-red-600 text-white font-semibold shadow-md hover:bg-red-700 transition-colors"
          >
            Reset
          </button>
          
          <button
            id="Led"
            className="flex-1 px-6 py-3 rounded-lg bg-green-600 text-white font-semibold shadow-md hover:bg-green-700 transition-colors"
          >
            Led
          </button>
        </div>
        
        {/* Main count button, made large and prominent */}
        <div className="w-full flex justify-center">
          <button
            onClick={handleCount}
            className="w-32 h-32 rounded-full bg-blue-600 text-white text-3xl font-bold shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-transform"
          >
            Count
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tusbax;
