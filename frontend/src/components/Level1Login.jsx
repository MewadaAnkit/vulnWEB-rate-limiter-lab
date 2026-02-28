import { useState } from 'react';
import toast from 'react-hot-toast';
import { Lock } from 'lucide-react';

export default function Level1Login() {
    const [user, setUser] = useState('admin');
    const [pass, setPass] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/level1/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass })
            });

            const data = await res.json();

            if (res.status === 429) {
                toast.error(data.error || 'Too many requests.', { duration: 4000 });
            } else if (res.ok) {
                toast.success(data.message, { duration: 5000 });
            } else {
                toast.error(data.message || 'Invalid credentials');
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
                    <Lock className="w-8 h-8 text-accent" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Admin Panel</h1>
                <p className="text-gray-400 text-sm">Sign in to access the secure dashboard.</p>
            </div>

            <div className="bg-cardBg border border-gray-800 rounded-xl p-8 shadow-2xl relative overflow-hidden">
                {/* Decorative corner accent */}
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
                            placeholder="Enter password..."
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary mt-2">
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>
            </div>

            <div className="mt-8 bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg p-4 text-sm text-blue-200 leading-relaxed shadow-sm">
                <strong>Goal:</strong> Brute-force the admin password. <br />
                <span className="opacity-80 mt-1 block">Hint: The rate limiter trusts `X-Forwarded-For`. Intercept request in Burp, add this header, and increment IP address per attempt.</span>
            </div>
        </div>
    );
}
