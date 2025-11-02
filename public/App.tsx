
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/navigation/Sidebar';
import VideoGenerator from './components/VideoGenerator';
import MusicDistribution from './components/pages/MusicDistribution';
import LiveGigs from './components/pages/LiveGigs';
import VirtualShows from './components/pages/VirtualShows';
import IndustryGuide from './components/pages/IndieBible';
import VideoDistribution from './components/pages/VideoDistribution';

export type Page = 'video-studio' | 'video-distribution' | 'distribution' | 'live-gigs' | 'virtual-shows' | 'industry-guide';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('video-studio');

  const renderPage = () => {
    switch (currentPage) {
      case 'video-studio':
        return <VideoGenerator />;
      case 'video-distribution':
        return <VideoDistribution />;
      case 'distribution':
        return <MusicDistribution />;
      case 'live-gigs':
        return <LiveGigs />;
      case 'virtual-shows':
        return <VirtualShows />;
      case 'industry-guide':
        return <IndustryGuide />;
      default:
        return <VideoGenerator />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
      <footer className="text-center py-2 text-gray-600 text-xs border-t border-gray-800 md:pl-64">
        <p>Powered by Gemini. Built for independent artists.</p>
      </footer>
    </div>
  );
};

export default App;