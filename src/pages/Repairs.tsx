import React, { useState } from 'react';
import { PlusIcon, SearchIcon, FilterIcon } from 'lucide-react';
export function Repairs() {
  const [activeTab, setActiveTab] = useState('all');
  // Mock data for repair jobs
  const repairs = [{
    id: 1,
    customer: 'John Smith',
    device: 'iPhone 12',
    issue: 'Cracked Screen',
    status: 'Received',
    date: '2023-05-20',
    technician: null
  }, {
    id: 2,
    customer: 'Sarah Johnson',
    device: 'MacBook Pro',
    issue: "Won't Power On",
    status: 'In Progress',
    date: '2023-05-18',
    technician: 'Alice Smith'
  }, {
    id: 3,
    customer: 'Mike Davis',
    device: 'Samsung TV',
    issue: 'No Picture',
    status: 'Waiting for Parts',
    date: '2023-05-15',
    technician: 'Robert Johnson'
  }, {
    id: 4,
    customer: 'Emily Wilson',
    device: 'iPad Pro',
    issue: 'Battery Replacement',
    status: 'Repaired',
    date: '2023-05-19',
    technician: 'John Doe'
  }, {
    id: 5,
    customer: 'David Brown',
    device: 'Google Pixel',
    issue: 'Charging Port',
    status: 'Delivered',
    date: '2023-05-17',
    technician: 'Alice Smith'
  }];
  // Filter repairs based on active tab
  const filteredRepairs = activeTab === 'all' ? repairs : repairs.filter(repair => {
    if (activeTab === 'active') {
      return ['Received', 'In Progress', 'Waiting for Parts'].includes(repair.status);
    } else if (activeTab === 'completed') {
      return ['Repaired', 'Delivered'].includes(repair.status);
    }
    return false;
  });
  const getStatusColor = status => {
    switch (status) {
      case 'Received':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Waiting for Parts':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Repaired':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Delivered':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Repair Jobs</h2>
        <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
          <PlusIcon size={18} className="mr-1" />
          New Repair Job
        </button>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'all' ? 'bg-white dark:bg-gray-800 shadow' : 'text-gray-500 dark:text-gray-400'}`} onClick={() => setActiveTab('all')}>
            All Jobs
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'active' ? 'bg-white dark:bg-gray-800 shadow' : 'text-gray-500 dark:text-gray-400'}`} onClick={() => setActiveTab('active')}>
            Active
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'completed' ? 'bg-white dark:bg-gray-800 shadow' : 'text-gray-500 dark:text-gray-400'}`} onClick={() => setActiveTab('completed')}>
            Completed
          </button>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon size={18} className="text-gray-400" />
          </div>
          <input type="text" placeholder="Search by customer or device..." className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg w-full md:w-64 bg-white dark:bg-gray-700" />
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Customer
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Device
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Issue
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Technician
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRepairs.map(repair => <tr key={repair.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{repair.customer}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{repair.device}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{repair.issue}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(repair.status)}`}>
                      {repair.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {repair.date}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      {repair.technician || <span className="text-yellow-500 dark:text-yellow-400">
                          Unassigned
                        </span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-2">
                      <button className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 rounded">
                        Update
                      </button>
                      <button className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200 rounded">
                        Invoice
                      </button>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        {filteredRepairs.length === 0 && <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No repair jobs found.
          </div>}
      </div>
    </div>;
}