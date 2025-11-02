import React, { useState } from 'react';

interface TippingProps {
    eventId: string;
}

const tipAmounts = [1, 5, 10, 20];

const Tipping: React.FC<TippingProps> = ({ eventId }) => {
    const [customAmount, setCustomAmount] = useState('');
    
    const handleTip = (amount: number) => {
        if (amount <= 0) {
            alert("Please enter a valid amount.");
            return;
        }
        // In a real app, this calls the `createTippingIntent` cloud function,
        // which returns a Stripe client secret to complete the payment on the frontend.
        console.log(`Tipping $${amount} for event ${eventId}`);
        alert(`Thank you for your $${amount} tip!`);
        setCustomAmount('');
    };

    return (
        <div className="space-y-3">
            <p className="text-sm font-medium text-center text-gray-300">Support the artist!</p>
            <div className="grid grid-cols-4 gap-2">
                {tipAmounts.map(amount => (
                    <button key={amount} onClick={() => handleTip(amount)} className="bg-gray-700 hover:bg-indigo-600 text-white font-bold py-2 px-2 rounded-lg transition-colors">
                        ${amount}
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-2">
                <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Custom"
                    className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 text-sm"
                />
                <button onClick={() => handleTip(Number(customAmount))} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-lg transition-colors text-sm">
                    Tip
                </button>
            </div>
        </div>
    );
};

export default Tipping;