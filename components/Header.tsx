
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-tight">
        PC Stress Test Simulator
      </h1>
      <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-400">
        Monitor your PC's simulated performance and thermal throttling under sustained, heavy load.
      </p>
    </header>
  );
};

export default Header;
