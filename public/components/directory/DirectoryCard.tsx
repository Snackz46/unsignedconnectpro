import React from 'react';
import { maskContactInfo } from '../../utils/masking';

const TypeBadge: React.FC<{ type: string }> = ({ type }) => {
    const colorMap: { [key: string]: string } = {
        'Blog & Magazine': 'bg-sky-500/20 text-sky-300',
        'Playlist Curator': 'bg-green-500/20 text-green-300',
        'Radio Station & DJ': 'bg-yellow-500/20 text-yellow-300',
        'Label & A&R': 'bg-purple-500/20 text-purple-300',
        'Venue & Promoter': 'bg-rose-500/20 text-rose-300',
    };
    return <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${colorMap[type] || 'bg-gray-500/20 text-gray-300'}`}>{type}</span>;
};


interface DirectoryCardProps {
    entry: any;
    role: string;
    onViewDetails: (entry: any) => void;
    onSaveFavorite: (entryId: number) => void;
}

const DirectoryCard: React.FC<DirectoryCardProps> = ({ entry, role, onViewDetails, onSaveFavorite }) => {
    const { email, phone } = maskContactInfo(entry, role);

    return (
        <div className="bg-gray-800/50 p-5 rounded-2xl border border-gray-700/50 flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/50 hover:bg-gray-800">
            <div>
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white pr-2">{entry.name}</h3>
                    <TypeBadge type={entry.contactType} />
                </div>
                <p className="text-sm text-gray-400 mb-3">{entry.city}, {entry.state}</p>
                
                <div className="text-sm space-y-2 mb-4 text-gray-300">
                    <p><strong>Email:</strong> {email || 'N/A'}</p>
                    <p><strong>Phone:</strong> {phone || 'N/A'}</p>
                </div>
                
                 <div className="flex flex-wrap gap-1.5 mb-4">
                    {entry.genres.map((genre:string) => (
                        <span key={genre} className="text-xs font-medium bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">{genre}</span>
                    ))}
                </div>
            </div>
            <div className="mt-auto flex items-center gap-3">
                <button 
                    onClick={() => onViewDetails(entry)}
                    className="flex-1 w-full py-2 px-4 bg-indigo-600/80 hover:bg-indigo-600 rounded-lg font-medium text-white transition-colors text-sm"
                >
                    {role === 'FREE' ? 'Unlock & View' : 'View Details'}
                </button>
                 <button 
                    onClick={() => onSaveFavorite(entry.id)}
                    className="flex-shrink-0 py-2 px-4 bg-gray-700/60 hover:bg-gray-700 rounded-lg font-medium text-gray-300 transition-colors text-sm"
                 >
                    Save
                </button>
            </div>
        </div>
    );
};

export default DirectoryCard;