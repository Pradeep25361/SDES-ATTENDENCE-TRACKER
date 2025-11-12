import { useState } from 'react';

interface LoginScreenProps {
  onLogin: (hallTicket: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [hallTicket, setHallTicket] = useState('');

  const handleLoginClick = () => {
    if (hallTicket.trim()) {
      onLogin(hallTicket.trim());
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute -top-1/4 -left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="relative z-10 w-full max-w-md text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-5xl">🎓</span>
          <h1 className="text-4xl font-bold text-white">SDES</h1>
          <span className="text-5xl">📊</span>
        </div>
        <h2 className="text-2xl font-semibold text-gray-200 mb-2">Attendance Tracker</h2>
        <p className="text-gray-400 mb-8">Sreedattha Institute of Engineering and Science</p>

        <div className="bg-black/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-8 shadow-2xl shadow-black/50">
          <div className="mb-6 text-left">
            <label htmlFor="hallticket" className="block text-gray-300 mb-2 font-medium">Hall Ticket Number</label>
            <input
              id="hallticket"
              type="text"
              placeholder="e.g., 23E41A66B5"
              value={hallTicket}
              onChange={(e) => setHallTicket(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLoginClick()}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white transition-all"
            />
          </div>

          <button
            onClick={handleLoginClick}
            className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          >
            Login
          </button>

          <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-lg text-left">
            <p className="text-sm text-gray-300 mb-2 font-medium">Demo Accounts:</p>
            <div className="space-y-1 text-xs text-gray-400">
              <p>• 23E41A66B5 (87.5%)</p>
              <p>• 23E41A6664 (92.3%)</p>
              <p>• 23P81A6215 (78.2%)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
