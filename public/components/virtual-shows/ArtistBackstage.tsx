import React, { useState, useEffect } from 'react';
import LiveChat from './LiveChat';
import { videoProvider } from '../../services/videoProvider';
import { ChartBarIcon } from '../icons/ChartBarIcon';

interface ArtistBackstageProps {
    event: any;
    onBack: () => void;
}

const ArtistBackstage: React.FC<ArtistBackstageProps> = ({ event, onBack }) => {
    const [streamKey, setStreamKey] = useState('loading...');
    const [rtmpUrl, setRtmpUrl] = useState('loading...');

    useEffect(() => {
        const fetchStreamDetails = async () => {
            // In a real app, this would call a cloud function that gets/creates the stream details from Mux.
            const streamData = await videoProvider.createStream(event.id);
            if(streamData.streamKey && streamData.rtmpUrl) {
                setStreamKey(streamData.streamKey);
                setRtmpUrl(streamData.rtmpUrl);
            }
        };
        fetchStreamDetails();
    }, [event.id]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div className="space-y-6">
            <button onClick={onBack} className="text-indigo-400 hover:text-indigo-300 mb-4">&larr; Back to Dashboard</button>
            <h2 className="text-3xl font-bold text-white">Backstage: {event.title}</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 space-y-6">
                    <div>
                        <h3 className="text-xl font-bold text-white">Streaming Setup (OBS, Streamlabs)</h3>
                        <p className="text-gray-400 mt-1">Enter these details into your broadcasting software to go live.</p>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-300">RTMP Server URL</label>
                            <div className="flex items-center mt-1">
                                <input type="text" readOnly value={rtmpUrl} className="flex-grow bg-gray-900/50 border border-gray-600 rounded-l-lg p-2.5"/>
                                <button onClick={() => copyToClipboard(rtmpUrl)} className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-r-lg">Copy</button>
                            </div>
                        </div>
                         <div>
                            <label className="text-sm font-medium text-gray-300">Stream Key</label>
                             <div className="flex items-center mt-1">
                                <input type="password" readOnly value={streamKey} className="flex-grow bg-gray-900/50 border border-gray-600 rounded-l-lg p-2.5"/>
                                <button onClick={() => copyToClipboard(streamKey)} className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-r-lg">Copy</button>
                            </div>
                        </div>
                    </div>
                     <div className="pt-4 border-t border-gray-700/50">
                        <h4 className="font-semibold text-white">Instructions:</h4>
                        <ol className="list-decimal list-inside text-gray-400 text-sm mt-2 space-y-1">
                            <li>Open your streaming software (e.g., OBS).</li>
                            <li>Go to Settings &gt; Stream.</li>
                            <li>Select "Custom" as the service.</li>
                            <li>Paste the Server URL and Stream Key above.</li>
                            <li>Click "Start Streaming" in your software to go live to your fans.</li>
                        </ol>
                    </div>
                </div>

                <div className="space-y-6">
                     <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
                         <h3 className="text-lg font-bold text-white mb-2">Live Analytics</h3>
                         <div className="space-y-3">
                            <div className="flex justify-between items-center"><span className="text-gray-400">Viewers</span><span className="font-bold text-white">1,234</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">Tips Revenue</span><span className="font-bold text-white">$45.67</span></div>
                            <div className="flex justify-between items-center"><span className="text-gray-400">Chat Messages</span><span className="font-bold text-white">289</span></div>
                         </div>
                     </div>
                     <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 h-96 flex flex-col">
                        <h3 className="text-lg font-bold text-white p-4 border-b border-gray-700/50">Live Chat</h3>
                        <div className="flex-grow overflow-hidden">
                           <LiveChat eventId={event.id} />
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default ArtistBackstage;