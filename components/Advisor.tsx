import React from 'react';

interface AdvisorProps {
  onAutoFix: () => void;
  message?: string;
  loading?: boolean;
}

const Advisor: React.FC<AdvisorProps> = ({ onAutoFix, message, loading }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 rounded-[2rem] p-6 shadow-xl text-white relative overflow-hidden group border-4 border-indigo-100/20">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full -ml-16 -mb-16 blur-2xl"></div>

      <div className="flex items-start gap-5 relative z-10">
        {/* Avatar Area */}
        <div className="flex-col items-center gap-2 hidden sm:flex">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-5xl border-2 border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-transform group-hover:scale-110 group-hover:rotate-3">
            🤖
          </div>
          <div className="bg-emerald-400/90 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full shadow-sm text-emerald-900">
            Online
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-baseline mb-2">
             <h2 className="font-bold text-indigo-100 text-xs uppercase tracking-wider">Chief Economist Bot</h2>
             <span className="sm:hidden text-2xl">🤖</span>
          </div>
          
          {/* Speech Bubble */}
          <div className="bg-white text-slate-800 rounded-2xl rounded-tl-sm p-4 shadow-lg mb-4 relative animate-fadeIn">
            <p className="text-sm font-bold leading-relaxed">
              {message ? (
                 <>“ {message} ”</>
              ) : (
                 <span className="text-slate-400 italic">I'm analyzing the macroeconomic indicators. Click the button below if you want me to take the wheel!</span>
              )}
            </p>
          </div>
          
          {/* Action Button */}
          <button 
            onClick={onAutoFix}
            disabled={loading}
            className="w-full bg-emerald-400 hover:bg-emerald-300 text-emerald-900 font-black text-sm py-3 px-4 rounded-xl shadow-[0_4px_0_rgb(6,95,70,0.4)] hover:shadow-[0_2px_0_rgb(6,95,70,0.4)] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'CALCULATING OPTIMAL PATH...' : (
              <>
                <span className="text-lg">✨</span> 
                <span>AI AUTO-FIX ECONOMY</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Advisor;