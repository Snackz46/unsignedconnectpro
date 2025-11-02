
import React from 'react';
import { Page } from '../../App';
import { VideoIcon } from '../icons/VideoIcon';
import { MusicIcon } from '../icons/MusicIcon';
import { MicIcon } from '../icons/MicIcon';
import { StreamIcon } from '../icons/StreamIcon';
import { BookIcon } from '../icons/BookIcon';
import { VideoUploadIcon } from '../icons/VideoUploadIcon';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const navItems = [
  { id: 'video-studio', label: 'AI Video Studio', icon: VideoIcon, pro: false },
  { id: 'video-distribution', label: 'Video Distribution', icon: VideoUploadIcon, pro: true },
  { id: 'distribution', label: 'Music Distribution', icon: MusicIcon, pro: true },
  { id: 'live-gigs', label: 'Live Gigs', icon: MicIcon, pro: true },
  { id: 'virtual-shows', label: 'Virtual Shows', icon: StreamIcon, pro: true },
  { id: 'industry-guide', label: 'Industry Guide', icon: BookIcon, pro: true },
] as const;


const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {

  const NavLink: React.FC<{item: typeof navItems[number]}> = ({ item }) => {
    const isActive = currentPage === item.id;
    return (
      <button
        onClick={() => setCurrentPage(item.id)}
        className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
          isActive
            ? 'bg-indigo-500/20 text-indigo-300'
            : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
        }`}
      >
        <item.icon className="w-6 h-6 flex-shrink-0" />
        <span className="font-medium text-sm text-left">{item.label}</span>
        {item.pro && (
            <span className="ml-auto text-xs font-semibold bg-yellow-400/20 text-yellow-300 px-2 py-0.5 rounded-full">PRO</span>
        )}
      </button>
    );
  };

  return (
    <aside className="w-64 bg-gray-900/50 border-r border-gray-700/50 p-4 flex-shrink-0 hidden md:block">
      <nav className="space-y-2">
        {navItems.map(item => <NavLink key={item.id} item={item} />)}
      </nav>
    </aside>
  );
};

export default Sidebar;