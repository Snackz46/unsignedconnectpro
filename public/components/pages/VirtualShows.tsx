import React, { useState } from 'react';
import { PlusIcon } from '../icons/PlusIcon';
import { PlayIcon } from '../icons/PlayIcon';
import { VideoIcon } from '../icons/VideoIcon';
import GoLiveModal from '../virtual-shows/GoLiveModal';
import ArtistBackstage from '../virtual-shows/ArtistBackstage';
import WatchPage from '../virtual-shows/WatchPage';
import { ClapperboardIcon } from '../icons/ClapperboardIcon';


const mockShows = [
    {
        id: 'evt_1',
        title: 'Neon Dreams Album Release Party',
        date: '2024-08-20T20:00:00Z',
        status: 'Upcoming',
        ticketPrice: 5,
        ticketsSold: 128,
    },
    {
        id: 'evt_2',
        title: 'Live Acoustic Set & Q&A',
        date: '2024-07-25T19:00:00Z',
        status: 'Ended',
        viewers: 2350,
        revenue: 1175,
        vodUrl: 'https://mock.stream.provider/vod/evt_2_replay',
    },
    {
        id: 'evt_3',
        title: 'Synthwave Rider: Behind the Scenes',
        date: '2024-07-10T18:00:00Z',
        status: 'Ended',
        viewers: 890,
        revenue: 445,
        vodUrl: 'https://mock.stream.provider/vod/evt_3_replay',
    },
];

type View = 'dashboard' | 'backstage' | 'watch';

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full inline-flex items-center";
    switch (status) {
        case 'Live':
            return <span className={`${baseClasses} bg-red-500/20 text-red-300`}>
                <span className="w-2 h-2 rounded-full bg-red-400 mr-1.5 animate-pulse"></span>Live
            </span>;
        case 'Upcoming':
            return <span className={`${baseClasses} bg-blue-500/20 text-blue-300`}>Upcoming</span>;
        case 'Ended':
            return <span className={`${baseClasses} bg-gray-500/20 text-gray-300`}>Ended</span>;
        default:
            return <span className={`${baseClasses} bg-gray-500/20 text-gray-300`}>{status}</span>;
    }
};

const VirtualShows: React.FC = () => {
    const [view, setView] = useState<View>('dashboard');
    const [selectedEvent, setSelectedEvent] = useState<any>(null);
    const [isModalOpen, setModalOpen] = useState(false);

    const handleScheduleShow = (eventDetails: any) => {
        // In a real app, call the `createEvent` cloud function
        console.log("Scheduling show:", eventDetails);
        const newEvent = { ...eventDetails, id: `evt_${Date.now()}`, status: 'Upcoming' };
        // @ts-ignore
        mockShows.unshift(newEvent);
        setModalOpen(false);
        setSelectedEvent(newEvent);
        setView('backstage');
    };

    const handleGoLive = (event: any) => {
        setSelectedEvent(event);
        setView('backstage');
    };

    const handleWatch = (event: any) => {
        setSelectedEvent(event);
        setView('watch');
    };

    const handleBackToDashboard = () => {
        setView('dashboard');
        setSelectedEvent(null);
    };

    if (view === 'backstage' && selectedEvent) {
        return <ArtistBackstage event={selectedEvent} onBack={handleBackToDashboard} />;
    }

    if (view === 'watch' && selectedEvent) {
        return <WatchPage event={selectedEvent} onBack={handleBackToDashboard} />;
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-3xl font-bold text-white">Live Virtual Shows</h2>
                    <p className="text-gray-400 mt-1">Host virtual concerts and engage with your fans directly.</p>
                </div>
                <button 
                    onClick={() => setModalOpen(true)}
                    className="flex items-center space-x-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors"
                >
                    <PlusIcon className="w-5 h-5" />
                    <span>Schedule a Show</span>
                </button>
            </div>

            <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
                <div className="p-6">
                    <h3 className="text-xl font-bold text-white">Your Events</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700/50">
                        <thead className="bg-gray-900/20">
                            <tr>
                                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-300">Show</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Date & Time</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Status</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Analytics</th>
                                <th scope="col" className="relative py-3.5 pl-3 pr-6"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {mockShows.map((show) => (
                                <tr key={show.id} className="hover:bg-gray-700/30 transition-colors">
                                    <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-white">{show.title}</td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">
                                        {new Date(show.date).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm"><StatusBadge status={show.status} /></td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">
                                        {show.status === 'Ended' ? `${show.viewers} viewers / $${show.revenue}` : `${show.ticketsSold} tickets sold`}
                                    </td>
                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium space-x-4">
                                        {show.status === 'Upcoming' && (
                                            <button onClick={() => handleGoLive(show)} className="text-indigo-400 hover:text-indigo-300 inline-flex items-center">
                                                Backstage <PlayIcon className="w-4 h-4 ml-1.5" />
                                            </button>
                                        )}
                                        {show.status === 'Ended' && (
                                            <button onClick={() => handleWatch(show)} className="text-indigo-400 hover:text-indigo-300 inline-flex items-center">
                                                View Replay <ClapperboardIcon className="w-4 h-4 ml-1.5" />
                                            </button>
                                        )}
                                         {show.status !== 'Ended' && (
                                            <button onClick={() => handleWatch(show)} className="text-green-400 hover:text-green-300 inline-flex items-center">
                                                Watch Now <VideoIcon className="w-4 h-4 ml-1.5" />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isModalOpen && <GoLiveModal onClose={() => setModalOpen(false)} onSchedule={handleScheduleShow} />}
        </div>
    );
};

export default VirtualShows;