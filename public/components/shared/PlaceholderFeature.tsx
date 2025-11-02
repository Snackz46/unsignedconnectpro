
import React from 'react';
import { LockIcon } from '../icons/LockIcon';

interface PlaceholderFeatureProps {
    title: string;
    description: string;
}

const PlaceholderFeature: React.FC<PlaceholderFeatureProps> = ({ title, description }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center bg-gray-800/50 rounded-2xl p-8 sm:p-12 shadow-2xl border border-gray-700/50 min-h-[400px] h-full">
            <div className="bg-indigo-500/10 p-4 rounded-full mb-6">
                <LockIcon className="w-10 h-10 text-indigo-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">{title}</h3>
            <p className="max-w-md text-gray-400 mb-6">{description}</p>
            <button className="py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">
                Upgrade to Pro
            </button>
        </div>
    );
};

export default PlaceholderFeature;