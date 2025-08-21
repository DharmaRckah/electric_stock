import React from 'react';
export function RecentRepairs() {
  // Mock data for recent repairs
  const recentRepairs = [{
    id: 1,
    customer: 'John Smith',
    device: 'iPhone 12',
    status: 'In Progress',
    technician: 'Alice'
  }, {
    id: 2,
    customer: 'Sarah Johnson',
    device: 'MacBook Pro',
    status: 'Completed',
    technician: 'Robert'
  }, {
    id: 3,
    customer: 'Mike Davis',
    device: 'Samsung TV',
    status: 'Waiting',
    technician: 'Unassigned'
  }];
  const getStatusColor = status => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Waiting':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };
  return <div className="space-y-3">
      {recentRepairs.map(repair => <div key={repair.id} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-medium">{repair.customer}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {repair.device}
              </p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(repair.status)}`}>
              {repair.status}
            </span>
          </div>
          <div className="mt-2 text-sm">
            <span className="text-gray-500 dark:text-gray-400">
              Technician:{' '}
            </span>
            <span>{repair.technician}</span>
          </div>
        </div>)}
      <button className="w-full mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline">
        View all repairs
      </button>
    </div>;
}