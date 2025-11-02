import React, { useState } from 'react';
import AiVideoGenerator from './video-studio/AiVideoGenerator';
import LyricVideoGenerator from './video-studio/LyricVideoGenerator';
import MusicVisualizer from './video-studio/MusicVisualizer';
import ReelsCreator from './video-studio/ReelsCreator';

type VideoTool = 'ai-generator' | 'lyric-video' | 'visualizer' | 'reels-creator';

const videoTools = [
  { id: 'ai-generator', label: 'AI Generator', pro: false },
  { id: 'lyric-video', label: 'Lyric Video', pro: true },
  { id: 'visualizer', label: 'Music Visualizer', pro: true },
  { id: 'reels-creator', label: 'Reels Creator', pro: true },
];

const VideoGenerator: React.FC = () => {
  const [activeTool, setActiveTool] = useState<VideoTool>('ai-generator');

  return (
    <div>
      <div className="border-b border-gray-700 mb-6">
        <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
          {videoTools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id as VideoTool)}
              className={`${
                activeTool === tool.id
                  ? 'border-indigo-400 text-indigo-300'
                  : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
              } whitespace-nowrap group inline-flex items-center py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              <span>{tool.label}</span>
              {tool.pro && <span className="ml-2 text-xs font-semibold bg-yellow-400/20 text-yellow-300 px-2 py-0.5 rounded-full">PRO</span>}
            </button>
          ))}
        </nav>
      </div>

      <div>
        {activeTool === 'ai-generator' && <AiVideoGenerator />}
        {activeTool === 'lyric-video' && <LyricVideoGenerator />}
        {activeTool === 'visualizer' && <MusicVisualizer />}
        {activeTool === 'reels-creator' && <ReelsCreator />}
      </div>
    </div>
  );
};

export default VideoGenerator;