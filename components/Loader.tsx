import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 text-white/80">
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 rounded-full bg-[#00E0FF] animate-pulse"></div>
        <div className="w-4 h-4 rounded-full bg-[#00E0FF] animate-pulse [animation-delay:0.2s]"></div>
        <div className="w-4 h-4 rounded-full bg-[#00E0FF] animate-pulse [animation-delay:0.4s]"></div>
      </div>
      <p className="mt-4 text-lg">Analyzing symptoms...</p>
    </div>
  );
};

export default Loader;
