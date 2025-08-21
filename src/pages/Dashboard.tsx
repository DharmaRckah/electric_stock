import React, { Component } from 'react';
import { DollarSignIcon, ShoppingCartIcon, PackageIcon, ZapIcon, TrendingUpIcon, TrendingDownIcon, DownloadIcon, FilterIcon, SearchIcon } from 'lucide-react';
export function Dashboard() {
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Electrical Parts Dashboard</h1>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Generate Report
          </button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            Export Data
          </button>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSignIcon className="text-green-600" size={24} />
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <TrendingUpIcon size={16} className="mr-1" />
              +8.2%
            </div>
          </div>
          <div className="text-sm text-gray-500 uppercase font-medium">
            Total Revenue
          </div>
          <div className="text-2xl font-bold mt-1">$32,450.75</div>
          <div className="w-full h-1 bg-green-100 mt-4 rounded-full"></div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ShoppingCartIcon className="text-blue-600" size={24} />
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <TrendingUpIcon size={16} className="mr-1" />
              +12.4%
            </div>
          </div>
          <div className="text-sm text-gray-500 uppercase font-medium">
            Recent Orders
          </div>
          <div className="text-2xl font-bold mt-1">187</div>
          <div className="w-full h-1 bg-blue-100 mt-4 rounded-full"></div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <PackageIcon className="text-purple-600" size={24} />
            </div>
            <div className="flex items-center text-sm font-medium text-red-600">
              <TrendingDownIcon size={16} className="mr-1" />
              -3.1%
            </div>
          </div>
          <div className="text-sm text-gray-500 uppercase font-medium">
            Parts in Stock
          </div>
          <div className="text-2xl font-bold mt-1">1,892</div>
          <div className="w-full h-1 bg-purple-100 mt-4 rounded-full"></div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-orange-100 rounded-lg">
              <ZapIcon className="text-orange-600" size={24} />
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <TrendingUpIcon size={16} className="mr-1" />
              +5.8%
            </div>
          </div>
          <div className="text-sm text-gray-500 uppercase font-medium">
            Power Components
          </div>
          <div className="text-2xl font-bold mt-1">435</div>
          <div className="w-full h-1 bg-orange-100 mt-4 rounded-full"></div>
        </div>
      </div>
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">Sales by Product Category</h2>
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              <button className="px-3 py-1 rounded-md text-sm">1M</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">
                6M
              </button>
              <button className="px-3 py-1 rounded-md text-sm">1Y</button>
              <button className="px-3 py-1 rounded-md text-sm">ALL</button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="w-full h-full flex items-end justify-between space-x-1">
              {/* Simulated chart bars */}
              <div className="flex flex-col items-center">
                <div className="w-8 bg-indigo-500 rounded-t-sm" style={{
                height: '60%'
              }}></div>
                <div className="text-xs mt-2">Jan</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-blue-500 rounded-t-sm" style={{
                height: '45%'
              }}></div>
                <div className="text-xs mt-2">Feb</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-indigo-500 rounded-t-sm" style={{
                height: '75%'
              }}></div>
                <div className="text-xs mt-2">Mar</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-blue-500 rounded-t-sm" style={{
                height: '50%'
              }}></div>
                <div className="text-xs mt-2">Apr</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-indigo-500 rounded-t-sm" style={{
                height: '55%'
              }}></div>
                <div className="text-xs mt-2">May</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-blue-500 rounded-t-sm" style={{
                height: '65%'
              }}></div>
                <div className="text-xs mt-2">Jun</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-indigo-500 rounded-t-sm" style={{
                height: '70%'
              }}></div>
                <div className="text-xs mt-2">Jul</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-blue-500 rounded-t-sm" style={{
                height: '55%'
              }}></div>
                <div className="text-xs mt-2">Aug</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-indigo-500 rounded-t-sm" style={{
                height: '80%'
              }}></div>
                <div className="text-xs mt-2">Sep</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-blue-500 rounded-t-sm" style={{
                height: '60%'
              }}></div>
                <div className="text-xs mt-2">Oct</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-indigo-500 rounded-t-sm" style={{
                height: '85%'
              }}></div>
                <div className="text-xs mt-2">Nov</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 bg-blue-500 rounded-t-sm" style={{
                height: '60%'
              }}></div>
                <div className="text-xs mt-2">Dec</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-4 space-x-6">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-indigo-500 rounded-full mr-2"></div>
              <span className="text-sm">Motors</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-sm">Pumps</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
              <span className="text-sm">Electrical Parts</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-medium">
              Electrical Parts Distribution
            </h2>
            <div className="flex space-x-1">
              <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">
                Category
              </button>
              <button className="px-3 py-1 bg-white border border-gray-300 rounded-md text-sm">
                Value
              </button>
              <button className="px-3 py-1 bg-white border border-gray-300 rounded-md text-sm">
                Quantity
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-64 h-64">
              {/* Simulated donut chart */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#4f46e5" strokeWidth="20" strokeDasharray="70 100" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3b82f6" strokeWidth="20" strokeDasharray="25 100" strokeDashoffset="-70" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#8b5cf6" strokeWidth="20" strokeDasharray="15 100" strokeDashoffset="-95" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#ec4899" strokeWidth="20" strokeDasharray="10 100" strokeDashoffset="-110" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f97316" strokeWidth="20" strokeDasharray="5 100" strokeDashoffset="-120" />
                <circle cx="50" cy="50" r="28" fill="white" />
                <text x="50" y="45" textAnchor="middle" className="text-xs font-medium">
                  Motors
                </text>
                <text x="50" y="55" textAnchor="middle" className="text-xs">
                  30 items (30%)
                </text>
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap justify-center mt-4 gap-3">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-indigo-500 rounded-full mr-2"></div>
              <span className="text-sm">Motors</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-sm">Pumps</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
              <span className="text-sm">Fans</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-pink-500 rounded-full mr-2"></div>
              <span className="text-sm">Wires & Cables</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
              <span className="text-sm">Pipes & Conduits</span>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Transactions & Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium">Recent Transactions</h2>
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-1 px-3 py-1 bg-white border border-gray-300 rounded-md text-sm">
                <span>All Transactions</span>
                <FilterIcon size={14} />
              </button>
              <button className="px-3 py-1 bg-white border border-gray-300 rounded-md text-sm">
                5 per page
              </button>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            <div className="flex justify-between items-center p-4 hover:bg-gray-50">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium">Electro Motors Ltd.</div>
                  <div className="text-sm text-gray-500">15 minutes ago</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">$1,875.50</div>
                <div className="text-sm text-green-600">Completed</div>
              </div>
              <button className="ml-4 text-gray-400 hover:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="flex justify-between items-center p-4 hover:bg-gray-50">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium">PowerTech Solutions</div>
                  <div className="text-sm text-gray-500">1 hour ago</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">$750.25</div>
                <div className="text-sm text-green-600">Completed</div>
              </div>
              <button className="ml-4 text-gray-400 hover:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="flex justify-between items-center p-4 hover:bg-gray-50">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium">Industrial Supplies Co.</div>
                  <div className="text-sm text-gray-500">3 hours ago</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">$3,240.00</div>
                <div className="text-sm text-yellow-600">Pending</div>
              </div>
              <button className="ml-4 text-gray-400 hover:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="flex justify-between items-center p-4 hover:bg-gray-50">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium">AquaPump Systems</div>
                  <div className="text-sm text-gray-500">6 hours ago</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">$890.75</div>
                <div className="text-sm text-green-600">Completed</div>
              </div>
              <button className="ml-4 text-gray-400 hover:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="flex justify-between items-center p-4 hover:bg-gray-50">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium">Wire & Cable Distributors</div>
                  <div className="text-sm text-gray-500">1 day ago</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">$1,456.25</div>
                <div className="text-sm text-green-600">Completed</div>
              </div>
              <button className="ml-4 text-gray-400 hover:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              Showing 1 to 5 of 15 results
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
          <div className="p-4 border-t border-gray-200 text-center">
            <a href="#" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center justify-center">
              View all transactions
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow">
          <div className="flex justify-between items-center p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium">Electrical Parts Inventory</h2>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon size={18} className="text-gray-400" />
              </div>
              <input type="text" placeholder="Search parts..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">AC Motor 2HP</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Motors</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">18</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$245.99</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      In Stock
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      Aluminum Cable 12AWG
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Wires</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">0</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$56.99</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                      Out of Stock
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      Ceiling Fan Assembly
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Fans</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">15</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$89.99</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      In Stock
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      Centrifugal Pump 2HP
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Pumps</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">5</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$450.75</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                      Low Stock
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      Cooling Fan Assembly
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Fans</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">4</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$78.75</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                      Low Stock
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between p-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              Showing 1 to 5 of 18 results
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
              <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-gray-100">
                4
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400 hover:bg-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200 flex items-center justify-between">
            <a href="#" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center">
              View all electrical parts
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </a>
            <div className="flex items-center text-yellow-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium">
                8 items need restocking
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}