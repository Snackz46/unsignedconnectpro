
import React, { useState, useEffect } from 'react';
import { Spinner } from '../Spinner';
import { CheckCircleIcon } from '../icons/CheckCircleIcon';

type Status = 'idle' | 'connecting' | 'success';

interface ConnectPlatformModalProps {
    platform: {
        id: string;
        name: string;
        icon: React.FC<React.SVGProps<SVGSVGElement>>;
    };
    onClose: () => void;
    onSuccess: (platformId: string) => void;
}

const ConnectPlatformModal: React.FC<ConnectPlatformModalProps> = ({ platform, onClose, onSuccess }) => {
    const [status, setStatus] = useState<Status>('idle');
    const PlatformIcon = platform.icon;

    useEffect(() => {
        if (status === 'connecting') {
            const timer = setTimeout(() => {
                setStatus('success');
                onSuccess(platform.id);
            }, 2500); // Simulate API call and redirect
            return () => clearTimeout(timer);
        }
    }, [status, onSuccess, platform.id]);

    const handleConnect = () => {
        setStatus('connecting');
    };

    const renderContent = () => {
        switch (status) {
            case 'connecting':
                return (
                    <>
                        <Spinner />
                        <h3 className="text-xl font-bold text-white mt-4">Connecting to {platform.name}...</h3>
                        <p className="text-gray-400 mt-2">Please follow the instructions in the new window to authorize your account.</p>
                    </>
                );
            case 'success':
                return (
                    <>
                        <CheckCircleIcon className="w-16 h-16 text-green-400"/>
                        <h3 className="text-xl font-bold text-white mt-4">Successfully Connected!</h3>
                        <p className="text-gray-400 mt-2">Your {platform.name} account is now linked.</p>
                        <button onClick={onClose} className="w-full mt-6 py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors">
                            Done
                        </button>
                    </>
                );
            case 'idle':
            default:
                return (
                    <>
                        <h3 className="text-xl font-bold text-white">Connect to {platform.name}</h3>
                        <p className="text-gray-400 mt-2">You'll be redirected to {platform.name} to authorize your account for video distribution.</p>
                        <div className="mt-8 flex flex-col items-center gap-4">
                            <button onClick={handleConnect} className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-white transition-colors flex items-center justify-center space-x-3">
                                <PlatformIcon className="w-6 h-6" />
                                <span>Continue to {platform.name}</span>
                            </button>
                            <button onClick={onClose} className="text-gray-400 hover:text-white text-sm font-medium">
                                Cancel
                            </button>
                        </div>
                    </>
                );
        }
    }

    return (
        <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700/50 w-full max-w-md relative text-center flex flex-col items-center" 
                onClick={e => e.stopPropagation()}
            >
                <div className="bg-gray-900/50 p-4 rounded-full mb-4">
                   <PlatformIcon className="w-10 h-10 text-white" />
                </div>
                {renderContent()}
            </div>
        </div>
    );
};

export default ConnectPlatformModal;