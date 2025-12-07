import React from 'react';

const EconomicsFlowchart: React.FC = () => {
  return (
    <div className="w-full bg-slate-50 rounded-3xl p-6 border-2 border-slate-200 mt-6 overflow-hidden">
      <h3 className="text-center font-black text-slate-500 uppercase tracking-widest mb-4">The Economic Machine</h3>
      
      <div className="w-full aspect-video min-h-[400px] relative select-none">
        <svg viewBox="0 0 800 500" className="w-full h-full drop-shadow-sm">
          <defs>
            <marker id="arrow-pos" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
            </marker>
            <marker id="arrow-neg" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
            </marker>
          </defs>

          {/* --- EDGES (Connections) --- */}

          {/* Interest Rate -> GDP (Negative) */}
          <path d="M 220 110 C 220 180, 350 180, 380 230" fill="none" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrow-neg)" strokeDasharray="5,5" />
          <circle cx="280" cy="160" r="12" fill="white" stroke="#ef4444" strokeWidth="2" />
          <text x="280" y="165" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="bold">-</text>

          {/* Spending -> GDP (Positive) */}
          <path d="M 580 110 C 580 180, 450 180, 420 230" fill="none" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-pos)" />
          <circle cx="520" cy="160" r="12" fill="white" stroke="#10b981" strokeWidth="2" />
          <text x="520" y="165" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="bold">+</text>

          {/* Taxes -> GDP (Negative) */}
          <path d="M 550 110 C 530 160, 430 190, 410 230" fill="none" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-neg)" strokeDasharray="5,5" />

          {/* Printer -> Inflation (Positive) */}
          <path d="M 180 110 C 150 250, 150 350, 580 430" fill="none" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-pos)" strokeOpacity="0.4" />
          <text x="220" y="320" fill="#10b981" fontSize="12" fontWeight="bold" opacity="0.8">Money Supply (+)</text>

          {/* GDP -> Unemployment (Negative) */}
          <path d="M 350 280 C 300 320, 250 350, 220 420" fill="none" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrow-neg)" strokeDasharray="5,5" />
          <circle cx="270" cy="350" r="12" fill="white" stroke="#ef4444" strokeWidth="2" />
          <text x="270" y="355" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="bold">-</text>

          {/* Unemployment -> Inflation (Phillips Curve - Negative) */}
          <path d="M 250 450 L 550 450" fill="none" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrow-neg)" strokeDasharray="5,5" />
          <circle cx="400" cy="450" r="12" fill="white" stroke="#ef4444" strokeWidth="2" />
          <text x="400" y="455" textAnchor="middle" fill="#ef4444" fontSize="14" fontWeight="bold">-</text>
          <text x="400" y="430" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="bold">WAGE PRESSURE</text>

          {/* Inflation -> Rates (Reaction - Positive) */}
          <path d="M 600 420 C 650 300, 300 300, 250 110" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrow-pos)" />
          <text x="460" y="300" textAnchor="middle" fill="#94a3b8" fontSize="10" fontStyle="italic">Central Bank Response</text>

          {/* Fiscal -> Debt */}
          <path d="M 650 110 C 700 150, 750 200, 750 250" fill="none" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-pos)" />
          
           {/* Inflation -> Debt (Negative/Erosion) */}
          <path d="M 650 450 C 750 450, 750 350, 750 310" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-neg)" strokeDasharray="5,5" />
          <text x="760" y="380" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold" transform="rotate(-90, 760, 380)">Inflation Erodes Debt</text>


          {/* --- NODES --- */}

          {/* Central Bank Group */}
          <g transform="translate(150, 30)">
            <rect x="0" y="0" width="140" height="80" rx="15" fill="#e0e7ff" stroke="#6366f1" strokeWidth="3" />
            <text x="70" y="25" textAnchor="middle" fill="#4338ca" fontWeight="900" fontSize="14">CENTRAL BANK</text>
            <text x="70" y="50" textAnchor="middle" fontSize="20">🏦</text>
            <text x="70" y="70" textAnchor="middle" fill="#4338ca" fontSize="10" fontWeight="bold">Interest Rates</text>
          </g>

          {/* Fiscal Policy Group */}
          <g transform="translate(530, 30)">
            <rect x="0" y="0" width="140" height="80" rx="15" fill="#ffedd5" stroke="#f97316" strokeWidth="3" />
            <text x="70" y="25" textAnchor="middle" fill="#9a3412" fontWeight="900" fontSize="14">GOVT FISCAL</text>
            <text x="70" y="50" textAnchor="middle" fontSize="20">🏛️</text>
            <text x="70" y="70" textAnchor="middle" fill="#9a3412" fontSize="10" fontWeight="bold">Taxes & Spending</text>
          </g>

          {/* GDP Node */}
          <g transform="translate(340, 230)">
            <rect x="0" y="0" width="120" height="70" rx="15" fill="#d1fae5" stroke="#10b981" strokeWidth="3" />
            <text x="60" y="25" textAnchor="middle" fill="#065f46" fontWeight="900" fontSize="16">GDP</text>
            <text x="60" y="50" textAnchor="middle" fontSize="24">🏭</text>
          </g>

          {/* Unemployment Node */}
          <g transform="translate(150, 420)">
            <rect x="0" y="0" width="130" height="60" rx="15" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
            <text x="65" y="25" textAnchor="middle" fill="#92400e" fontWeight="900" fontSize="12">UNEMPLOYMENT</text>
            <text x="65" y="48" textAnchor="middle" fontSize="18">👷</text>
          </g>

          {/* Inflation Node */}
          <g transform="translate(550, 420)">
            <rect x="0" y="0" width="120" height="60" rx="15" fill="#fee2e2" stroke="#ef4444" strokeWidth="3" />
            <text x="60" y="25" textAnchor="middle" fill="#991b1b" fontWeight="900" fontSize="12">INFLATION</text>
            <text x="60" y="48" textAnchor="middle" fontSize="18">🎈</text>
          </g>

          {/* Debt Node */}
          <g transform="translate(700, 250)">
             <rect x="0" y="0" width="90" height="60" rx="10" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />
             <text x="45" y="25" textAnchor="middle" fill="#475569" fontWeight="900" fontSize="12">DEBT</text>
             <text x="45" y="48" textAnchor="middle" fontSize="16">📉</text>
          </g>

           {/* Global Node */}
          <g transform="translate(20, 230)">
             <rect x="0" y="0" width="100" height="60" rx="10" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="2" />
             <text x="50" y="25" textAnchor="middle" fill="#0369a1" fontWeight="900" fontSize="11">GLOBAL</text>
             <text x="50" y="48" textAnchor="middle" fontSize="16">🌍</text>
             {/* Edge to GDP */}
             <path d="M 100 260 L 340 260" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="2" markerEnd="url(#arrow-pos)" />
          </g>

        </svg>

        {/* Legend */}
        <div className="absolute bottom-2 right-2 flex gap-4 text-[10px] font-bold bg-white/80 p-2 rounded-lg backdrop-blur-sm border border-slate-100">
           <div className="flex items-center gap-1">
             <div className="w-4 h-0.5 bg-emerald-500"></div>
             <span>Increases / Stimulates</span>
           </div>
           <div className="flex items-center gap-1">
             <div className="w-4 h-0.5 bg-red-500 border-b border-dotted"></div>
             <span>Reduces / Depresses</span>
           </div>
        </div>
      </div>
      
      <p className="text-center text-xs text-slate-400 mt-2 italic">
        "It's a delicate balance. High rates crush inflation but hurt jobs. Spending boosts growth but creates debt."
      </p>
    </div>
  );
};

export default EconomicsFlowchart;
