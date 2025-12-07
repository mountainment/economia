import React from 'react';
import { GameEvent, EventSeverity } from '../types';

interface EventModalProps {
  event: GameEvent;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  const getSeverityStyle = (s: EventSeverity) => {
    switch (s) {
      case EventSeverity.LOW: return 'bg-blue-100 border-blue-300 text-blue-800';
      case EventSeverity.MEDIUM: return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case EventSeverity.HIGH: return 'bg-orange-100 border-orange-300 text-orange-800';
      case EventSeverity.CATASTROPHIC: return 'bg-red-100 border-red-500 text-red-900 animate-pulse';
      default: return 'bg-gray-100';
    }
  };

  const getEmoji = (s: EventSeverity) => {
    switch (s) {
      case EventSeverity.LOW: return '🗞️';
      case EventSeverity.MEDIUM: return '📢';
      case EventSeverity.HIGH: return '🚨';
      case EventSeverity.CATASTROPHIC: return '☠️';
      default: return '📰';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all animate-fadeIn">
      <div className={`bg-white rounded-[2rem] max-w-md w-full p-6 shadow-2xl transform transition-all scale-100 border-4 border-white`}>
        <div className={`text-xs font-black uppercase tracking-widest mb-4 px-3 py-1 rounded-full w-fit ${getSeverityStyle(event.severity)}`}>
          {event.severity} EVENT
        </div>
        
        <div className="text-6xl mb-4 text-center">{getEmoji(event.severity)}</div>
        
        <h2 className="text-2xl font-black text-slate-800 text-center mb-2 leading-tight">
          {event.newsHeadline}
        </h2>
        
        <div className="bg-slate-50 rounded-xl p-4 border-2 border-slate-100 mb-6 text-center">
          <p className="font-bold text-slate-700 text-lg mb-1">{event.name}</p>
          <p className="text-slate-500 font-medium">{event.description}</p>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-lg"
        >
          OK, I'll Fix It!
        </button>
      </div>
    </div>
  );
};

export default EventModal;