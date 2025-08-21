import React, { useState } from 'react';
import { DownloadIcon, FilterIcon, BarChartIcon, PieChartIcon, LineChartIcon, TrendingUpIcon, TrendingDownIcon, ArrowUpDownIcon } from 'lucide-react';
export function Reports() {
  const [reportType, setReportType] = useState('sales');
  const [timeRange, setTimeRange] = useState('month');
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Analytics & Reports</h1>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <FilterIcon size={18} className="mr-2 text-gray-500" />
            Filter
          </button>
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <DownloadIcon size={18} className="mr-2 text-gray-500" />
            Export
          </button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button className={`px-4 py-2 text-sm rounded-md ${reportType === 'sales' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setReportType('sales')}>
            Sales
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${reportType === 'inventory' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setReportType('inventory')}>
            Inventory
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${reportType === 'customers' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setReportType('customers')}>
            Customers
          </button>
          <button className={`px-4 py-2 text-sm rounded-md ${reportType === 'suppliers' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setReportType('suppliers')}>
            Suppliers
          </button>
        </div>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button className={`px-3 py-1 text-sm rounded-md ${timeRange === 'week' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setTimeRange('week')}>
            Week
          </button>
          <button className={`px-3 py-1 text-sm rounded-md ${timeRange === 'month' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setTimeRange('month')}>
            Month
          </button>
          <button className={`px-3 py-1 text-sm rounded-md ${timeRange === 'quarter' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setTimeRange('quarter')}>
            Quarter
          </button>
          <button className={`px-3 py-1 text-sm rounded-md ${timeRange === 'year' ? 'bg-white shadow' : 'text-gray-500'}`} onClick={() => setTimeRange('year')}>
            Year
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
            Total Orders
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
              <UsersIcon className="text-orange-600" size={24} />
            </div>
            <div className="flex items-center text-sm font-medium text-green-600">
              <TrendingUpIcon size={16} className="mr-1" />
              +5.8%
            </div>
          </div>
          <div className="text-sm text-gray-500 uppercase font-medium">
            Active Customers
          </div>
          <div className="text-2xl font-bold mt-1">143</div>
          <div className="w-full h-1 bg-orange-100 mt-4 rounded-full"></div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <BarChartIcon size={24} className="text-indigo-600 mr-2" />
              <h2 className="text-lg font-medium">Sales by Product Category</h2>
            </div>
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
            <div className="flex items-center">
              <PieChartIcon size={24} className="text-indigo-600 mr-2" />
              <h2 className="text-lg font-medium">
                Electrical Parts Distribution
              </h2>
            </div>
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-6">
            <LineChartIcon size={24} className="text-indigo-600 mr-2" />
            <h2 className="text-lg font-medium">Monthly Revenue Trend</h2>
          </div>
          <div className="h-64">
            {/* Simulated line chart */}
            <svg viewBox="0 0 400 200" className="w-full h-full">
              <path d="M0,150 L40,140 L80,160 L120,120 L160,130 L200,80 L240,90 L280,60 L320,70 L360,40 L400,50" fill="none" stroke="#4f46e5" strokeWidth="3" />
              <path d="M0,180 L40,170 L80,190 L120,160 L160,170 L200,140 L240,150 L280,130 L320,140 L360,120 L400,130" fill="none" stroke="#3b82f6" strokeWidth="3" />
              <path d="M0,150 L40,140 L80,160 L120,120 L160,130 L200,80 L240,90 L280,60 L320,70 L360,40 L400,50" fill="url(#gradient1)" fillOpacity="0.2" stroke="none" />
              <path d="M0,180 L40,170 L80,190 L120,160 L160,170 L200,140 L240,150 L280,130 L320,140 L360,120 L400,130 L400,200 L0,200 Z" fill="url(#gradient2)" fillOpacity="0.2" stroke="none" />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="flex justify-center mt-4 space-x-6">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-indigo-500 rounded-full mr-2"></div>
              <span className="text-sm">This Year</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-sm">Last Year</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center">
              <BarChartIcon size={24} className="text-indigo-600 mr-2" />
              <h2 className="text-lg font-medium">Top Performing Products</h2>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Product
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
                      Sales
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Revenue
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Growth
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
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
                    <div className="text-sm">32 units</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$7,871.68</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUpIcon size={16} className="mr-1" />
                      +12.5%
                    </div>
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
                    <div className="text-sm">28 units</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$2,519.72</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUpIcon size={16} className="mr-1" />
                      +8.2%
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      LED Panel Light 24W
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Lighting</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">25 units</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$874.75</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUpIcon size={16} className="mr-1" />
                      +15.8%
                    </div>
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
                    <div className="text-sm">21 units</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$9,465.75</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-red-600">
                      <TrendingDownIcon size={16} className="mr-1" />
                      -2.3%
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      Circuit Breaker 30A
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">Protection</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">18 units</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">$819.00</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUpIcon size={16} className="mr-1" />
                      +5.1%
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-200 text-center">
            <a href="#" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center justify-center">
              View full product performance report
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-6">
          <DownloadIcon size={24} className="text-indigo-600 mr-2" />
          <h2 className="text-lg font-medium">Available Reports</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <BarChartIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Sales Performance</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Detailed analysis of sales performance by product, category, and
              time period.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <PackageIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Inventory Status</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Comprehensive inventory report with stock levels, value, and
              turnover rates.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <UsersIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Customer Analytics</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Customer behavior analysis, purchase history, and satisfaction
              metrics.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <TruckIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Supplier Performance</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Evaluation of supplier reliability, delivery times, and quality
              metrics.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <DollarSignIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Financial Summary</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Overview of revenue, expenses, profit margins, and financial
              trends.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <ShieldIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Warranty Claims</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Analysis of warranty claims by product, issue type, and resolution
              status.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <WrenchIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Maintenance Report</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Summary of maintenance requests, repair times, and equipment
              performance.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center mb-3">
              <LineChartIcon size={20} className="text-indigo-600 mr-2" />
              <h3 className="font-medium">Forecasting</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">
              Predictive analysis for sales, inventory requirements, and market
              trends.
            </p>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>;
}
function DollarSignIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="12" y1="1" x2="12" y2="23"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>;
}
function ShoppingCartIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>;
}
function PackageIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>;
}
function UsersIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>;
}
function TruckIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="1" y="3" width="15" height="13"></rect>
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
      <circle cx="5.5" cy="18.5" r="2.5"></circle>
      <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>;
}
function ShieldIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>;
}
function WrenchIcon(props) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
    </svg>;
}