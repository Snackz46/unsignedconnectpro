import React from 'react';
import { UploadIcon } from '../icons/UploadIcon';
import { TextIcon } from '../icons/TextIcon';
import { VideoIcon } from '../icons/VideoIcon';

const LyricVideoGenerator: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-8 shadow-2xl border border-gray-700/50">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="bg-indigo-500/10 p-2.5 rounded-lg"><TextIcon className="w-7 h-7 text-indigo-400"/></div>
                    <div>
                        <h2 className="text-3xl font-bold text-white">Lyric Video Creator</h2>
                        <p className="text-gray-400">Sync your lyrics to your audio track automatically.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Panel: Inputs */}
                    <div className="space-y-6">
                        <div>
                            <label htmlFor="audio-upload" className="block text-sm font-medium text-gray-300 mb-2">
                                1. Upload Audio Track
                            </label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <UploadIcon className="mx-auto h-10 w-10 text-gray-500" />
                                    <div className="flex text-sm text-gray-400">
                                        <label htmlFor="audio-upload" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 px-1">
                                            <span>Upload a file</span>
                                            <input id="audio-upload" name="audio-upload" type="file" className="sr-only" accept="audio/*" />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-500">MP3, WAV, FLAC</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="lyrics" className="block text-sm font-medium text-gray-300 mb-2">
                                2. Paste Lyrics
                            </label>
                            <textarea
                                id="lyrics"
                                rows={8}
                                placeholder="Paste your song lyrics here, one line at a time..."
                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200 placeholder-gray-500"
                            />
                        </div>
                    </div>

                    {/* Right Panel: Preview & Style */}
                    <div className="space-y-6">
                        <div>
                           <label className="block text-sm font-medium text-gray-300 mb-2">
                                3. Preview
                            </label>
                            <div className="aspect-video bg-gray-900/50 rounded-lg border border-gray-600 flex flex-col items-center justify-center text-gray-500">
                                <VideoIcon className="w-16 h-16"/>
                                <p className="mt-2 text-sm">Preview will appear here</p>
                            </div>
                        </div>
                         <div>
                            <button
                                type="button"
                                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
                            >
                                Generate Lyric Video
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LyricVideoGenerator;