import React from 'react';
import { BellIcon, UserIcon, SearchIcon, HelpCircleIcon, SettingsIcon } from 'lucide-react';
export function Header({
  setIsLoggedIn
}) {
  return <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="relative w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon size={18} className="text-gray-400" />
        </div>
        <input type="text" placeholder="Search for parts, orders, suppliers..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full" />
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-gray-100">
          <HelpCircleIcon size={20} className="text-gray-500" />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-100">
          <SettingsIcon size={20} className="text-gray-500" />
        </button>
        <button className="relative p-2 rounded-full hover:bg-gray-100">
          <BellIcon size={20} className="text-gray-500" />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
            1
          </span>
        </button>
        <div className="flex items-center">
          <button className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
              <span>JD</span>
            </div>
            <span>John Doe</span>
          </button>
        </div>
      </div>
    </header>;
}