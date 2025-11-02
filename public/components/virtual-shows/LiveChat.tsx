import React, { useState, useEffect, useRef } from 'react';

interface LiveChatProps {
    eventId: string;
}

const mockMessages = [
    { id: 1, user: 'Fan123', text: 'This is amazing! 🔥' },
    { id: 2, user: 'MusicLover', text: 'What a great performance!' },
    { id: 3, user: 'RiderFan', text: 'Can you play City Lights next??' },
];

const LiveChat: React.FC<LiveChatProps> = ({ eventId }) => {
    const [messages, setMessages] = useState(mockMessages);
    const [newMessage, setNewMessage] = useState('');
    const chatEndRef = useRef<null | HTMLDivElement>(null);

    // In a real app, this would use Firestore's onSnapshot listener for real-time updates.
    useEffect(() => {
        const interval = setInterval(() => {
            const users = ['SynthFan', 'Groover', 'Listener_X'];
            const texts = ['Loving this vibe!', 'Incredible!', 'Sounds so good!'];
            const randomUser = users[Math.floor(Math.random() * users.length)];
            const randomText = texts[Math.floor(Math.random() * texts.length)];
            
            setMessages(prev => [...prev, {id: Date.now(), user: randomUser, text: randomText}]);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;
        
        // In a real app, this would write to the Firestore chat collection.
        const msg = { id: Date.now(), user: 'Me', text: newMessage };
        setMessages([...messages, msg]);
        setNewMessage('');
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex-grow space-y-3 overflow-y-auto pr-2">
                {messages.map(msg => (
                    <div key={msg.id}>
                        <span className="font-bold text-indigo-300 text-sm">{msg.user}: </span>
                        <span className="text-gray-300 text-sm">{msg.text}</span>
                    </div>
                ))}
                 <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="mt-4">
                <input
                    type="text"
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    placeholder="Say something..."
                    className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 text-sm"
                />
            </form>
        </div>
    );
};

export default LiveChat;