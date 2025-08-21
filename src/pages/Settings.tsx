import React, { useState } from 'react';
import { UserIcon, BellIcon, ShieldIcon, GlobeIcon, PaletteIcon, ServerIcon, SaveIcon, KeyIcon, MailIcon, CreditCardIcon } from 'lucide-react';
export function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">System Settings</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 bg-white rounded-lg shadow p-4">
          <nav className="space-y-1">
            <button onClick={() => setActiveTab('general')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'general' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <ServerIcon size={18} className={`mr-3 ${activeTab === 'general' ? 'text-indigo-500' : 'text-gray-400'}`} />
              General Settings
            </button>
            <button onClick={() => setActiveTab('user')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'user' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <UserIcon size={18} className={`mr-3 ${activeTab === 'user' ? 'text-indigo-500' : 'text-gray-400'}`} />
              User Profile
            </button>
            <button onClick={() => setActiveTab('notifications')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'notifications' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <BellIcon size={18} className={`mr-3 ${activeTab === 'notifications' ? 'text-indigo-500' : 'text-gray-400'}`} />
              Notifications
            </button>
            <button onClick={() => setActiveTab('security')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'security' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <ShieldIcon size={18} className={`mr-3 ${activeTab === 'security' ? 'text-indigo-500' : 'text-gray-400'}`} />
              Security
            </button>
            <button onClick={() => setActiveTab('appearance')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'appearance' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <PaletteIcon size={18} className={`mr-3 ${activeTab === 'appearance' ? 'text-indigo-500' : 'text-gray-400'}`} />
              Appearance
            </button>
            <button onClick={() => setActiveTab('billing')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'billing' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <CreditCardIcon size={18} className={`mr-3 ${activeTab === 'billing' ? 'text-indigo-500' : 'text-gray-400'}`} />
              Billing
            </button>
            <button onClick={() => setActiveTab('localization')} className={`flex items-center w-full px-3 py-2 text-sm rounded-md ${activeTab === 'localization' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50'}`}>
              <GlobeIcon size={18} className={`mr-3 ${activeTab === 'localization' ? 'text-indigo-500' : 'text-gray-400'}`} />
              Localization
            </button>
          </nav>
        </div>
        <div className="md:col-span-3 bg-white rounded-lg shadow">
          {activeTab === 'general' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">General Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="ElectroParts Inc." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Email
                  </label>
                  <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="info@electroparts.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Support Phone
                  </label>
                  <input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="+1 (555) 123-4567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Address
                  </label>
                  <textarea rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="123 Business Avenue, Suite 200, Industry City, CA 90210" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tax ID / VAT Number
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="US123456789" />
                </div>
                <div className="flex items-center justify-end">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 mr-3">
                    Cancel
                  </button>
                  <button className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700">
                    <SaveIcon size={18} className="mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>}
          {activeTab === 'user' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">User Profile</h2>
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-bold mr-4">
                  JD
                </div>
                <div>
                  <button className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-md text-sm hover:bg-indigo-200">
                    Change Avatar
                  </button>
                  <p className="text-xs text-gray-500 mt-1">
                    JPG, GIF or PNG. 1MB max.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="john.doe@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="+1 (555) 987-6543" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Job Title
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="Inventory Manager" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" defaultValue="Operations" />
                </div>
              </div>
              <div className="mt-6 flex items-center justify-end">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 mr-3">
                  Cancel
                </button>
                <button className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700">
                  <SaveIcon size={18} className="mr-2" />
                  Save Changes
                </button>
              </div>
            </div>}
          {activeTab === 'notifications' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">
                Notification Preferences
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-md font-medium mb-3">
                    Email Notifications
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Order Updates</p>
                        <p className="text-xs text-gray-500">
                          Receive notifications when order status changes
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Inventory Alerts</p>
                        <p className="text-xs text-gray-500">
                          Get notified when items are low in stock
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Supplier Updates</p>
                        <p className="text-xs text-gray-500">
                          Receive notifications about supplier activity
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Warranty Claims</p>
                        <p className="text-xs text-gray-500">
                          Get notified about new warranty claims
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-md font-medium mb-3">
                    System Notifications
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Dashboard Alerts</p>
                        <p className="text-xs text-gray-500">
                          Show alerts on dashboard
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">
                          Browser Notifications
                        </p>
                        <p className="text-xs text-gray-500">
                          Enable browser push notifications
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">
                          Maintenance Reminders
                        </p>
                        <p className="text-xs text-gray-500">
                          Show reminders for scheduled maintenance
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 mr-3">
                    Cancel
                  </button>
                  <button className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700">
                    <SaveIcon size={18} className="mr-2" />
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>}
          {activeTab === 'security' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">Security Settings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-medium mb-3">Change Password</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Current Password
                      </label>
                      <div className="relative">
                        <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="••••••••" />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <KeyIcon size={18} className="text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        New Password
                      </label>
                      <div className="relative">
                        <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="••••••••" />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <KeyIcon size={18} className="text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Confirm New Password
                      </label>
                      <div className="relative">
                        <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="••••••••" />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <KeyIcon size={18} className="text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <div className="pt-2">
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm text-sm font-medium hover:bg-indigo-700">
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-md font-medium mb-3">
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    Add an extra layer of security to your account
                  </p>
                  <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Enable 2FA</p>
                      <p className="text-xs text-gray-500">
                        Secure your account with two-factor authentication
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-md font-medium mb-3">Login Sessions</h3>
                  <p className="text-sm text-gray-500 mb-3">
                    Manage your active sessions
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Chrome on Windows</p>
                        <p className="text-xs text-gray-500">
                          Current session • Last active: Just now
                        </p>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        Current
                      </span>
                    </div>
                    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">Safari on iPhone</p>
                        <p className="text-xs text-gray-500">
                          Last active: 2 days ago
                        </p>
                      </div>
                      <button className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200">
                        Revoke
                      </button>
                    </div>
                    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">
                          Firefox on MacBook
                        </p>
                        <p className="text-xs text-gray-500">
                          Last active: 5 days ago
                        </p>
                      </div>
                      <button className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200">
                        Revoke
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>}
          {activeTab === 'appearance' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">Appearance Settings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-medium mb-3">Theme</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="border border-indigo-500 rounded-lg p-3 bg-white">
                      <div className="h-20 bg-white border border-gray-200 rounded mb-2"></div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Light</span>
                        <div className="w-4 h-4 rounded-full bg-indigo-500"></div>
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3 bg-white">
                      <div className="h-20 bg-gray-800 rounded mb-2"></div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Dark</span>
                        <div className="w-4 h-4 rounded-full bg-gray-200"></div>
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-3 bg-white">
                      <div className="h-20 bg-gradient-to-b from-white to-gray-800 rounded mb-2"></div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">System</span>
                        <div className="w-4 h-4 rounded-full bg-gray-200"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-md font-medium mb-3">Color Scheme</h3>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="text-center">
                      <div className="w-full h-10 bg-indigo-600 rounded-md mb-2 ring-2 ring-indigo-600 ring-offset-2"></div>
                      <span className="text-xs">Indigo (Default)</span>
                    </div>
                    <div className="text-center">
                      <div className="w-full h-10 bg-blue-600 rounded-md mb-2"></div>
                      <span className="text-xs">Blue</span>
                    </div>
                    <div className="text-center">
                      <div className="w-full h-10 bg-green-600 rounded-md mb-2"></div>
                      <span className="text-xs">Green</span>
                    </div>
                    <div className="text-center">
                      <div className="w-full h-10 bg-purple-600 rounded-md mb-2"></div>
                      <span className="text-xs">Purple</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-md font-medium mb-3">Layout</h3>
                  <div className="flex space-x-4">
                    <div className="flex items-center">
                      <input id="layout-default" name="layout" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" defaultChecked />
                      <label htmlFor="layout-default" className="ml-2 block text-sm text-gray-700">
                        Default
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input id="layout-compact" name="layout" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                      <label htmlFor="layout-compact" className="ml-2 block text-sm text-gray-700">
                        Compact
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input id="layout-expanded" name="layout" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                      <label htmlFor="layout-expanded" className="ml-2 block text-sm text-gray-700">
                        Expanded
                      </label>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 mr-3">
                    Reset to Default
                  </button>
                  <button className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700">
                    <SaveIcon size={18} className="mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>}
          {activeTab === 'billing' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">
                Billing & Subscription
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-md font-medium">
                      Current Plan: Professional
                    </h3>
                    <p className="text-sm text-gray-500">
                      Your plan renews on June 15, 2023
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    Active
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                  <div className="text-sm">
                    <p>
                      <span className="font-medium">$49.99</span> / month
                    </p>
                    <p className="text-gray-500">
                      Includes unlimited users and 25GB storage
                    </p>
                  </div>
                  <div>
                    <button className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-md text-sm hover:bg-indigo-200 mr-2">
                      Change Plan
                    </button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
              <h3 className="text-md font-medium mb-3">Payment Method</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-md mr-3">
                      <CreditCardIcon size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Visa ending in 4242</p>
                      <p className="text-xs text-gray-500">Expires 12/2024</p>
                    </div>
                  </div>
                  <div>
                    <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
              <h3 className="text-md font-medium mb-3">Billing History</h3>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Invoice
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 15, 2023
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        Professional Plan - Monthly
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        $49.99
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600">
                        Download
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Apr 15, 2023
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        Professional Plan - Monthly
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        $49.99
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600">
                        Download
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Mar 15, 2023
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        Professional Plan - Monthly
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        $49.99
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600">
                        Download
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>}
          {activeTab === 'localization' && <div className="p-6">
              <h2 className="text-lg font-medium mb-4">
                Localization Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Language
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="en-US">English (US)</option>
                    <option value="en-GB">English (UK)</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="zh">Chinese (Simplified)</option>
                    <option value="ja">Japanese</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Zone
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="UTC-8">
                      (UTC-8:00) Pacific Time (US & Canada)
                    </option>
                    <option value="UTC-7">
                      (UTC-7:00) Mountain Time (US & Canada)
                    </option>
                    <option value="UTC-6">
                      (UTC-6:00) Central Time (US & Canada)
                    </option>
                    <option value="UTC-5">
                      (UTC-5:00) Eastern Time (US & Canada)
                    </option>
                    <option value="UTC-4">
                      (UTC-4:00) Atlantic Time (Canada)
                    </option>
                    <option value="UTC+0">
                      (UTC+0:00) London, Edinburgh, Dublin
                    </option>
                    <option value="UTC+1">
                      (UTC+1:00) Paris, Berlin, Rome, Madrid
                    </option>
                    <option value="UTC+8">
                      (UTC+8:00) Beijing, Hong Kong, Singapore
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date Format
                  </label>
                  <div className="flex space-x-4">
                    <div className="flex items-center">
                      <input id="date-mdy" name="date-format" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" defaultChecked />
                      <label htmlFor="date-mdy" className="ml-2 block text-sm text-gray-700">
                        MM/DD/YYYY
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input id="date-dmy" name="date-format" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                      <label htmlFor="date-dmy" className="ml-2 block text-sm text-gray-700">
                        DD/MM/YYYY
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input id="date-ymd" name="date-format" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                      <label htmlFor="date-ymd" className="ml-2 block text-sm text-gray-700">
                        YYYY-MM-DD
                      </label>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Currency
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="USD">US Dollar ($)</option>
                    <option value="EUR">Euro (€)</option>
                    <option value="GBP">British Pound (£)</option>
                    <option value="JPY">Japanese Yen (¥)</option>
                    <option value="CAD">Canadian Dollar (C$)</option>
                    <option value="AUD">Australian Dollar (A$)</option>
                    <option value="CNY">Chinese Yuan (¥)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Measurement System
                  </label>
                  <div className="flex space-x-4">
                    <div className="flex items-center">
                      <input id="imperial" name="measurement" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" defaultChecked />
                      <label htmlFor="imperial" className="ml-2 block text-sm text-gray-700">
                        Imperial (inches, pounds)
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input id="metric" name="measurement" type="radio" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                      <label htmlFor="metric" className="ml-2 block text-sm text-gray-700">
                        Metric (cm, kg)
                      </label>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 mr-3">
                    Cancel
                  </button>
                  <button className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700">
                    <SaveIcon size={18} className="mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>}
        </div>
      </div>
    </div>;
}