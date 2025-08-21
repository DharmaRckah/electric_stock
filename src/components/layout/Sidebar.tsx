import React from 'react';
import { LayoutDashboardIcon, PackageIcon, ShoppingCartIcon, ClipboardListIcon, UsersIcon, TruckIcon, WrenchIcon, ShieldIcon, CalendarIcon, BarChartIcon, FileTextIcon, UserIcon, SettingsIcon, LogOutIcon } from 'lucide-react';
export function Sidebar({
  currentPage,
  setCurrentPage
}) {
  const navItems = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboardIcon size={20} />
  }, {
    id: 'inventory',
    label: 'Inventory Management',
    icon: <PackageIcon size={20} />
  }, {
    id: 'sales',
    label: 'Sales & Orders',
    icon: <ShoppingCartIcon size={20} />
  }, {
    id: 'purchase',
    label: 'Purchase Orders',
    icon: <ClipboardListIcon size={20} />
  }, {
    id: 'suppliers',
    label: 'Suppliers & Vendors',
    icon: <UsersIcon size={20} />
  }, {
    id: 'logistics',
    label: 'Logistics & Shipping',
    icon: <TruckIcon size={20} />
  }, {
    id: 'maintenance',
    label: 'Maintenance Requests',
    icon: <WrenchIcon size={20} />
  }, {
    id: 'warranty',
    label: 'Warranty Claims',
    icon: <ShieldIcon size={20} />
  }, {
    id: 'calendar',
    label: 'Calendar & Schedule',
    icon: <CalendarIcon size={20} />
  }, {
    id: 'reports',
    label: 'Analytics & Reports',
    icon: <BarChartIcon size={20} />
  }, {
    id: 'documents',
    label: 'Documents & Manuals',
    icon: <FileTextIcon size={20} />
  }, {
    id: 'users',
    label: 'User Management',
    icon: <UserIcon size={20} />
  }, {
    id: 'settings',
    label: 'System Settings',
    icon: <SettingsIcon size={20} />
  }];
  return <aside className="w-64 h-screen bg-white border-r border-gray-200 flex-shrink-0 overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold flex items-center text-indigo-600">
          <div className="mr-2 bg-indigo-600 text-white p-1 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
          </div>
          ElectroParts
        </h1>
      </div>
      <nav className="p-2">
        <ul>
          {navItems.map(item => <li key={item.id}>
              <button onClick={() => setCurrentPage(item.id)} className={`flex items-center w-full p-3 rounded-lg text-left mb-1 transition-colors ${currentPage === item.id ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100 text-gray-700'}`}>
                <span className="mr-3 text-gray-500">{item.icon}</span>
                {item.label}
              </button>
            </li>)}
          <li>
            <button className="flex items-center w-full p-3 rounded-lg text-left mb-1 transition-colors hover:bg-gray-100 text-gray-700 mt-4 border-t border-gray-200 pt-4">
              <span className="mr-3 text-gray-500">
                <LogOutIcon size={20} />
              </span>
              Sign out
            </button>
          </li>
        </ul>
      </nav>
    </aside>;
}