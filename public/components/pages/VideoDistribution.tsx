

import React, { useState, useEffect } from 'react';
import { UploadIcon } from '../icons/UploadIcon';
import { YouTubeIcon } from '../icons/YouTubeIcon';
import { TwitchIcon } from '../icons/TwitchIcon';
import { DLiveIcon } from '../icons/DLiveIcon';
import { SpotifyIcon } from '../icons/SpotifyIcon';
import { CheckCircleIcon } from '../icons/CheckCircleIcon';
import { ClockIcon } from '../icons/ClockIcon';
import { XCircleIcon } from '../icons/XCircleIcon';
import { VideoUploadIcon } from '../icons/VideoUploadIcon';
import ConnectPlatformModal from '../video-distribution/ConnectPlatformModal';
import { LinkIcon } from '../icons/LinkIcon';

const initialPlatforms = [
  { id: 'youtube', name: 'YouTube', icon: YouTubeIcon, connected: true },
  { id: 'twitch', name: 'Twitch', icon: TwitchIcon, connected: true },
  { id: 'dlive', name: 'DLive', icon: DLiveIcon, connected: false },
  { id: 'spotify', name: 'Spotify for Artists', icon: SpotifyIcon, connected: false },
];

type Platform = typeof initialPlatforms[0];

const initialDistributions = [
    { id: 1, title: 'My Awesome Music Video', thumbnail: 'https://picsum.photos/seed/vid1/120/68', platforms: ['youtube', 'twitch'], status: 'Live', date: '2024-07-28' },
    { id: 2, title: 'Summer Vibes Official Video', thumbnail: 'https://picsum.photos/seed/vid2/120/68', platforms: ['youtube'], status: 'Processing', date: '2024-07-30' },
    { id: 3, title: 'Acoustic Session Live', thumbnail: 'https://picsum.photos/seed/vid3/120/68', platforms: ['youtube'], status: 'Failed', date: '2024-07-25' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    switch (status) {
        case 'Live':
            return <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-green-300 bg-green-500/20 rounded-full"><CheckCircleIcon className="w-4 h-4 mr-1.5"/>Live</span>;
        case 'Processing':
            return <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-yellow-300 bg-yellow-500/20 rounded-full animate-pulse"><ClockIcon className="w-4 h-4 mr-1.5"/>Processing</span>;
        case 'Failed':
            return <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-red-300 bg-red-500/20 rounded-full"><XCircleIcon className="w-4 h-4 mr-1.5"/>Failed</span>;
        default:
            return null;
    }
};


const VideoDistribution: React.FC = () => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
    const [videoPreview, setVideoPreview] = useState<string | null>(null);
    const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState('');
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
    const [distributions, setDistributions] = useState(initialDistributions);
    const [isDistributing, setIsDistributing] = useState(false);
    
    const [platforms, setPlatforms] = useState(initialPlatforms);
    const [platformToConnect, setPlatformToConnect] = useState<Platform | null>(null);

    useEffect(() => {
        if (videoFile) {
            const objectUrl = URL.createObjectURL(videoFile);
            setVideoPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setVideoPreview(null);
        }
    }, [videoFile]);

    useEffect(() => {
        if (thumbnailFile) {
            const objectUrl = URL.createObjectURL(thumbnailFile);
            setThumbnailPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setThumbnailPreview(null);
        }
    }, [thumbnailFile]);

    const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setVideoFile(e.target.files[0]);
        }
    };
    
    const handleThumbnailFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setThumbnailFile(e.target.files[0]);
        }
    };

    const togglePlatform = (platformId: string) => {
        const platform = platforms.find(p => p.id === platformId);
        if (platform && !platform.connected) return;
        
        setSelectedPlatforms(prev => 
            prev.includes(platformId) 
                ? prev.filter(id => id !== platformId)
                : [...prev, platformId]
        );
    };

    const handleConnectionSuccess = (platformId: string) => {
        setPlatforms(prevPlatforms => 
            prevPlatforms.map(p => 
                p.id === platformId ? { ...p, connected: true } : p
            )
        );
        setPlatformToConnect(null);
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!videoFile || !title || selectedPlatforms.length === 0) {
            alert('Please upload a video, provide a title, and select at least one connected platform.');
            return;
        }
        
        setIsDistributing(true);
        const newDistribution = {
            id: Date.now(),
            title: title,
            thumbnail: thumbnailPreview || `https://picsum.photos/seed/${Date.now()}/120/68`,
            platforms: selectedPlatforms,
            status: 'Processing',
            date: new Date().toISOString().split('T')[0],
        };

        // Simulate API call
        setTimeout(() => {
            setDistributions(prev => [newDistribution, ...prev]);
            
            // Simulate processing finishing
            setTimeout(() => {
                setDistributions(prev => prev.map(d => d.id === newDistribution.id ? {...d, status: 'Live'} : d));
                setIsDistributing(false);
                
                // Reset form
                setVideoFile(null);
                setThumbnailFile(null);
                setTitle('');
                setDescription('');
                setTags('');
                setSelectedPlatforms([]);
            }, 3000);
        }, 1500);
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white">Video Distribution</h2>
                <p className="text-gray-400 mt-1">Upload once, distribute everywhere. Reach your fans on the biggest video platforms.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="bg-gray-800/50 rounded-2xl p-8 shadow-2xl border border-gray-700/50">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left column: Video Upload & Metadata */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-white mb-2">1. Upload Your Video</h3>
                                <label htmlFor="video-upload" className="relative block w-full h-48 border-2 border-gray-600 border-dashed rounded-md flex items-center justify-center text-center cursor-pointer hover:border-indigo-500 transition-colors">
                                    {videoPreview ? (
                                        <video src={videoPreview} className="w-full h-full object-cover rounded-md" />
                                    ) : (
                                        <div className="space-y-1">
                                            <UploadIcon className="mx-auto h-10 w-10 text-gray-500" />
                                            <p className="text-sm text-gray-400">
                                                <span className="font-medium text-indigo-400">Click to upload</span> or drag and drop
                                            </p>
                                            <p className="text-xs text-gray-500">MP4, MOV, or WEBM. Max 1GB.</p>
                                        </div>
                                    )}
                                    <input id="video-upload" type="file" className="sr-only" onChange={handleVideoFileChange} accept="video/*" />
                                </label>
                                {videoFile && <p className="text-sm text-green-400 mt-2">{videoFile.name}</p>}
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-300">Title</label>
                                    <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500" required/>
                                </div>
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-300">Description</label>
                                    <textarea id="description" rows={4} value={description} onChange={e => setDescription(e.target.value)} className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500" />
                                </div>
                                <div>
                                    <label htmlFor="tags" className="block text-sm font-medium text-gray-300">Tags (comma-separated)</label>
                                    <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500" />
                                </div>
                            </div>
                        </div>

                        {/* Right column: Thumbnail & Platforms */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium text-white mb-2">2. Add a Thumbnail</h3>
                                <label htmlFor="thumbnail-upload" className="relative block w-full aspect-video border-2 border-gray-600 border-dashed rounded-md flex items-center justify-center text-center cursor-pointer hover:border-indigo-500 transition-colors">
                                    {thumbnailPreview ? (
                                        <img src={thumbnailPreview} alt="Thumbnail preview" className="w-full h-full object-cover rounded-md" />
                                    ) : (
                                        <div className="space-y-1">
                                            <UploadIcon className="mx-auto h-8 w-8 text-gray-500" />
                                            <p className="text-sm text-gray-400"><span className="font-medium text-indigo-400">Upload thumbnail</span></p>
                                            <p className="text-xs text-gray-500">JPG, PNG. Recommended 16:9.</p>
                                        </div>
                                    )}
                                    <input id="thumbnail-upload" type="file" className="sr-only" onChange={handleThumbnailFileChange} accept="image/*" />
                                </label>
                                {thumbnailFile && <p className="text-sm text-green-400 mt-2">{thumbnailFile.name}</p>}
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-medium text-white mb-2">3. Select Platforms</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {platforms.map(platform => (
                                        <div key={platform.id}
                                             onClick={platform.connected ? () => togglePlatform(platform.id) : undefined}
                                             className={`p-4 rounded-lg border-2 transition-all flex flex-col justify-between ${
                                                selectedPlatforms.includes(platform.id) ? 'border-indigo-500 bg-indigo-500/10' : 'border-gray-600 bg-gray-900/50'
                                             } ${platform.connected ? 'cursor-pointer hover:border-indigo-600' : 'opacity-60'}`}>
                                            <div>
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center space-x-3">
                                                        <platform.icon className="w-6 h-6" />
                                                        <span className="font-medium text-white">{platform.name}</span>
                                                    </div>
                                                    {platform.connected ? (
                                                        <span className="w-2.5 h-2.5 bg-green-400 rounded-full flex-shrink-0" title="Connected">
                                                            <span className="sr-only">Connected</span>
                                                        </span>
                                                    ) : (
                                                        <span className="w-2.5 h-2.5 bg-gray-500 rounded-full flex-shrink-0" title="Not Connected">
                                                             <span className="sr-only">Not Connected</span>
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="mt-2">
                                                {platform.connected ? (
                                                    <p className="text-xs text-green-400 flex items-center">
                                                        <CheckCircleIcon className="w-4 h-4 mr-1.5"/>
                                                        Account Connected
                                                    </p>
                                                ) : (
                                                    <button type="button" onClick={() => setPlatformToConnect(platform)} className="w-full text-xs text-center font-semibold text-indigo-300 bg-indigo-500/20 hover:bg-indigo-500/40 py-1.5 rounded-md flex items-center justify-center space-x-1.5 transition-colors">
                                                        <LinkIcon className="w-3 h-3"/>
                                                        <span>Connect Account</span>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-gray-700/50">
                        <button type="submit" disabled={isDistributing || !videoFile || !title || selectedPlatforms.length === 0}
                                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300">
                            <VideoUploadIcon className="w-5 h-5 mr-2" />
                            {isDistributing ? 'Distributing...' : 'Distribute Video'}
                        </button>
                    </div>
                </div>
            </form>

            {/* Distributions Table */}
            <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden mt-8">
                 <div className="p-6">
                     <h3 className="text-xl font-bold text-white">Distribution History</h3>
                 </div>
                 <div className="overflow-x-auto">
                     <table className="min-w-full divide-y divide-gray-700/50">
                        <thead className="bg-gray-900/20">
                            <tr>
                                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-gray-300">Video</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Platforms</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Status</th>
                                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                             {distributions.map((dist) => (
                                <tr key={dist.id} className="hover:bg-gray-700/30 transition-colors">
                                    <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm">
                                        <div className="flex items-center">
                                            <div className="h-10 w-16 flex-shrink-0 bg-gray-700 rounded-md">
                                                <img className="h-10 w-16 rounded-md object-cover" src={dist.thumbnail} alt={dist.title} />
                                            </div>
                                            <div className="ml-4 font-medium text-white">{dist.title}</div>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">
                                        <div className="flex items-center space-x-2">
                                            {dist.platforms.map(pId => {
                                                const platform = initialPlatforms.find(p => p.id === pId);
                                                if (!platform) return null;
                                                const Icon = platform.icon;
                                                {/* FIX: The 'title' prop is not a valid SVG prop according to the TS definition in this project. Wrapping the icon in a span and applying the title there provides the desired tooltip functionality without causing a type error. */}
                                                return (
                                                    <span key={pId} title={platform.name}>
                                                        <Icon className="w-5 h-5" />
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300"><StatusBadge status={dist.status} /></td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">{dist.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {platformToConnect && (
                <ConnectPlatformModal
                    platform={platformToConnect}
                    onClose={() => setPlatformToConnect(null)}
                    onSuccess={handleConnectionSuccess}
                />
            )}
        </div>
    );
};

export default VideoDistribution;
