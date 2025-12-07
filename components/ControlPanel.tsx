import React from 'react';

interface ControlPanelProps {
  interestRate: number;
  moneySupply: number;
  taxRate: number;
  govtSpending: number;
  onRateChange: (val: number) => void;
  onTaxChange: (val: number) => void;
  onSpendingChange: (val: number) => void;
  onPrintMoney: () => void;
  onNextTurn: () => void;
  onAutoFix: () => void;
  loading: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  interestRate, 
  moneySupply, 
  taxRate,
  govtSpending,
  onRateChange, 
  onTaxChange,
  onSpendingChange,
  onPrintMoney, 
  onNextTurn,
  onAutoFix,
  loading,
}) => {
  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-indigo-50 relative flex flex-col h-full">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
           <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse"></div>
           <h2 className="text-xl font-bold text-slate-800">Policy Controls</h2>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {/* Monetary Policy Section */}
        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 transition-colors hover:border-indigo-200 group">
          <h3 className="text-xs font-black text-indigo-400 uppercase mb-3 tracking-widest flex items-center gap-1 group-hover:text-indigo-600 transition-colors">
            <span>🏦</span> Monetary Policy
          </h3>
          
          {/* Interest Rate Slider */}
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <label className="font-bold text-indigo-900 text-sm">Interest Rate</label>
              <span className="font-mono text-indigo-600 bg-white px-2 py-1 rounded-lg text-sm shadow-sm border border-indigo-100">{interestRate.toFixed(2)}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="20" 
              step="0.25"
              value={interestRate}
              onChange={(e) => onRateChange(parseFloat(e.target.value))}
              className="w-full h-3 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-indigo-400/70 mt-1 font-bold">
               <span>Easy Money</span>
               <span>Tight Money</span>
            </div>
          </div>

          {/* Money Printer */}
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-indigo-100">
             <div className="text-xs text-indigo-800 font-bold">
                M2 Supply: <span className="font-mono">${moneySupply.toFixed(1)}T</span>
             </div>
             <button 
               onClick={onPrintMoney}
               className="bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold py-2 px-3 rounded-lg shadow-[0_3px_0_rgb(6,95,70)] active:shadow-none active:translate-y-[3px] transition-all flex items-center gap-1"
             >
               <span>🖨️</span> +$1.0T
             </button>
          </div>
        </div>

        {/* Fiscal Policy Section */}
        <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 transition-colors hover:border-orange-200 group">
          <h3 className="text-xs font-black text-orange-400 uppercase mb-3 tracking-widest flex items-center gap-1 group-hover:text-orange-600 transition-colors">
            <span>🏛️</span> Fiscal Policy
          </h3>
          
          {/* Tax Rate Slider */}
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <label className="font-bold text-orange-900 text-sm">Corp Tax Rate</label>
              <span className="font-mono text-orange-600 bg-white px-2 py-1 rounded-lg text-sm shadow-sm border border-orange-100">{taxRate.toFixed(0)}%</span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="60" 
              step="1"
              value={taxRate}
              onChange={(e) => onTaxChange(parseFloat(e.target.value))}
              className="w-full h-3 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-600 hover:accent-orange-500"
            />
          </div>

          {/* Spending Slider */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="font-bold text-orange-900 text-sm">Govt Spending</label>
              <span className="font-mono text-orange-600 bg-white px-2 py-1 rounded-lg text-sm shadow-sm border border-orange-100">{govtSpending.toFixed(0)}% GDP</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="70" 
              step="1"
              value={govtSpending}
              onChange={(e) => onSpendingChange(parseFloat(e.target.value))}
              className="w-full h-3 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-600 hover:accent-orange-500"
            />
          </div>
        </div>

        {/* Auto Stabilize Button (Non-Bot) */}
        <button
          onClick={onAutoFix}
          className="w-full py-3 rounded-xl border-2 border-indigo-200 text-indigo-600 font-bold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
        >
          <span>⚖️</span> Auto-Stabilize Policy
        </button>

        {/* Next Turn Button */}
        <button 
          onClick={onNextTurn}
          disabled={loading}
          className={`w-full py-4 rounded-2xl font-black text-xl shadow-[0_6px_0_rgb(30,58,138)] active:shadow-[0_0px_0_rgb(30,58,138)] active:translate-y-[6px] transition-all flex justify-center items-center gap-3 mt-auto
            ${loading ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none translate-y-[6px]' : 'bg-indigo-600 text-white hover:bg-indigo-500'}
          `}
        >
          {loading ? (
             <>Processing...</>
          ) : (
             <>NEXT QUARTER ⏩</>
          )}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;