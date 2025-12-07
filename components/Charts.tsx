import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { HistoricalDataPoint } from '../types';

interface ChartsProps {
  history: HistoricalDataPoint[];
}

const Charts: React.FC<ChartsProps> = ({ history }) => {
  // Take last 20 turns for readability
  const data = history.slice(-20);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-center font-bold text-slate-500 mb-4">GDP vs Inflation</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="turn" tick={{fontSize: 10}} />
            <YAxis tick={{fontSize: 10}} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend />
            <Line type="monotone" dataKey="gdpGrowth" stroke="#10b981" strokeWidth={3} dot={false} name="GDP %" />
            <Line type="monotone" dataKey="inflation" stroke="#ef4444" strokeWidth={3} dot={false} name="CPI %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-center font-bold text-slate-500 mb-4">Unemployment vs Rates</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="turn" tick={{fontSize: 10}} />
            <YAxis tick={{fontSize: 10}} />
             <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend />
            <Line type="monotone" dataKey="unemployment" stroke="#f59e0b" strokeWidth={3} dot={false} name="Unemp %" />
            <Line type="monotone" dataKey="interestRate" stroke="#6366f1" strokeWidth={3} dot={false} name="Rate %" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;