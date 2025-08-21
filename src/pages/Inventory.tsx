import React, { useState } from 'react';
import { PlusIcon, SearchIcon, FilterIcon, RefreshCwIcon, DownloadIcon, ArrowUpDownIcon } from 'lucide-react';
export function Inventory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [currentView, setCurrentView] = useState('all');
  // Mock data for inventory
  const inventoryItems = [{
    id: 1,
    name: 'AC Motor 2HP',
    category: 'Motors',
    brand: 'Electro Motors',
    quantity: 18,
    price: 245.99,
    threshold: 5
  }, {
    id: 2,
    name: 'Aluminum Cable 12AWG',
    category: 'Wires',
    brand: 'Wire & Cable Co.',
    quantity: 0,
    price: 56.99,
    threshold: 10
  }, {
    id: 3,
    name: 'Ceiling Fan Assembly',
    category: 'Fans',
    brand: 'AirFlow Systems',
    quantity: 15,
    price: 89.99,
    threshold: 5
  }, {
    id: 4,
    name: 'Centrifugal Pump 2HP',
    category: 'Pumps',
    brand: 'AquaPump',
    quantity: 5,
    price: 450.75,
    threshold: 8
  }, {
    id: 5,
    name: 'Cooling Fan Assembly',
    category: 'Fans',
    brand: 'CoolTech',
    quantity: 4,
    price: 78.75,
    threshold: 5
  }, {
    id: 6,
    name: 'Circuit Breaker 30A',
    category: 'Protection',
    brand: 'SafeCircuit',
    quantity: 22,
    price: 45.5,
    threshold: 10
  }, {
    id: 7,
    name: 'LED Panel Light 24W',
    category: 'Lighting',
    brand: 'BrightLux',
    quantity: 32,
    price: 34.99,
    threshold: 15
  }, {
    id: 8,
    name: 'Power Supply 12V',
    category: 'Power',
    brand: 'PowerTech',
    quantity: 7,
    price: 29.99,
    threshold: 10
  }, {
    id: 9,
    name: 'Thermostat Digital',
    category: 'Controls',
    brand: 'TempMaster',
    quantity: 12,
    price: 59.99,
    threshold: 5
  }, {
    id: 10,
    name: 'Voltage Regulator',
    category: 'Power',
    brand: 'StableVolt',
    quantity: 3,
    price: 89.99,
    threshold: 5
  }];
  // Get all unique categories for filter dropdown
  const categories = ['all', ...new Set(inventoryItems.map(item => item.category))];
  // Filter items based on search term, category, and view
  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    if (currentView === 'low') {
      return matchesSearch && matchesCategory && item.quantity <= item.threshold && item.quantity > 0;
    } else if (currentView === 'out') {
      return matchesSearch && matchesCategory && item.quantity === 0;
    } else {
      return matchesSearch && matchesCategory;
    }
  });
  const getStatusBadge = item => {
    if (item.quantity === 0) {
      return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
          Out of Stock
        </span>;
    } else if (item.quantity <= item.threshold) {
      return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
          Low Stock
        </span>;
    } else {
      return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
          In Stock
        </span>;
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Electrical Parts Inventory</h1>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <DownloadIcon size={18} className="mr-2 text-gray-500" />
            Export
          </button>
          <button className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
            <PlusIcon size={18} className="mr-1" />
            Add New Part
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon size={18} className="text-gray-400" />
              </div>
              <input type="text" placeholder="Search parts by name or brand..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center">
                <select className="border border-gray-300 rounded-lg px-3 py-2" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
                  {categories.map(category => <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>)}
                </select>
              </div>
              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button className={`px-3 py-1 text-sm rounded-md ${currentView === 'all' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setCurrentView('all')}>
                  All
                </button>
                <button className={`px-3 py-1 text-sm rounded-md ${currentView === 'low' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setCurrentView('low')}>
                  Low Stock
                </button>
                <button className={`px-3 py-1 text-sm rounded-md ${currentView === 'out' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setCurrentView('out')}>
                  Out of Stock
                </button>
              </div>
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                <RefreshCwIcon size={18} className="text-gray-500" />
              </button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Part Name
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Category
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Brand
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Quantity
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Price
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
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
              {filteredItems.map(item => <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{item.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{item.category}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">{item.brand}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${item.quantity <= item.threshold ? 'text-red-600' : 'text-gray-900'}`}>
                      {item.quantity}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      ${item.price.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(item)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                        Edit
                      </button>
                      <button className="px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                        Restock
                      </button>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
        {filteredItems.length === 0 && <div className="text-center py-8 text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-2">
              No items found matching your search criteria.
            </p>
            <button onClick={() => {
          setSearchTerm('');
          setFilterCategory('all');
          setCurrentView('all');
        }} className="mt-2 text-indigo-600 hover:text-indigo-800">
              Clear filters
            </button>
          </div>}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredItems.length} of {inventoryItems.length} items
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
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100">
              3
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
          <h3 className="text-lg font-medium mb-4">Inventory Summary</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Total Parts</span>
                <span className="font-medium">10 types</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{
                width: '100%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">In Stock</span>
                <span className="font-medium">8 types (80%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '80%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Low Stock</span>
                <span className="font-medium">3 types (30%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{
                width: '30%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Out of Stock</span>
                <span className="font-medium">1 type (10%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{
                width: '10%'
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
                <p className="text-sm font-medium">Restocked AC Motor 2HP</p>
                <p className="text-xs text-gray-500">
                  Added 5 units • 2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="p-2 bg-red-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">
                  Aluminum Cable 12AWG out of stock
                </p>
                <p className="text-xs text-gray-500">
                  Stock depleted • 5 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="p-2 bg-blue-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">
                  Added new part: LED Panel Light 24W
                </p>
                <p className="text-xs text-gray-500">
                  32 units added • Yesterday
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="p-2 bg-yellow-100 rounded-full mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">
                  Low stock alert: Cooling Fan Assembly
                </p>
                <p className="text-xs text-gray-500">
                  Only 4 units remaining • Yesterday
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
              Add New Part
            </button>
            <button className="flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
              </svg>
              Bulk Restock
            </button>
            <button className="flex items-center justify-center p-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
                <path fillRule="evenodd" d="M3 8h14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm5 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              Print Inventory Report
            </button>
            <button className="flex items-center justify-center p-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z" />
              </svg>
              Adjust Stock Thresholds
            </button>
          </div>
        </div>
      </div>
    </div>;
}