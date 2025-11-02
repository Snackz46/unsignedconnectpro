import React from 'react';
import { UploadIcon } from '../icons/UploadIcon';
import { MobileIcon } from '../icons/MobileIcon';
import { TextIcon } from '../icons/TextIcon';
import { MusicIcon } from '../icons/MusicIcon';

const ReelsCreator: React.FC = () => {
    return (
         <div className="max-w-5xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-8 shadow-2xl border border-gray-700/50">
                <div className="flex items-center space-x-3 mb-6">
                    <div className="bg-indigo-500/10 p-2.5 rounded-lg"><MobileIcon className="w-7 h-7 text-indigo-400"/></div>
                    <div>
                        <h2 className="text-3xl font-bold text-white">Reels Creator</h2>
                        <p className="text-gray-400">Create short-form vertical videos for social media.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Panel: Inputs */}
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">1. Add Media & Audio</label>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col items-center justify-center p-4 border-2 border-gray-600 border-dashed rounded-md text-center">
                                    <UploadIcon className="h-8 w-8 text-gray-500 mb-2" />
                                    <label htmlFor="video-upload-reels" className="text-sm font-medium text-indigo-400 cursor-pointer hover:text-indigo-300">Upload Video/Image</label>
                                     <input id="video-upload-reels" type="file" className="sr-only" />
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 border-2 border-gray-600 border-dashed rounded-md text-center">
                                    <MusicIcon className="h-8 w-8 text-gray-500 mb-2" />
                                    <label htmlFor="audio-upload-reels" className="text-sm font-medium text-indigo-400 cursor-pointer hover:text-indigo-300">Add Audio</label>
                                     <input id="audio-upload-reels" type="file" className="sr-only" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="text-overlay" className="block text-sm font-medium text-gray-300 mb-2">2. Add Text Overlay</label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <TextIcon className="h-5 w-5 text-gray-500" />
                                </div>
                                 <input
                                    id="text-overlay"
                                    type="text"
                                    placeholder="Your text here..."
                                    className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 pl-10 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>
                         <div>
                            <button
                                type="button"
                                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                            >
                                Create Reel
                            </button>
                        </div>
                    </div>
                    {/* Right Panel: Preview */}
                    <div className="flex flex-col items-center">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Preview</label>
                        <div className="w-full max-w-[250px] aspect-[9/16] bg-gray-900/50 rounded-2xl border-4 border-gray-700 flex items-center justify-center">
                             <p className="text-gray-500 text-sm">9:16 Preview</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ReelsCreator;