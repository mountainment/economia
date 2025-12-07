import React, { useState } from 'react';
import { HistoricalDataPoint } from '../types';
import EconomicsFlowchart from './EconomicsFlowchart';

interface InfoHubProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoricalDataPoint[];
}

const InfoHub: React.FC<InfoHubProps> = ({ isOpen, onClose, history }) => {
  const [activeTab, setActiveTab] = useState<'chart' | 'log'>('chart');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-[2rem] w-full max-w-5xl h-[85vh] shadow-2xl flex flex-col overflow-hidden border-4 border-white relative">
        
        {/* Header / Tabs */}
        <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('chart')}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'chart' 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'bg-white text-slate-500 hover:bg-slate-200'
              }`}
            >
              📊 Econ 101 Map
            </button>
            <button
              onClick={() => setActiveTab('log')}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'log' 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'bg-white text-slate-500 hover:bg-slate-200'
              }`}
            >
              📜 History Log
            </button>
          </div>
          
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-slate-200 hover:bg-red-100 hover:text-red-500 rounded-full flex items-center justify-center font-bold text-slate-500 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 custom-scrollbar">
          
          {activeTab === 'chart' && (
            <div className="animate-fadeIn">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                 <h2 className="text-2xl font-black text-slate-800 mb-2 text-center">How The Economy Works</h2>
                 <p className="text-center text-slate-500 mb-6">Visual guide to your policy tools and their consequences.</p>
                 <EconomicsFlowchart />
              </div>
            </div>
          )}

          {activeTab === 'log' && (
            <div className="animate-fadeIn space-y-3 max-w-3xl mx-auto">
              <h2 className="text-2xl font-black text-slate-800 mb-6 text-center">Administration Records</h2>
              
              {[...history].reverse().map((h, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center group hover:border-indigo-200 transition-colors">
                  
                  <div className="flex items-center gap-3 min-w-[120px]">
                    <span className="bg-slate-100 text-slate-500 font-black px-3 py-1 rounded-lg text-xs">Q{h.turn}</span>
                    {h.eventLabel ? (
                      <span className="bg-orange-100 text-orange-700 font-bold px-2 py-1 rounded text-[10px] uppercase tracking-wider">Event</span>
                    ) : (
                      <span className="bg-emerald-50 text-emerald-600 font-bold px-2 py-1 rounded text-[10px] uppercase tracking-wider">Normal</span>
                    )}
                  </div>

                  <div className="flex-1">
                    {h.eventLabel && (
                       <p className="font-bold text-slate-800 text-sm mb-1">{h.eventLabel}</p>
                    )}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                       <span>Inf: <b className={h.inflation > 5 ? 'text-red-500' : ''}>{h.inflation.toFixed(1)}%</b></span>
                       <span>GDP: <b className={h.gdpGrowth < 0 ? 'text-red-500' : ''}>{h.gdpGrowth.toFixed(1)}%</b></span>
                       <span>Unemp: <b>{h.unemployment.toFixed(1)}%</b></span>
                       <span>Rate: <b>{h.interestRate.toFixed(1)}%</b></span>
                       <span>Approval: <b>{h.publicApproval.toFixed(0)}%</b></span>
                    </div>
                  </div>

                </div>
              ))}

              {history.length === 0 && (
                <div className="text-center text-slate-400 py-10">No history recorded yet.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoHub;