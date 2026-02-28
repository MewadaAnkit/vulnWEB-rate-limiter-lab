import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail } from 'lucide-react';

export default function Level2Forgot() {
    const [email, setEmail] = useState('admin@vulnweb.com');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/level2/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email })
            });

            const data = await res.json();

            if (res.status === 429) {
                toast.error(data.error || 'Too many requests.', { duration: 4000 });
            } else if (res.ok) {
                toast.success(data.message, { duration: 5000 });
            } else {
                toast.error(data.error || 'An error occurred');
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
                    <Mail className="w-8 h-8 text-accent" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Forgot Password</h1>
                <p className="text-gray-400 text-sm">Enter your email to receive a secure reset link.</p>
            </div>

            <div className="bg-cardBg border border-gray-800 rounded-xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 rounded-bl-full pointer-events-none"></div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                        <input
                            type="email"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary mt-2">
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                </form>
            </div>

            <div className="mt-8 bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg p-4 text-sm text-blue-200 leading-relaxed shadow-sm">
                <strong>Goal:</strong> Trigger the email logic infinitely without IP ban. <br />
                <span className="opacity-80 mt-1 block">Hint: The rate limiter checks the exact raw JSON string. What happens in Burp if you change the casing to `Admin@vulnweb.com` or add trailing spaces?</span>
            </div>
        </div>
    );
}
