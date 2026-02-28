import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Level1Login from './components/Level1Login';
import Level2Forgot from './components/Level2Forgot';
import Level3OTP from './components/Level3OTP';
import Level4Batch from './components/Level4Batch';
import Level5Promo from './components/Level5Promo';

function App() {
  const [activeLevel, setActiveLevel] = useState(1);

  const renderLevel = () => {
    switch (activeLevel) {
      case 1: return <Level1Login />;
      case 2: return <Level2Forgot />;
      case 3: return <Level3OTP />;
      case 4: return <Level4Batch />;
      case 5: return <Level5Promo />;
      default: return <Level1Login />;
    }
  };

  return (
    <div className="flex h-screen bg-bgStart overflow-hidden selection:bg-accent/30">
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1e242c',
          color: '#fff',
          border: '1px solid #30363d'
        },
        success: { iconTheme: { primary: '#3fb950', secondary: '#fff' } },
        error: { iconTheme: { primary: '#f85149', secondary: '#fff' } }
      }} />
      <Sidebar activeLevel={activeLevel} setActiveLevel={setActiveLevel} />

      <main className="flex-1 overflow-y-auto w-full relative">
        {/* Background glow effect */}
        <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="min-h-full flex flex-col items-center justify-center p-8 lg:p-12 relative z-10 animate-slide-down">
          {renderLevel()}
        </div>
      </main>
    </div>
  )
}

export default App
