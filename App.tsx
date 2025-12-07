import React, { useState, useEffect, useRef } from 'react';
import { EconomicState, HistoricalDataPoint, GameStatus, GameEvent } from './types';
import { INITIAL_STATE, THRESHOLDS, MAX_TURNS } from './constants';
import { calculateNextTurn, generateRandomEvent } from './services/simulationEngine';
import { generateMarketCommentary } from './services/geminiService';
import { getOptimalPolicy } from './services/autoPilot';
import StatCard from './components/StatCard';
import ControlPanel from './components/ControlPanel';
import Charts from './components/Charts';
import EventModal from './components/EventModal';
import EconomicsFlowchart from './components/EconomicsFlowchart';
import InfoHub from './components/InfoHub';

// Icons
const MoneyIcon = () => <span>💸</span>;
const FactoryIcon = () => <span>🏭</span>;
const PeopleIcon = () => <span>👷</span>;
const BondIcon = () => <span>📜</span>;
const ScaleIcon = () => <span>⚖️</span>;
const GlobeIcon = () => <span>🌍</span>;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<EconomicState>(INITIAL_STATE);
  const [history, setHistory] = useState<HistoricalDataPoint[]>([INITIAL_STATE]);
  const [status, setStatus] = useState<GameStatus>(GameStatus.PLAYING);
  const [news, setNews] = useState<string>("Welcome to Econia! Don't crash the economy! 🚀");
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showInfoHub, setShowInfoHub] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check for collapse conditions
    if (status !== GameStatus.PLAYING) return;

    if (gameState.inflation > THRESHOLDS.HYPERINFLATION) setStatus(GameStatus.COLLAPSED_HYPERINFLATION);
    else if (gameState.inflation < THRESHOLDS.DEFLATION) setStatus(GameStatus.COLLAPSED_DEPRESSION);
    else if (gameState.unemployment > THRESHOLDS.UNEMPLOYMENT_COLLAPSE) setStatus(GameStatus.COLLAPSED_REVOLUTION);
    else if (gameState.nationalDebt > THRESHOLDS.DEBT_COLLAPSE) setStatus(GameStatus.COLLAPSED_DEBT_CRISIS);
    else if (gameState.publicApproval < THRESHOLDS.REVOLUTION) setStatus(GameStatus.COLLAPSED_REVOLUTION);
    else if (gameState.turn >= MAX_TURNS) setStatus(GameStatus.VICTORY);

  }, [gameState, status]);

  const handleNextTurn = async () => {
    if (status !== GameStatus.PLAYING) return;
    setLoading(true);

    // Artificial delay for "simulation" feel
    setTimeout(async () => {
      // 1. Roll for random events (now state aware)
      const event = generateRandomEvent(gameState);
      setCurrentEvent(event);
      
      if (event) {
        setShowEventModal(true);
      }

      const events = event ? [event] : [];

      // 2. Calculate next state
      const nextState = calculateNextTurn(gameState, events);
      
      // 3. Update History
      const historyPoint = { ...nextState, eventLabel: event?.name };
      setHistory(prev => [...prev, historyPoint]);
      setGameState(nextState);

      // 4. Generate News (Local Rule-based now)
      const commentary = await generateMarketCommentary(nextState, event);
      setNews(commentary);

      setLoading(false);
    }, 800);
  };

  const handleRestart = () => {
    setGameState(INITIAL_STATE);
    setHistory([INITIAL_STATE]);
    setStatus(GameStatus.PLAYING);
    setNews("Welcome back! Try not to ruin it this time. 📉📈");
    setCurrentEvent(null);
    setShowEventModal(false);
  };

  const handleRateChange = (newRate: number) => {
    setGameState(prev => ({ ...prev, interestRate: newRate }));
  };

  const handleTaxChange = (newTax: number) => {
    setGameState(prev => ({ ...prev, taxRate: newTax }));
  };

  const handleSpendingChange = (newSpending: number) => {
    setGameState(prev => ({ ...prev, govtSpending: newSpending }));
  };

  const handlePrintMoney = () => {
    // Immediate effect: Inflation expectations rise, Approval drops slightly (fear of inflation), M2 up
    setGameState(prev => ({
      ...prev,
      moneySupply: prev.moneySupply + 1.0, // BOOSTED to 1.0T
      inflation: prev.inflation + 0.8, // More instant impact
      publicApproval: prev.publicApproval - 2
    }));
    setNews("🖨️ MEGA-PRINT! $1 Trillion injected! The markets are swimming in cash!");
  };

  const handleAutoPilot = () => {
    const optimal = getOptimalPolicy(gameState);
    setGameState(prev => ({
      ...prev,
      interestRate: optimal.interestRate,
      taxRate: optimal.taxRate,
      govtSpending: optimal.govtSpending
    }));
    setNews(`⚖️ Policy Auto-Adjusted: ${optimal.reason}`);
  };

  const getStatusMessage = () => {
    switch(status) {
      case GameStatus.COLLAPSED_HYPERINFLATION: return "GAME OVER: Your money is worthless! People are using banknotes as wallpaper.";
      case GameStatus.COLLAPSED_DEPRESSION: return "GAME OVER: Deflationary spiral! The economy has frozen solid.";
      case GameStatus.COLLAPSED_DEBT_CRISIS: return "GAME OVER: National Default! The IMF has taken over.";
      case GameStatus.COLLAPSED_REVOLUTION: return "GAME OVER: Guillotines are being built outside the bank.";
      case GameStatus.VICTORY: return "VICTORY! You managed the economy without destroying society. A true technocrat hero!";
      default: return "";
    }
  };

  if (status !== GameStatus.PLAYING) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4">
        <div className="bg-white max-w-4xl w-full p-8 rounded-[3rem] shadow-2xl border-4 border-indigo-100 animate-fadeIn overflow-y-auto max-h-[90vh] custom-scrollbar">
          
          <div className="text-center">
            <div className="text-6xl mb-6">{status === GameStatus.VICTORY ? '🏆' : '💀'}</div>
            <h1 className="text-3xl font-black text-slate-800 mb-4">{status === GameStatus.VICTORY ? "Economic Miracle!" : "Economic Collapse!"}</h1>
            <p className="text-lg text-slate-600 font-bold mb-8">{getStatusMessage()}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left mb-8 bg-slate-50 p-6 rounded-2xl">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Final Inflation</p>
                <p className={`text-xl font-black ${gameState.inflation > 10 ? 'text-red-500' : 'text-slate-700'}`}>{gameState.inflation.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Approval</p>
                <p className="text-xl font-black text-slate-700">{gameState.publicApproval.toFixed(0)}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Debt / GDP</p>
                <p className="text-xl font-black text-slate-700">{gameState.nationalDebt.toFixed(0)}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Quarters Survived</p>
                <p className="text-xl font-black text-indigo-600">{gameState.turn} / {MAX_TURNS}</p>
              </div>
            </div>

            <button 
              onClick={handleRestart}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 mb-8"
            >
              Play Again
            </button>
          </div>

          <EconomicsFlowchart />

        </div>
      </div>
    );
  }

  const realRate = gameState.interestRate - gameState.inflation;

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col gap-6">
      
      {showEventModal && currentEvent && (
        <EventModal event={currentEvent} onClose={() => setShowEventModal(false)} />
      )}

      <InfoHub 
        isOpen={showInfoHub} 
        onClose={() => setShowInfoHub(false)} 
        history={history}
      />

      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white p-3 rounded-2xl shadow-sm hover:scale-110 transition-transform cursor-default">
            <span className="text-3xl">🏛️</span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Econia Central Bank</h1>
            <p className="text-slate-500 font-bold text-sm">Quarter {gameState.turn} / {MAX_TURNS}</p>
          </div>
          
          <button 
             onClick={() => setShowInfoHub(true)}
             className="ml-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2"
          >
            <span>📊</span> Map & Logs
          </button>
        </div>
        
        {/* News Ticker */}
        <div className="flex-1 w-full max-w-2xl bg-white px-6 py-3 rounded-full shadow-sm border border-indigo-50 flex items-center gap-3 overflow-hidden">
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider whitespace-nowrap animate-pulse">Live Feed</span>
          <p className="text-sm font-semibold text-slate-700 truncate">{news}</p>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        
        {/* Left Column: Stats & Charts (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard 
              title="Inflation (CPI)" 
              value={gameState.inflation.toFixed(1)} 
              suffix="%" 
              color={gameState.inflation > 5 || gameState.inflation < 0 ? 'red' : 'purple'} 
              icon={<MoneyIcon />}
              subtext="Target: 2.0%"
              trend={history.length > 1 && gameState.inflation > history[history.length-2].inflation ? 'up' : 'down'}
            />
            
            <StatCard 
              title="Real Rate" 
              value={realRate.toFixed(1)} 
              suffix="%" 
              color={realRate < 0 ? 'red' : 'green'} 
              icon={<ScaleIcon />}
              subtext="Rate - CPI"
              trend={history.length > 1 && realRate > (history[history.length-2].interestRate - history[history.length-2].inflation) ? 'up' : 'down'}
            />

             <StatCard 
              title="Unemployment" 
              value={gameState.unemployment.toFixed(1)} 
              suffix="%" 
              color={gameState.unemployment > 6 ? 'yellow' : 'blue'} 
              icon={<PeopleIcon />}
              subtext="Full Emp: ~4.5%"
              trend={history.length > 1 && gameState.unemployment > history[history.length-2].unemployment ? 'up' : 'down'}
            />
             <StatCard 
              title="Treasury 10Y" 
              value={gameState.treasuryYield10y.toFixed(2)} 
              suffix="%" 
              color={gameState.treasuryYield10y > 6 ? 'red' : 'blue'} 
              icon={<BondIcon />}
              subtext="Govt Borrow Cost"
              trend={history.length > 1 && gameState.treasuryYield10y > history[history.length-2].treasuryYield10y ? 'up' : 'down'}
            />
          </div>

          {/* Secondary Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <StatCard 
              title="GDP Growth" 
              value={gameState.gdpGrowth.toFixed(1)} 
              suffix="%" 
              color={gameState.gdpGrowth < 0 ? 'red' : 'green'} 
              icon={<FactoryIcon />}
              subtext="Output Gap"
              trend={history.length > 1 && gameState.gdpGrowth > history[history.length-2].gdpGrowth ? 'up' : 'down'}
            />
            
            {/* NEW Global Growth Card */}
            <StatCard 
              title="Global Growth" 
              value={gameState.globalGrowth.toFixed(1)} 
              suffix="%" 
              color={gameState.globalGrowth < 1 ? 'red' : 'green'} 
              icon={<GlobeIcon />}
              subtext="Export Demand"
              trend={history.length > 1 && gameState.globalGrowth > history[history.length-2].globalGrowth ? 'up' : 'down'}
            />

             <StatCard 
              title="Debt / GDP" 
              value={gameState.nationalDebt.toFixed(0)} 
              suffix="%" 
              color={gameState.nationalDebt > 100 ? 'red' : 'blue'} 
              icon={<span>📉</span>}
              subtext="Fiscal Health"
              trend={history.length > 1 && gameState.nationalDebt > history[history.length-2].nationalDebt ? 'up' : 'down'}
            />
             <StatCard 
              title="Approval" 
              value={gameState.publicApproval.toFixed(0)} 
              suffix="%" 
              color={gameState.publicApproval < 40 ? 'red' : 'green'} 
              icon={<span>❤️</span>}
              subtext="Public Trust"
              trend={history.length > 1 && gameState.publicApproval > history[history.length-2].publicApproval ? 'up' : 'down'}
            />
          </div>

          {/* Charts Area */}
          <div className="flex-1 min-h-[300px]">
            <Charts history={history} />
          </div>

        </div>

        {/* Right Column: Controls & Events (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          
          {/* Control Panel now takes full space since Advisor is gone */}
          <div className="flex-1 min-h-[400px]">
            <ControlPanel 
              interestRate={gameState.interestRate}
              moneySupply={gameState.moneySupply}
              taxRate={gameState.taxRate}
              govtSpending={gameState.govtSpending}
              onRateChange={handleRateChange}
              onTaxChange={handleTaxChange}
              onSpendingChange={handleSpendingChange}
              onPrintMoney={handlePrintMoney}
              onNextTurn={handleNextTurn}
              onAutoFix={handleAutoPilot}
              loading={loading}
            />
          </div>

        </div>

      </div>
    </div>
  );
};

export default App;