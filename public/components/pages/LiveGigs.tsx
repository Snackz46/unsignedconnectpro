import React from 'react';
import { PlusIcon } from '../icons/PlusIcon';
import { MapPinIcon } from '../icons/MapPinIcon';
import { CalendarIcon } from '../icons/CalendarIcon';


const mockGigs = [
    {
        title: 'Indie Showcase Night',
        venue: 'The Echo Lounge',
        location: 'Los Angeles, CA',
        date: '2024-08-15',
        compensation: '$250 + 2 drink tickets',
        genres: ['Indie Rock', 'Alternative'],
    },
    {
        title: 'Acoustic Wednesdays',
        venue: 'The Coffee Bean',
        location: 'New York, NY',
        date: '2024-08-21',
        compensation: '20% of bar + tips',
        genres: ['Acoustic', 'Singer-Songwriter'],
    },
    {
        title: 'Open Mic Competition',
        venue: 'The Garage',
        location: 'Chicago, IL',
        date: '2024-08-25',
        compensation: '$500 prize for winner',
        genres: ['All Genres'],
    },
    {
        title: 'Summer Fest Battle of the Bands',
        venue: 'Millennium Park',
        location: 'Austin, TX',
        date: '2024-09-05',
        compensation: 'Exposure + Merch table',
        genres: ['Rock', 'Pop', 'Indie'],
    },
];

const LiveGigs: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
            <h2 className="text-3xl font-bold text-white">Live Gigs</h2>
            <p className="text-gray-400 mt-1">Find and apply for your next performance.</p>
        </div>
        <button className="flex items-center space-x-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">
            <PlusIcon className="w-5 h-5" />
            <span>Post a Gig</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 flex flex-wrap gap-4 items-center">
        <div className="flex-grow">
            <label htmlFor="search" className="sr-only">Search</label>
            <input 
                type="text" 
                id="search"
                placeholder="Search by venue, city, or event..."
                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200 placeholder-gray-500"
            />
        </div>
        <div className="flex-none">
            <label htmlFor="genre" className="sr-only">Genre</label>
             <select id="genre" className="bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200">
                <option>All Genres</option>
                <option>Rock</option>
                <option>Pop</option>
                <option>Hip Hop</option>
                <option>Acoustic</option>
            </select>
        </div>
        <div className="flex-none">
            <label htmlFor="location" className="sr-only">Location</label>
             <select id="location" className="bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-gray-200">
                <option>All Locations</option>
                <option>New York, NY</option>
                <option>Los Angeles, CA</option>
                <option>Chicago, IL</option>
                <option>Austin, TX</option>
            </select>
        </div>
      </div>

      {/* Gigs List */}
      <div className="space-y-4">
        {mockGigs.map((gig) => (
            <div key={gig.title} className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50 transition-all duration-300 hover:border-indigo-500/50 hover:bg-gray-800">
                <div className="flex flex-col sm:flex-row justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-white">{gig.title}</h3>
                        <p className="text-indigo-300 font-medium">{gig.venue}</p>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:text-right">
                         <p className="text-lg font-semibold text-white">{gig.compensation}</p>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400">
                        <span className="inline-flex items-center"><MapPinIcon className="w-4 h-4 mr-1.5"/>{gig.location}</span>
                        <span className="inline-flex items-center"><CalendarIcon className="w-4 h-4 mr-1.5"/>{gig.date}</span>
                    </div>
                    <button className="w-full sm:w-auto mt-4 sm:mt-0 py-2 px-5 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors text-sm">
                        Apply Now
                    </button>
                </div>
                 <div className="mt-4 flex flex-wrap gap-2">
                    {gig.genres.map(genre => (
                        <span key={genre} className="text-xs font-medium bg-gray-700 text-gray-300 px-2.5 py-1 rounded-full">{genre}</span>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default LiveGigs;