import { useState } from 'react';
import toast from 'react-hot-toast';
import { Tag } from 'lucide-react';

export default function Level5Promo() {
    const [code, setCode] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/level5/apply-promo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: code })
            });

            if (res.status === 429) {
                toast.error('Blocked by strict WAF routing rule.', { duration: 4000 });
            } else if (res.ok) {
                const data = await res.json();
                toast.success(data.message, { duration: 5000 });
            } else {
                const data = await res.json();
                toast.error(data.message || 'Invalid Promo');
            }
        } catch (err) {
            toast.error('Network error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md w-full animate-slide-down">
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-cardBg border border-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Tag className="w-8 h-8 text-accent" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Checkout Promo</h1>
                <p className="text-gray-400 text-sm">Apply an exclusive promo code to your cart.</p>
            </div>

            <div className="bg-cardBg border border-gray-800 rounded-xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 rounded-bl-full pointer-events-none"></div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Promo Code</label>
                        <input
                            type="text"
                            className="input-field text-center font-bold tracking-widest uppercase"
                            placeholder="ENTER CODE"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary mt-2">
                        {loading ? 'Applying...' : 'Apply Code'}
                    </button>
                </form>
            </div>

            <div className="mt-8 bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg p-4 text-sm text-blue-200 leading-relaxed shadow-sm">
                <strong>Goal:</strong> Brute-force the secret WINNER promo code. <br />
                <span className="opacity-80 mt-1 block">Hint: The WAF strictly blocks `/api/level5/apply-promo`. What happens if you request `/api/level5/apply-promo/` with a trailing slash in Burp Suite? Express treats it the same, but the WAF doesn't!</span>
            </div>
        </div>
    );
}
