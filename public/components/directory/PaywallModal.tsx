import React from 'react';
import { LockIcon } from '../icons/LockIcon';

interface PaywallModalProps {
    onClose: () => void;
}

const PaywallModal: React.FC<PaywallModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700/50 w-full max-w-md relative text-center" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">&times;</button>
                
                <div className="bg-indigo-500/10 p-4 rounded-full mb-6 inline-block">
                    <LockIcon className="w-10 h-10 text-indigo-400" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">Unlock Full Access with Pro</h3>
                <p className="text-gray-400 mb-6">
                    Upgrade your plan to view full contact details, save favorites, and export contacts as a CSV file.
                </p>
                
                <ul className="text-left space-y-2 text-gray-300 mb-8 list-disc list-inside">
                    <li>View unlimited, unmasked contact info</li>
                    <li>Save your favorite contacts for quick access</li>
                    <li>Export search results to CSV</li>
                    <li>Access all AI Video Studio tools</li>
                </ul>

                <button className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">
                    Upgrade to Pro
                </button>
            </div>
        </div>
    );
};

export default PaywallModal;