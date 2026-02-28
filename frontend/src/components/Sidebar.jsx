import { ShieldAlert, LogIn, Mail, KeyRound, Smartphone, Tag } from 'lucide-react';

const levels = [
    { id: 1, title: 'Login Page', subtitle: '(IP Spoofing)', icon: LogIn },
    { id: 2, title: 'Forgot Password', subtitle: '(Normalization)', icon: Mail },
    { id: 3, title: 'OTP Verification', subtitle: '(Session Tied)', icon: KeyRound },
    { id: 4, title: 'Mobile API Login', subtitle: '(JSON Batching)', icon: Smartphone },
    { id: 5, title: 'Checkout Promo', subtitle: '(Path Mismatch)', icon: Tag },
];

export default function Sidebar({ activeLevel, setActiveLevel }) {
    return (
        <div className="w-80 bg-bgEnd border-r border-gray-800 flex flex-col pt-8 z-20">
            <div className="px-6 pb-6 border-b border-gray-800 mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-white tracking-widest flex items-center gap-2">
                        <ShieldAlert className="text-danger w-6 h-6" />
                        VULN<span className="text-danger">WEB</span>
                    </h1>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-semibold">Rate Limit Lab</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30 text-accent font-bold">
                    {activeLevel}
                </div>
            </div>

            <nav className="flex-1 flex flex-col gap-1 px-4">
                {levels.map((level) => {
                    const Icon = level.icon;
                    const isActive = activeLevel === level.id;
                    return (
                        <div
                            key={level.id}
                            onClick={() => setActiveLevel(level.id)}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon className="w-5 h-5 opacity-70" />
                            <div className="flex flex-col">
                                <span className="font-semibold text-[15px]">Level {level.id}: {level.title}</span>
                                <span className="text-xs opacity-60 mt-0.5">{level.subtitle}</span>
                            </div>
                        </div>
                    )
                })}
            </nav>

            <div className="p-6 text-xs text-gray-600 border-t border-gray-800 text-center">
                Powered by Node.js & React <br /> For Educational Purposes Only
            </div>
        </div>
    );
}
