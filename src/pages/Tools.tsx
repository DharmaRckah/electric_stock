import React from 'react';
import { PlusIcon, SearchIcon } from 'lucide-react';
export function Tools() {
  // Mock data for tools
  const tools = [{
    id: 1,
    name: 'Screwdriver Set',
    status: 'Available',
    condition: 'Good',
    lastUsed: '2023-05-15',
    assignedTo: null
  }, {
    id: 2,
    name: 'Heat Gun',
    status: 'In Use',
    condition: 'Excellent',
    lastUsed: '2023-05-22',
    assignedTo: 'John Doe'
  }, {
    id: 3,
    name: 'Soldering Station',
    status: 'Maintenance',
    condition: 'Fair',
    lastUsed: '2023-05-10',
    assignedTo: null
  }, {
    id: 4,
    name: 'Multimeter',
    status: 'Available',
    condition: 'Good',
    lastUsed: '2023-05-18',
    assignedTo: null
  }, {
    id: 5,
    name: 'Microscope',
    status: 'In Use',
    condition: 'Excellent',
    lastUsed: '2023-05-22',
    assignedTo: 'Alice Smith'
  }];
  const getStatusColor = status => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'In Use':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Maintenance':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Tools Management</h2>
        <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
          <PlusIcon size={18} className="mr-1" />
          Add New Tool
        </button>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon size={18} className="text-gray-400" />
        </div>
        <input type="text" placeholder="Search tools..." className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg w-full bg-white dark:bg-gray-700" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map(tool => <div key={tool.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-medium">{tool.name}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(tool.status)}`}>
                {tool.status}
              </span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Condition:
                </span>
                <span className="text-sm font-medium">{tool.condition}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Last Used:
                </span>
                <span className="text-sm">{tool.lastUsed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Assigned To:
                </span>
                <span className="text-sm">
                  {tool.assignedTo || 'Not Assigned'}
                </span>
              </div>
            </div>
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 rounded-lg text-sm">
                {tool.status === 'In Use' ? 'Return' : 'Checkout'}
              </button>
              <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200 rounded-lg text-sm">
                View History
              </button>
            </div>
          </div>)}
      </div>
    </div>;
}