
import React, { useState, useEffect } from 'react';
import { SearchIcon } from '../icons/SearchIcon';
import { fetchEntries } from '../../services/directoryService';
import { getAuthenticatedUser } from '../../services/firebase';
import DirectoryCard from '../directory/DirectoryCard';
import EntryDetailModal from '../directory/EntryDetailModal';
import PaywallModal from '../directory/PaywallModal';
import { Spinner } from '../Spinner';

const IndustryGuide: React.FC = () => {
    const [role, setRole] = useState('FREE');
    const [isLoading, setIsLoading] = useState(true);
    
    const [entries, setEntries] = useState<any[]>([]);
    const [selectedEntry, setSelectedEntry] = useState(null);
    const [isPaywallOpen, setPaywallOpen] = useState(false);

    useEffect(() => {
        const initialize = async () => {
            setIsLoading(true);
            try {
                // Get user and role
                const user = await getAuthenticatedUser();
                if (user) {
                    const idTokenResult = await user.getIdTokenResult(true);
                    setRole(idTokenResult?.claims?.role ?? 'FREE');
                } else {
                    setRole('FREE');
                }

                // Fetch entries
                const fetchedEntries = await fetchEntries({});
                setEntries(fetchedEntries);
            } catch (error) {
                console.error("Failed to initialize Industry Guide:", error);
                setEntries([]);
            } finally {
                setIsLoading(false);
            }
        };
        
        initialize();
    }, []);

    const handleViewDetails = (entry: any) => {
        if (role === 'FREE') {
            setPaywallOpen(true);
        } else {
            setSelectedEntry(entry);
        }
    };

    const handleSaveFavorite = (entryId: number) => {
         if (role === 'FREE') {
            setPaywallOpen(true);
        } else {
            console.log(`User with role '${role}' is saving entry ${entryId} to favorites.`);
            alert("Contact saved to your favorites!");
        }
    }

    return (
        <div className="space-y-8">
            <div>
                 <h2 className="text-3xl font-bold text-white flex items-center">
                    Unsigned Industry Guide
                    {role === 'PRO' && <span className="ml-3 text-sm font-semibold bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full">PRO ACCESS</span>}
                </h2>
                <p className="text-gray-400 mt-1">Discover and connect with industry contacts to promote your music.</p>
            </div>

            {/* Filters */}
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 flex flex-wrap gap-4 items-center">
                <div className="flex-grow relative">
                    <label htmlFor="search-contacts" className="sr-only">Search</label>
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                         <SearchIcon className="h-5 w-5 text-gray-500" />
                    </div>
                    <input
                        type="text"
                        id="search-contacts"
                        placeholder="Search by name, genre, city..."
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-lg py-2.5 pl-10 pr-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200 placeholder-gray-500"
                    />
                </div>
                <div className="flex-none">
                    <label htmlFor="contact-type" className="sr-only">Contact Type</label>
                    <select id="contact-type" className="bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200">
                        <option>All Types</option>
                        <option>Blog & Magazine</option>
                        <option>Playlist Curator</option>
                        <option>Radio Station & DJ</option>
                        <option>Label & A&R</option>
                        <option>Venue & Promoter</option>
                    </select>
                </div>
                <div className="flex-none">
                     {role === 'PRO' && (
                        <button className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors text-sm">
                            Export CSV
                        </button>
                     )}
                </div>
            </div>

            {/* Contacts Grid */}
            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <Spinner />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {entries.map((entry) => (
                        <DirectoryCard 
                            key={entry.id} 
                            entry={entry} 
                            role={role}
                            onViewDetails={() => handleViewDetails(entry)}
                            onSaveFavorite={() => handleSaveFavorite(entry.id)}
                        />
                    ))}
                </div>
            )}
            
            {selectedEntry && (
                <EntryDetailModal 
                    entry={selectedEntry} 
                    onClose={() => setSelectedEntry(null)} 
                    onSaveFavorite={handleSaveFavorite}
                />
            )}

            {isPaywallOpen && (
                <PaywallModal 
                    onClose={() => setPaywallOpen(false)}
                />
            )}
        </div>
    );
};

export default IndustryGuide;