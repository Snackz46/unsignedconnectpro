
import React from 'react';
import { VideoIcon } from './icons/VideoIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50 flex-shrink-0 z-10">
      <div className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3">
          <VideoIcon className="w-8 h-8 text-indigo-400" />
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Unsigned Connect <span className="text-indigo-400">Pro</span>
          </h1>
        </div>
        {/* User profile / settings can go here in the future */}
        <div className="w-9 h-9 bg-gray-700 rounded-full border-2 border-gray-600"></div>
      </div>
    </header>
  );
};

export default Header;