import React from 'react';

interface EntryDetailModalProps {
    entry: any;
    onClose: () => void;
    onSaveFavorite: (entryId: number) => void;
}

const EntryDetailModal: React.FC<EntryDetailModalProps> = ({ entry, onClose, onSaveFavorite }) => {
    const isVenueOrPromoter = ['Venue & Promoter', 'Festival'].includes(entry.contactType);

    return (
        <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700/50 w-full max-w-lg relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">&times;</button>
                <h2 className="text-2xl font-bold text-white mb-1">{entry.name}</h2>
                <p className="text-gray-400 mb-4">{entry.city}, {entry.state}</p>

                <div className="space-y-3 text-gray-300 mb-6">
                    <p><strong>Type:</strong> {entry.contactType}</p>
                    <p><strong>Genres:</strong> {entry.genres.join(', ')}</p>
                    <p><strong>Email:</strong> <a href={`mailto:${entry.email}`} className="text-indigo-400 hover:underline">{entry.email || 'N/A'}</a></p>
                    <p><strong>Phone:</strong> {entry.phone || 'N/A'}</p>
                    <p><strong>Website:</strong> <a href={entry.website} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">{entry.website || 'N/A'}</a></p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                    <button onClick={() => onSaveFavorite(entry.id)} className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">Save to Favorites</button>
                    <a href={entry.website} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 px-4 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium text-white transition-colors">Open Site</a>
                </div>
                
                {isVenueOrPromoter && (
                    <div className="mt-4 pt-4 border-t border-gray-700/50 text-center">
                        <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300">
                           → See live gigs from this promoter
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EntryDetailModal;