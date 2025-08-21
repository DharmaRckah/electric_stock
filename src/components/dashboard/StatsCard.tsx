import React from 'react';
import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react';
export function StatsCard({
  title,
  value,
  icon,
  change,
  trend
}) {
  return <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <h4 className="text-2xl font-bold mt-1">{value}</h4>
        </div>
        <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300' : 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300'}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-center mt-4">
        {trend === 'up' ? <TrendingUpIcon size={16} className="text-green-500 mr-1" /> : <TrendingDownIcon size={16} className="text-red-500 mr-1" />}
        <span className={`text-sm ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {change} from last month
        </span>
      </div>
    </div>;
}