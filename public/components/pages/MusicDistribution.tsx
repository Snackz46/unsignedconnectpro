import React from 'react';
import { PlusIcon } from '../icons/PlusIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';
import { MusicIcon } from '../icons/MusicIcon';
import { ClockIcon } from '../icons/ClockIcon';
import { ChevronRightIcon } from '../icons/ChevronRightIcon';


const mockReleases = [
    {
        artwork: 'https://placehold.co/100x100/1e293b/94a3b8?text=Neon+Dreams',
        title: 'Neon Dreams',
        artist: 'Synthwave Rider',
        type: 'Album',
        status: 'Live',
        releaseDate: '2024-07-15',
        streams: '1,2M',
    },
    {
        artwork: 'https://placehold.co/100x100/1e293b/94a3b8?text=City+Lights',
        title: 'City Lights',
        artist: 'Synthwave Rider',
        type: 'Single',
        status: 'Live',
        releaseDate: '2024-06-20',
        streams: '450K',
    },
    {
        artwork: 'https://placehold.co/100x100/1e293b/94a3b8?text=Midnight+Drive',
        title: 'Midnight Drive',
        artist: 'Synthwave Rider',
        type: 'EP',
        status: 'In Review',
        releaseDate: '2024-08-01',
        streams: '-',
    },
     {
        artwork: 'https://placehold.co/100x100/1e293b/94a3b8?text=Lost+Tapes',
        title: 'The Lost Tapes',
        artist: 'Synthwave Rider',
        type: 'Album',
        status: 'Scheduled',
        releaseDate: '2024-09-10',
        streams: '-',
    },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = "px-2 py-0.5 text-xs font-semibold rounded-full inline-flex items-center";
    switch (status) {
        case 'Live':
            return <span className={`${baseClasses} bg-green-500/20 text-green-300`}>
                <span className="w-2 h-2 rounded-full bg-green-400 mr-1.5"></span>Live
            </span>;
        case 'In Review':
            return <span className={`${baseClasses} bg-yellow-500/20 text-yellow-300`}>
                 <span className="w-2 h-2 rounded-full bg-yellow-400 mr-1.5 animate-pulse"></span>In Review
            </span>;
        case 'Scheduled':
            return <span className={`${baseClasses} bg-blue-500/20 text-blue-300`}>
                <ClockIcon className="w-3 h-3 mr-1"/>Scheduled
            </span>;
        default:
            return <span className={`${baseClasses} bg-gray-500/20 text-gray-300`}>{status}</span>;
    }
};


const MusicDistribution: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold text-white">Music Distribution</h2>
                    <p className="text-gray-400 mt-1">Distribute your music to major platforms and track its performance.</p>
                </div>
                <button className="flex items-center space-x-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">
                    <PlusIcon className="w-5 h-5" />
                    <span>New Release</span>
                </button>
            </div>

            {/* Analytics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 flex items-start space-x-4">
                    <div className="bg-indigo-500/10 p-3 rounded-lg"><ChartBarIcon className="w-6 h-6 text-indigo-400"/></div>
                    <div>
                        <p className="text-sm text-gray-400">Total Streams</p>
                        <p className="text-3xl font-bold text-white">1.65M</p>
                    </div>
                </div>
                 <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 flex items-start space-x-4">
                    <div className="bg-indigo-500/10 p-3 rounded-lg"><MusicIcon className="w-6 h-6 text-indigo-400"/></div>
                    <div>
                        <p className="text-sm text-gray-400">Monthly Listeners</p>
                        <p className="text-3xl font-bold text-white">89.2K</p>
                    </div>
                </div>
                 <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 flex items-start space-x-4">
                    <div className="bg-indigo-500/10 p-3 rounded-lg"><ClockIcon className="w-6 h-6 text-indigo-400"/></div>
                    <div>
                        <p className="text-sm text-gray-400">Next Release</p>
                        <p className="text-3xl font-bold text-white">Aug 1, 2024</p>
                    </div>
                </div>
            </div>
            
            {/* Releases Table */}
            <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
                 <div className="p-6">
                     <h3 className="text-xl font-bold text-white">Recent Releases</h3>
                 </div>
                 <div className="overflow-x-auto">
                     <table className="min-w-full divide-y divide-gray-700/50">
                        <thead className="bg-gray-900/20">
                            <tr>
                                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-300">Release</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Type</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Status</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Release Date</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Streams</th>
                                <th scope="col" className="relative py-3.5 pl-3 pr-6">
                                    <span className="sr-only">View</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                             {mockReleases.map((release) => (
                                <tr key={release.title} className="hover:bg-gray-700/30 transition-colors">
                                    <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm">
                                        <div className="flex items-center">
                                            <div className="h-11 w-11 flex-shrink-0">
                                                <img className="h-11 w-11 rounded-md" src={release.artwork} alt="" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="font-medium text-white">{release.title}</div>
                                                <div className="text-gray-400">{release.artist}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">{release.type}</td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300"><StatusBadge status={release.status} /></td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">{release.releaseDate}</td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-white">{release.streams}</td>
                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                                        <a href="#" className="text-indigo-400 hover:text-indigo-300 inline-flex items-center">
                                            View<ChevronRightIcon className="w-4 h-4 ml-1"/>
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MusicDistribution;