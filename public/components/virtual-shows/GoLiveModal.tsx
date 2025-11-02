import React, { useState } from 'react';
import { PlusIcon } from '../icons/PlusIcon';

interface GoLiveModalProps {
    onClose: () => void;
    onSchedule: (eventDetails: { title: string, date: string, ticketPrice: number }) => void;
}

const GoLiveModal: React.FC<GoLiveModalProps> = ({ onClose, onSchedule }) => {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [ticketPrice, setTicketPrice] = useState(5);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !date || !time) {
            alert("Please fill out all fields.");
            return;
        }
        const combinedDateTime = new Date(`${date}T${time}:00`).toISOString();
        onSchedule({ title, date: combinedDateTime, ticketPrice });
    };

    return (
        <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700/50 w-full max-w-lg relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white text-3xl font-bold">&times;</button>
                <h2 className="text-2xl font-bold text-white mb-6">Schedule a New Virtual Show</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-300">Show Title</label>
                        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)}
                               className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-300">Date</label>
                            <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)}
                                   className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"/>
                        </div>
                        <div>
                            <label htmlFor="time" className="block text-sm font-medium text-gray-300">Time</label>
                            <input type="time" id="time" value={time} onChange={e => setTime(e.target.value)}
                                   className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"/>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="ticketPrice" className="block text-sm font-medium text-gray-300">Ticket Price ($)</label>
                        <input type="number" id="ticketPrice" value={ticketPrice} onChange={e => setTicketPrice(Number(e.target.value))} min="0"
                               className="mt-1 w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"/>
                        <p className="text-xs text-gray-500 mt-1">Set to 0 for a free show.</p>
                    </div>

                    <div className="pt-4">
                         <button type="submit" className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">
                            <PlusIcon className="w-5 h-5" />
                            <span>Create Show & Go to Backstage</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GoLiveModal;