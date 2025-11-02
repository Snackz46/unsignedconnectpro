import React, { useState, useEffect } from 'react';
import LiveChat from './LiveChat';
import Tipping from './Tipping';
import { videoProvider } from '../../services/videoProvider';

interface WatchPageProps {
    event: any;
    onBack: () => void;
}

const WatchPage: React.FC<WatchPageProps> = ({ event, onBack }) => {
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getPlaybackUrl = async () => {
            setIsLoading(true);
            try {
                // This would call a cloud function which verifies user access (ticket/subscription)
                // before requesting a signed playback URL from the video provider.
                let data;
                if (event.status === 'Ended') {
                    data = await videoProvider.getVOD(event.id);
                } else {
                    data = await videoProvider.getStream(event.id);
                }
                
                if (data?.signedPlaybackUrl) {
                    setVideoUrl(data.signedPlaybackUrl);
                } else {
                    // Handle error: no access or stream not found
                    console.error("Could not retrieve video URL.");
                }
            } catch (error) {
                console.error("Error fetching playback URL:", error);
            } finally {
                setIsLoading(false);
            }
        };
        getPlaybackUrl();
    }, [event.id, event.status]);


    return (
        <div>
             <button onClick={onBack} className="text-indigo-400 hover:text-indigo-300 mb-4">&larr; Back to Dashboard</button>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="aspect-video bg-black rounded-2xl border border-gray-700/50 overflow-hidden flex items-center justify-center">
                       {isLoading ? (
                           <p className="text-gray-400">Loading Stream...</p>
                       ) : videoUrl ? (
                           <video src={videoUrl} controls autoPlay className="w-full h-full" />
                       ) : (
                           <p className="text-red-400">Could not load video. You may not have access.</p>
                       )}
                    </div>
                    <div className="mt-4">
                        <h2 className="text-3xl font-bold text-white">{event.title}</h2>
                        <p className="text-gray-400">Status: <span className={event.status === 'Live' ? 'text-red-400' : 'text-gray-400'}>{event.status}</span></p>
                    </div>
                </div>

                <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 flex flex-col max-h-[calc(9/16*66vw+3rem)] lg:max-h-[calc(9/16*50vw)]">
                    <h3 className="text-lg font-bold text-white p-4 border-b border-gray-700/50">Live Chat & Support</h3>
                    <div className="flex-grow overflow-y-auto p-4">
                       <LiveChat eventId={event.id}/>
                    </div>
                    <div className="p-4 border-t border-gray-700/50">
                        <Tipping eventId={event.id} />
                    </div>
                </div>
             </div>
        </div>
    );
};

export default WatchPage;