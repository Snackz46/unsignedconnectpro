import React from 'react';
import { UploadIcon } from '../icons/UploadIcon';
import { WaveformIcon } from '../icons/WaveformIcon';
import { VideoIcon } from '../icons/VideoIcon';

const visualizerStyles = [
    { name: 'Classic Waveform', image: 'https://placehold.co/300x150/1e293b/4f46e5?text=Wave' },
    { name: 'Circular Spectrum', image: 'https://placehold.co/300x150/1e293b/4f46e5?text=Circle' },
    { name: 'Particle Burst', image: 'https://placehold.co/300x150/1e293b/4f46e5?text=Particles' },
    { name: 'Neon Tunnel', image: 'https://placehold.co/300x150/1e293b/4f46e5?text=Tunnel' },
];

const MusicVisualizer: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-8 shadow-2xl border border-gray-700/50">
                <div className="flex items-center space-x-3 mb-6">
                     <div className="bg-indigo-500/10 p-2.5 rounded-lg"><WaveformIcon className="w-7 h-7 text-indigo-400"/></div>
                    <div>
                        <h2 className="text-3xl font-bold text-white">Music Visualizer</h2>
                        <p className="text-gray-400">Create stunning visuals that react to your music.</p>
                    </div>
                </div>

                 <div className="space-y-6">
                    <div>
                        <label htmlFor="audio-upload-viz" className="block text-sm font-medium text-gray-300 mb-2">
                            1. Upload Audio Track
                        </label>
                         <div className="mt-1 flex justify-center px-6 py-4 border-2 border-gray-600 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <UploadIcon className="mx-auto h-8 w-8 text-gray-500" />
                                    <div className="flex text-sm text-gray-400">
                                        <label htmlFor="audio-upload-viz" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 px-1">
                                            <span>Upload a file</span>
                                            <input id="audio-upload-viz" name="audio-upload-viz" type="file" className="sr-only" accept="audio/*" />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-500">MP3, WAV, FLAC</p>
                                </div>
                            </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            2. Choose a Style
                        </label>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {visualizerStyles.map(style => (
                                <button key={style.name} className="group relative rounded-lg overflow-hidden border-2 border-gray-600 hover:border-indigo-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 transition-all">
                                    <img src={style.image} alt={style.name} className="w-full h-full object-cover"/>
                                    <div className="absolute inset-0 bg-black/50 flex items-end p-2">
                                        <p className="text-white text-xs font-medium">{style.name}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                     <div>
                        <button
                            type="button"
                            className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
                        >
                            Generate Visualizer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MusicVisualizer;