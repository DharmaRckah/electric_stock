import React, { useState } from 'react';
import { SearchIcon, FilterIcon, TruckIcon, PackageIcon, MapPinIcon, ArrowUpDownIcon, ClockIcon } from 'lucide-react';
export function Logistics() {
  const [activeTab, setActiveTab] = useState('shipments');
  // Mock data for shipments
  const shipments = [{
    id: 'SHP-001',
    orderRef: 'ORD-004',
    customer: 'Emily Wilson',
    destination: 'New York, NY',
    carrier: 'Express Logistics',
    trackingNo: 'EL78945612',
    status: 'In Transit',
    departureDate: '2023-05-20',
    estimatedDelivery: '2023-05-23'
  }, {
    id: 'SHP-002',
    orderRef: 'ORD-007',
    customer: 'Robert Miller',
    destination: 'Los Angeles, CA',
    carrier: 'Fast Freight',
    trackingNo: 'FF45678912',
    status: 'Delivered',
    departureDate: '2023-05-15',
    estimatedDelivery: '2023-05-18'
  }, {
    id: 'SHP-003',
    orderRef: 'ORD-002',
    customer: 'Sarah Johnson',
    destination: 'Chicago, IL',
    carrier: 'Express Logistics',
    trackingNo: 'EL12345678',
    status: 'Processing',
    departureDate: '2023-05-22',
    estimatedDelivery: '2023-05-25'
  }, {
    id: 'SHP-004',
    orderRef: 'ORD-005',
    customer: 'David Brown',
    destination: 'Houston, TX',
    carrier: 'Global Shipping',
    trackingNo: 'GS87654321',
    status: 'In Transit',
    departureDate: '2023-05-19',
    estimatedDelivery: '2023-05-24'
  }, {
    id: 'SHP-005',
    orderRef: 'ORD-003',
    customer: 'Mike Davis',
    destination: 'Miami, FL',
    carrier: 'Fast Freight',
    trackingNo: 'FF98765432',
    status: 'Delivered',
    departureDate: '2023-05-12',
    estimatedDelivery: '2023-05-15'
  }];
  // Mock data for incoming deliveries
  const incomingDeliveries = [{
    id: 'DEL-001',
    poRef: 'PO-002',
    supplier: 'Wire & Cable Co.',
    origin: 'Boston, MA',
    carrier: 'Express Logistics',
    trackingNo: 'EL45612378',
    status: 'In Transit',
    dispatchDate: '2023-05-19',
    estimatedArrival: '2023-05-22'
  }, {
    id: 'DEL-002',
    poRef: 'PO-003',
    supplier: 'PowerTech Solutions',
    origin: 'San Jose, CA',
    carrier: 'Global Shipping',
    trackingNo: 'GS78945612',
    status: 'Scheduled',
    dispatchDate: '2023-05-23',
    estimatedArrival: '2023-05-28'
  }, {
    id: 'DEL-003',
    poRef: 'PO-004',
    supplier: 'AquaPump Systems',
    origin: 'Seattle, WA',
    carrier: 'Fast Freight',
    trackingNo: 'FF36925814',
    status: 'Arrived',
    dispatchDate: '2023-05-14',
    estimatedArrival: '2023-05-18'
  }];
  const getStatusColor = status => {
    switch (status) {
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Delivered':
      case 'Arrived':
        return 'bg-green-100 text-green-800';
      case 'Scheduled':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Logistics & Shipping</h1>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <FilterIcon size={18} className="mr-2 text-gray-500" />
            Filter
          </button>
          <button className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
            Create Shipment
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button className={`py-4 px-6 border-b-2 font-medium ${activeTab === 'shipments' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('shipments')}>
              Outgoing Shipments
            </button>
            <button className={`py-4 px-6 border-b-2 font-medium ${activeTab === 'incoming' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('incoming')}>
              Incoming Deliveries
            </button>
            <button className={`py-4 px-6 border-b-2 font-medium ${activeTab === 'carriers' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`} onClick={() => setActiveTab('carriers')}>
              Carriers & Rates
            </button>
          </div>
        </div>
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder={activeTab === 'shipments' ? 'Search shipments...' : activeTab === 'incoming' ? 'Search incoming deliveries...' : 'Search carriers...'} className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full" />
          </div>
        </div>
        {activeTab === 'shipments' && <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Shipment ID
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Order Ref
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Customer
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Destination
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Carrier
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
                      Est. Delivery
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {shipments.map(shipment => <tr key={shipment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-indigo-600">
                        {shipment.id}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{shipment.orderRef}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium">
                        {shipment.customer}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{shipment.destination}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{shipment.carrier}</div>
                      <div className="text-xs text-gray-500">
                        #{shipment.trackingNo}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(shipment.status)}`}>
                        {shipment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {shipment.estimatedDelivery}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200">
                          Track
                        </button>
                        <button className="px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>}
        {activeTab === 'incoming' && <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Delivery ID
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      PO Ref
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
                      Origin
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      Carrier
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
                      Est. Arrival
                      <ArrowUpDownIcon size={14} className="ml-1" />
                    </div>
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {incomingDeliveries.map(delivery => <tr key={delivery.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-indigo-600">
                        {delivery.id}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{delivery.poRef}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium">
                        {delivery.supplier}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{delivery.origin}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">{delivery.carrier}</div>
                      <div className="text-xs text-gray-500">
                        #{delivery.trackingNo}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(delivery.status)}`}>
                        {delivery.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {delivery.estimatedArrival}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200">
                          Track
                        </button>
                        {delivery.status === 'Arrived' && <button className="px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
                            Receive
                          </button>}
                      </div>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>}
        {activeTab === 'carriers' && <div className="p-6 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              Carrier Management
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Manage shipping carriers and rate contracts
            </p>
          </div>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <TruckIcon size={24} className="text-indigo-600 mr-3" />
            <h3 className="text-lg font-medium">Shipping Overview</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Total Shipments</span>
                <span className="font-medium">12 this month</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{
                width: '100%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">In Transit</span>
                <span className="font-medium">2 shipments</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{
                width: '17%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Delivered</span>
                <span className="font-medium">8 shipments</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '67%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Processing</span>
                <span className="font-medium">2 shipments</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{
                width: '17%'
              }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <PackageIcon size={24} className="text-indigo-600 mr-3" />
            <h3 className="text-lg font-medium">Incoming Deliveries</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Expected This Week</span>
                <span className="font-medium">5 deliveries</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{
                width: '100%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">In Transit</span>
                <span className="font-medium">2 deliveries</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{
                width: '40%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Scheduled</span>
                <span className="font-medium">2 deliveries</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{
                width: '40%'
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Arrived</span>
                <span className="font-medium">1 delivery</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '20%'
              }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <ClockIcon size={24} className="text-indigo-600 mr-3" />
            <h3 className="text-lg font-medium">Upcoming Deliveries</h3>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium">SHP-001</div>
                  <div className="text-xs text-gray-500">Emily Wilson</div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                  In Transit
                </span>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <MapPinIcon size={14} className="mr-1" />
                <span>New York, NY</span>
                <span className="mx-2">•</span>
                <span>Est: May 23, 2023</span>
              </div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium">DEL-002</div>
                  <div className="text-xs text-gray-500">
                    PowerTech Solutions
                  </div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">
                  Scheduled
                </span>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <MapPinIcon size={14} className="mr-1" />
                <span>San Jose, CA</span>
                <span className="mx-2">•</span>
                <span>Est: May 28, 2023</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium">SHP-004</div>
                  <div className="text-xs text-gray-500">David Brown</div>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                  In Transit
                </span>
              </div>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <MapPinIcon size={14} className="mr-1" />
                <span>Houston, TX</span>
                <span className="mx-2">•</span>
                <span>Est: May 24, 2023</span>
              </div>
            </div>
            <button className="w-full mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium">
              View All Deliveries
            </button>
          </div>
        </div>
      </div>
    </div>;
}