import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { KeyRound, RefreshCcw } from 'lucide-react';

export default function Level3OTP() {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [loading, setLoading] = useState(false);
    const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

    const handleChange = (index, value) => {
        if (value.length > 1) value = value.slice(0, 1);
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 3) {
            inputRefs[index + 1].current.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length < 4) {
            toast.error('Please enter the full 4-digit code');
            return;
        }
        setLoading(true);

        try {
            const res = await fetch('/api/level3/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ otp: code })
            });

            const data = await res.json();

            if (res.status === 429) {
                toast.error(data.error || 'Account Locked due to too many attempts.', { duration: 4000 });
            } else if (res.ok) {
                toast.success(data.message, { duration: 5000 });
            } else {
                toast.error(data.message || 'Invalid OTP');
            }
        } catch (err) {
            toast.error('Network error');
        } finally {
            setLoading(false);
            setOtp(['', '', '', '']);
            inputRefs[0].current.focus();
        }
    };

    const handleResetSession = async () => {
        try {
            const res = await fetch('/api/level3/reset-session');
            if (res.ok) {
                toast.success('Session Cookie Cleared! Rate limit reset.');
            }
        } catch (e) {
            toast.error('Error clearing session');
        }
    };

    return (
        <div className="w-full max-w-md w-full animate-slide-down">
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-cardBg border border-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <KeyRound className="w-8 h-8 text-accent" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Two-Factor Auth</h1>
                <p className="text-gray-400 text-sm">Enter the 4-digit code sent to your device.</p>
            </div>

            <div className="bg-cardBg border border-gray-800 rounded-xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 rounded-bl-full pointer-events-none"></div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                    <div className="flex justify-center gap-4">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={inputRefs[index]}
                                type="text"
                                className="w-14 h-16 text-center text-2xl font-bold bg-black/30 border border-gray-700/50 rounded-lg text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                            />
                        ))}
                    </div>

                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? 'Verifying...' : 'Verify Code'}
                    </button>
                </form>

                <div className="mt-6 pt-6 border-t border-gray-800 text-center">
                    <button
                        onClick={handleResetSession}
                        className="text-sm flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors mx-auto"
                    >
                        <RefreshCcw className="w-4 h-4" /> Clear Session Manually
                    </button>
                </div>
            </div>

            <div className="mt-8 bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg p-4 text-sm text-blue-200 leading-relaxed shadow-sm">
                <strong>Goal:</strong> Guess the 4-digit OTP. <br />
                <span className="opacity-80 mt-1 block">Hint: The rate limit is tied to your `session_id` cookie. What happens if you delete that cookie in Developer Tools (or click the Clear button) to simulate a brand new login session?</span>
            </div>
        </div>
    );
}
