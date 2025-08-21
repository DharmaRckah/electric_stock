import React, { useState } from 'react';
import { PlusIcon, SearchIcon, FilterIcon, ArrowUpDownIcon, CalendarIcon, DownloadIcon } from 'lucide-react';
export function Purchase() {
  const [activeTab, setActiveTab] = useState('active');
  // Mock data for purchase orders
  const purchaseOrders = [{
    id: 'PO-001',
    supplier: 'Electro Motors Ltd.',
    date: '2023-05-22',
    total: 2450.75,
    status: 'Pending',
    items: 5
  }, {
    id: 'PO-002',
    supplier: 'Wire & Cable Co.',
    date: '2023-05-20',
    total: 1875.5,
    status: 'Approved',
    items: 3
  }, {
    id: 'PO-003',
    supplier: 'PowerTech Solutions',
    date: '2023-05-18',
    total: 3240.0,
    status: 'Ordered',
    items: 7
  }, {
    id: 'PO-004',
    supplier: 'AquaPump Systems',
    date: '2023-05-15',
    total: 950.25,
    status: 'Received',
    items: 2
  }, {
    id: 'PO-005',
    supplier: 'Industrial Supplies Co.',
    date: '2023-05-12',
    total: 1456.25,
    status: 'Completed',
    items: 4
  }, {
    id: 'PO-006',
    supplier: 'BrightLux Lighting',
    date: '2023-05-10',
    total: 678.5,
    status: 'Cancelled',
    items: 3
  }, {
    id: 'PO-007',
    supplier: 'SafeCircuit Protection',
    date: '2023-05-08',
    total: 2145.75,
    status: 'Completed',
    items: 6
  }, {
    id: 'PO-008',
    supplier: 'TempMaster Controls',
    date: '2023-05-05',
    total: 890.0,
    status: 'Received',
    items: 2
  }];
  const getStatusColor = status => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Approved':
        return 'bg-blue-100 text-blue-800';
      case 'Ordered':
        return 'bg-purple-100 text-purple-800';
      case 'Received':
        return 'bg-green-100 text-green-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  // Filter purchase orders based on active tab
  const filteredOrders = activeTab === 'all' ? purchaseOrders : activeTab === 'active' ? purchaseOrders.filter(order => ['Pending', 'Approved', 'Ordered'].includes(order.status)) : purchaseOrders.filter(order => ['Received', 'Completed', 'Cancelled'].includes(order.status));
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Purchase Orders</h1>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <DownloadIcon size={18} className="mr-2 text-gray-500" />
            Export
          </button>
          <button className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
            <PlusIcon size={18} className="mr-1" />
            New Purchase Order
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'all' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setActiveTab('all')}>
            All Orders
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'active' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setActiveTab('active')}>
            Active
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${activeTab === 'completed' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setActiveTab('completed')}>
            Completed/Cancelled
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search orders..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64" />
          </div>
          <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg bg-white">
            <FilterIcon size={18} className="mr-2 text-gray-500" />
            Filter
          </button>
          <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg bg-white">
            <CalendarIcon size={18} className="mr-2 text-gray-500" />
            Date Range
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
                    PO #
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Supplier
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
                  <div className="flex items-center">
                    Total
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map(order => <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-indigo-600">
                      {order.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{order.supplier}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{order.date}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      ${order.total.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{order.items}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200">
                        View
                      </button>
                      {['Pending', 'Approved'].includes(order.status) && <button className="px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                          Edit
                        </button>}
                      {order.status === 'Ordered' && <button className="px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                          Receive
                        </button>}
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && <div className="text-center py-8 text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-2">
              No purchase orders found matching your criteria.
            </p>
          </div>}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredOrders.length} of {purchaseOrders.length} purchase
            orders
          </div>
          <div className="flex space-x-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md bg-indigo-600 text-white">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium mb-4">Order Summary</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Total Orders</span>
                <span className="font-medium">8</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{
                width: '100%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Active</span>
                <span className="font-medium">3 (37.5%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{
                width: '37.5%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Received/Completed</span>
                <span className="font-medium">4 (50%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '50%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Cancelled</span>
                <span className="font-medium">1 (12.5%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{
                width: '12.5%'
              }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="p-2 bg-green-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 000-1.414l4-4a1 1 0 00-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">PO-001 was created</p>
                <p className="text-xs text-gray-500">
                  Electro Motors Ltd. • 2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">PO-002 was approved</p>
                <p className="text-xs text-gray-500">
                  Wire & Cable Co. • 5 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="p-2 bg-purple-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">
                  PO-003 was sent to supplier
                </p>
                <p className="text-xs text-gray-500">
                  PowerTech Solutions • 1 day ago
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="p-2 bg-green-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V9.236a1 1 0 00-1.447-.894l-4 2a1 1 0 00-.553.894V17zM15.211 6.276a1 1 0 000-1.788l-4.764-2.382a1 1 0 00-.894 0L4.789 4.488a1 1 0 000 1.788l4.764 2.382a1 1 0 00.894 0l4.764-2.382zM4.447 8.342A1 1 0 003 9.236V15a1 1 0 00.553.894l4 2A1 1 0 009 17v-5.764a1 1 0 00-.553-.894l-4-2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">PO-004 items received</p>
                <p className="text-xs text-gray-500">
                  AquaPump Systems • 2 days ago
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-3">
            <button className="flex items-center justify-center p-3 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Create Purchase Order
            </button>
            <button className="flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
                <path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              Generate Order Report
            </button>
            <button className="flex items-center justify-center p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
              </svg>
              Bulk Order Processing
            </button>
            <button className="flex items-center justify-center p-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1.323l-3.954 1.582A1 1 0 004 6.86V16a1 1 0 001 1h10a1 1 0 001-1V6.86a1 1 0 00-.046-.955L12 4.323V3a1 1 0 00-1-1H9zM13.8 6l1.2.48V15H5V6.48L6.2 6h7.6z" clipRule="evenodd" />
              </svg>
              Inventory Forecast
            </button>
          </div>
        </div>
      </div>
    </div>;
}