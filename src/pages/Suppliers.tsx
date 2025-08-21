import React, { useState } from 'react';
import { PlusIcon, SearchIcon, FilterIcon, MapPinIcon, PhoneIcon, MailIcon, ArrowUpDownIcon } from 'lucide-react';
export function Suppliers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  // Mock data for suppliers
  const suppliers = [{
    id: 1,
    name: 'Electro Motors Ltd.',
    category: 'Motors & Pumps',
    contact: 'John Anderson',
    email: 'j.anderson@electromotor.com',
    phone: '+1 (555) 123-4567',
    location: 'Chicago, IL',
    status: 'Active',
    rating: 4.8
  }, {
    id: 2,
    name: 'Wire & Cable Co.',
    category: 'Wires & Cables',
    contact: 'Sarah Miller',
    email: 'sarah@wirecable.com',
    phone: '+1 (555) 234-5678',
    location: 'Boston, MA',
    status: 'Active',
    rating: 4.5
  }, {
    id: 3,
    name: 'PowerTech Solutions',
    category: 'Power Supplies',
    contact: 'Michael Chen',
    email: 'm.chen@powertech.com',
    phone: '+1 (555) 345-6789',
    location: 'San Jose, CA',
    status: 'Active',
    rating: 4.9
  }, {
    id: 4,
    name: 'AquaPump Systems',
    category: 'Motors & Pumps',
    contact: 'Lisa Wong',
    email: 'l.wong@aquapump.com',
    phone: '+1 (555) 456-7890',
    location: 'Seattle, WA',
    status: 'Inactive',
    rating: 3.7
  }, {
    id: 5,
    name: 'Industrial Supplies Co.',
    category: 'General Supplies',
    contact: 'Robert Johnson',
    email: 'robert@indsupplies.com',
    phone: '+1 (555) 567-8901',
    location: 'Atlanta, GA',
    status: 'Active',
    rating: 4.2
  }, {
    id: 6,
    name: 'BrightLux Lighting',
    category: 'Lighting',
    contact: 'Emma Davis',
    email: 'emma@brightlux.com',
    phone: '+1 (555) 678-9012',
    location: 'Denver, CO',
    status: 'Active',
    rating: 4.6
  }, {
    id: 7,
    name: 'SafeCircuit Protection',
    category: 'Circuit Protection',
    contact: 'David Wilson',
    email: 'd.wilson@safecircuit.com',
    phone: '+1 (555) 789-0123',
    location: 'Phoenix, AZ',
    status: 'Active',
    rating: 4.4
  }, {
    id: 8,
    name: 'TempMaster Controls',
    category: 'Control Systems',
    contact: 'Jennifer Lee',
    email: 'j.lee@tempmaster.com',
    phone: '+1 (555) 890-1234',
    location: 'Austin, TX',
    status: 'Inactive',
    rating: 3.9
  }];
  // Get all unique categories for filter dropdown
  const categories = ['all', ...new Set(suppliers.map(supplier => supplier.category))];
  // Filter suppliers based on search term and category
  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) || supplier.contact.toLowerCase().includes(searchTerm.toLowerCase()) || supplier.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || supplier.category === filterCategory;
    return matchesSearch && matchesCategory;
  });
  // Render star rating
  const renderRating = rating => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    return <div className="flex">
        {[...Array(fullStars)].map((_, i) => <svg key={`full-${i}`} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>)}
        {hasHalfStar && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>}
        {[...Array(emptyStars)].map((_, i) => <svg key={`empty-${i}`} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>)}
        <span className="ml-1 text-sm text-gray-500">{rating.toFixed(1)}</span>
      </div>;
  };
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Suppliers & Vendors</h1>
        <button className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
          <PlusIcon size={18} className="mr-1" />
          Add New Supplier
        </button>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon size={18} className="text-gray-400" />
          </div>
          <input type="text" placeholder="Search suppliers by name, contact, or location..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
        <div className="flex items-center">
          <FilterIcon size={18} className="mr-2 text-gray-500" />
          <select className="border border-gray-300 rounded-lg px-3 py-2" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
            {categories.map(category => <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSuppliers.map(supplier => <div key={supplier.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-5 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium">{supplier.name}</h3>
                  <p className="text-sm text-gray-500">{supplier.category}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${supplier.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {supplier.status}
                </span>
              </div>
              <div className="mt-2">{renderRating(supplier.rating)}</div>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center">
                <div className="w-6 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium">Contact Person</div>
                  <div className="text-sm text-gray-500">
                    {supplier.contact}
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-6 flex-shrink-0">
                  <MailIcon size={18} className="text-gray-500" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium">Email</div>
                  <div className="text-sm text-indigo-600">
                    {supplier.email}
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-6 flex-shrink-0">
                  <PhoneIcon size={18} className="text-gray-500" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium">Phone</div>
                  <div className="text-sm text-gray-500">{supplier.phone}</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-6 flex-shrink-0">
                  <MapPinIcon size={18} className="text-gray-500" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium">Location</div>
                  <div className="text-sm text-gray-500">
                    {supplier.location}
                  </div>
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
              <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                View Details
              </button>
              <div className="flex space-x-2">
                <button className="p-1 text-gray-500 hover:text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </button>
                <button className="p-1 text-gray-500 hover:text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </button>
                <button className="p-1 text-gray-500 hover:text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>)}
      </div>
      {filteredSuppliers.length === 0 && <div className="text-center py-8 text-gray-500 bg-white rounded-lg shadow">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <p className="mt-2">
            No suppliers found matching your search criteria.
          </p>
          <button onClick={() => {
        setSearchTerm('');
        setFilterCategory('all');
      }} className="mt-2 text-indigo-600 hover:text-indigo-800">
            Clear filters
          </button>
        </div>}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium mb-4">Supplier Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Supplier
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    On-Time Delivery
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Quality Score
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Price Competitiveness
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Overall Rating
                    <ArrowUpDownIcon size={14} className="ml-1" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {suppliers.slice(0, 5).map(supplier => <tr key={supplier.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{supplier.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-green-500 h-2.5 rounded-full" style={{
                    width: `${Math.floor(Math.random() * 30) + 70}%`
                  }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-blue-500 h-2.5 rounded-full" style={{
                    width: `${Math.floor(Math.random() * 30) + 70}%`
                  }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-purple-500 h-2.5 rounded-full" style={{
                    width: `${Math.floor(Math.random() * 30) + 70}%`
                  }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {renderRating(supplier.rating)}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}