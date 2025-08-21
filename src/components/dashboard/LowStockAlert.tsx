import React from 'react';
export function LowStockAlert() {
  // Mock data for low stock items
  const lowStockItems = [{
    id: 1,
    name: 'LCD Screen - iPhone 12',
    quantity: 2,
    threshold: 5
  }, {
    id: 2,
    name: 'Battery - Samsung S21',
    quantity: 3,
    threshold: 10
  }, {
    id: 3,
    name: 'Charging Port - Pixel 6',
    quantity: 1,
    threshold: 5
  }];
  return <div className="space-y-3">
      {lowStockItems.map(item => <div key={item.id} className="flex justify-between items-center p-2 rounded-lg bg-orange-50 dark:bg-gray-700">
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-sm text-orange-600 dark:text-orange-300">
              {item.quantity} left (min: {item.threshold})
            </p>
          </div>
          <button className="text-xs px-2 py-1 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded">
            Restock
          </button>
        </div>)}
      <button className="w-full mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline">
        View all low stock items
      </button>
    </div>;
}