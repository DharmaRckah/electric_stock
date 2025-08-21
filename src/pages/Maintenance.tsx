import React, { useState } from 'react';
import { PlusIcon, SearchIcon, FilterIcon, ArrowUpDownIcon, WrenchIcon, AlertTriangleIcon, CheckCircleIcon } from 'lucide-react';
export function Maintenance() {
  const [activeTab, setActiveTab] = useState('open');
  // Mock data for maintenance requests
  const maintenanceRequests = [{
    id: 'MR-001',
    equipment: 'AC Motor Assembly Line',
    issue: 'Overheating during extended operation',
    priority: 'High',
    requestedBy: 'John Smith',
    assignedTo: 'Robert Johnson',
    requestDate: '2023-05-20',
    status: 'In Progress',
    completionDate: null
  }, {
    id: 'MR-002',
    equipment: 'Conveyor Belt System',
    issue: 'Unusual noise from drive motor',
    priority: 'Medium',
    requestedBy: 'Sarah Miller',
    assignedTo: 'David Wilson',
    requestDate: '2023-05-18',
    status: 'Scheduled',
    completionDate: null
  }, {
    id: 'MR-003',
    equipment: 'CNC Machine #3',
    issue: 'Calibration required',
    priority: 'Low',
    requestedBy: 'Michael Chen',
    assignedTo: 'Jennifer Lee',
    requestDate: '2023-05-15',
    status: 'Pending Parts',
    completionDate: null
  }, {
    id: 'MR-004',
    equipment: 'Packaging Robot',
    issue: 'Software error causing misalignment',
    priority: 'High',
    requestedBy: 'Lisa Wong',
    assignedTo: 'Robert Johnson',
    requestDate: '2023-05-12',
    status: 'Completed',
    completionDate: '2023-05-14'
  }, {
    id: 'MR-005',
    equipment: 'Warehouse Forklift #2',
    issue: 'Battery not holding charge',
    priority: 'Medium',
    requestedBy: 'Emma Davis',
    assignedTo: 'David Wilson',
    requestDate: '2023-05-10',
    status: 'Completed',
    completionDate: '2023-05-11'
  }];
  // Filter maintenance requests based on active tab
  const filteredRequests = activeTab === 'all' ? maintenanceRequests : activeTab === 'open' ? maintenanceRequests.filter(req => req.status !== 'Completed') : maintenanceRequests.filter(req => req.status === 'Completed');
  const getPriorityColor = priority => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getStatusColor = status => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Scheduled':
        return 'bg-purple-100 text-purple-800';
      case 'Pending Parts':
        return 'bg-orange-100 text-orange-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Maintenance Requests</h1>
        <button className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
          <PlusIcon size={18} className="mr-1" />
          New Request
        </button>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'all' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setActiveTab('all')}>
            All Requests
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'open' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setActiveTab('open')}>
            Open
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'completed' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setActiveTab('completed')}>
            Completed
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search requests..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64" />
          </div>
          <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg bg-white">
            <FilterIcon size={18} className="mr-2 text-gray-500" />
            Filter
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Request ID
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Equipment
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Issue
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Priority
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Assigned To
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Status
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Date
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRequests.map(request => <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-indigo-600">
                      {request.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      {request.equipment}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">{request.issue}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(request.priority)}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{request.assignedTo}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">
                      {request.completionDate || request.requestDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200">
                        View
                      </button>
                      {request.status !== 'Completed' && <button className="px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                          Update
                        </button>}
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        {filteredRequests.length === 0 && <div className="text-center py-8 text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-2">
              No maintenance requests found matching your criteria.
            </p>
          </div>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium mb-4">Maintenance Summary</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Total Requests</span>
                <span className="font-medium">5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{
                width: '100%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Open Requests</span>
                <span className="font-medium">3 (60%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{
                width: '60%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">High Priority</span>
                <span className="font-medium">2 (40%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{
                width: '40%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Completed</span>
                <span className="font-medium">2 (40%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '40%'
              }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <AlertTriangleIcon size={24} className="text-yellow-500 mr-3" />
            <h3 className="text-lg font-medium">Urgent Attention Required</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-red-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium">
                    AC Motor Assembly Line
                  </div>
                  <div className="text-xs text-gray-500">
                    Overheating during extended operation
                  </div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                  High
                </span>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <span>Assigned to: Robert Johnson</span>
                <span className="mx-2">•</span>
                <span>May 20, 2023</span>
              </div>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium">
                    Conveyor Belt System
                  </div>
                  <div className="text-xs text-gray-500">
                    Unusual noise from drive motor
                  </div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                  Medium
                </span>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <span>Assigned to: David Wilson</span>
                <span className="mx-2">•</span>
                <span>May 18, 2023</span>
              </div>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium">CNC Machine #3</div>
                  <div className="text-xs text-gray-500">
                    Calibration required
                  </div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-800">
                  Pending Parts
                </span>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <span>Assigned to: Jennifer Lee</span>
                <span className="mx-2">•</span>
                <span>May 15, 2023</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <WrenchIcon size={24} className="text-indigo-600 mr-3" />
            <h3 className="text-lg font-medium">Maintenance Actions</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <button className="flex items-center justify-center p-3 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors">
              <PlusIcon size={18} className="mr-2" />
              Create New Request
            </button>
            <button className="flex items-center justify-center p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
              Generate Maintenance Report
            </button>
            <button className="flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              <CheckCircleIcon size={18} className="mr-2" />
              Schedule Preventive Maintenance
            </button>
            <button className="flex items-center justify-center p-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              View Equipment Performance
            </button>
          </div>
        </div>
      </div>
    </div>;
}