import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  suffix?: string;
  color?: 'red' | 'green' | 'blue' | 'yellow' | 'purple';
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  subtext?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, suffix = '', color = 'blue', trend, icon, subtext }) => {
  
  const colorClasses = {
    red: 'bg-red-50 text-red-700 border-red-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    yellow: 'bg-amber-50 text-amber-700 border-amber-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  const trendIcon = trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→';
  const trendColor = trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-red-500' : 'text-gray-400';

  return (
    <div className={`p-4 rounded-3xl border-2 ${colorClasses[color]} shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold uppercase tracking-wider opacity-70">{title}</span>
        {icon && <div className="text-xl">{icon}</div>}
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-black">{value}{suffix}</span>
        {trend && <span className={`text-lg font-bold mb-1 ${trendColor}`}>{trendIcon}</span>}
      </div>
      {subtext && <div className="mt-2 text-xs opacity-70 font-semibold">{subtext}</div>}
    </div>
  );
};

export default StatCard;