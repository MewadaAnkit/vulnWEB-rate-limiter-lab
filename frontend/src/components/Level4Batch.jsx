import { useState } from 'react';
import toast from 'react-hot-toast';
import { Smartphone } from 'lucide-react';

export default function Level4Batch() {
    const [user, setUser] = useState('admin');
    const [pass, setPass] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/level4/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass })
            });

            if (res.status === 429) {
                toast.error('HTTP Request Limit Reached! Wait 1 minute.', { duration: 4000 });
            } else if (res.ok) {
                const data = await res.json();
                const result = data.results[0]; // Only parsing the first result here
                if (result.success) {
                    toast.success(result.message, { duration: 5000 });
                } else {
                    toast.error(result.message || 'Invalid credentials');
                }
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
                    <Smartphone className="w-8 h-8 text-accent" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Mobile API</h1>
                <p className="text-gray-400 text-sm">Simulating a mobile device connecting to our `/api/level4/login` endpoint.</p>
            </div>

            <div className="bg-cardBg border border-gray-800 rounded-xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 rounded-bl-full pointer-events-none"></div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
                        <input
                            type="text"
                            className="input-field"
                            value={user}
                            onChange={(e) => setUser(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                        <input
                            type="password"
                            className="input-field"
                            placeholder="(Try guessing via a single request)"
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary mt-2">
                        {loading ? 'Authenticating...' : 'Attempt API Login'}
                    </button>
                </form>
            </div>

            <div className="mt-8 bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg p-4 text-sm text-blue-200 leading-relaxed shadow-sm">
                <strong>Goal:</strong> Guess the password while limited to 5 HTTP requests per minute. <br />
                <span className="opacity-80 mt-1 block">{"Hint: The API accepts an Array instead of a single Object. What if you intercept the request in Burp and send a payload like `[{user: 'admin', pass: 'guess1'}, {user: 'admin', pass: 'guess2'}, ...]` all in 1 HTTP request?"}</span>
            </div>
        </div>
    );
}
