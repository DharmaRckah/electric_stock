import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { Inventory } from './pages/Inventory';
import { Sales } from './pages/Sales';
import { Purchase } from './pages/Purchase';
import { Suppliers } from './pages/Suppliers';
import { Logistics } from './pages/Logistics';
import { Maintenance } from './pages/Maintenance';
import { Warranty } from './pages/Warranty';
import { Calendar } from './pages/Calendar';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
export function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Set to true for demo purposes
  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  // Handle login
  const handleLogin = credentials => {
    // In a real app, this would validate against an API
    if (credentials.email && credentials.password) {
      setIsLoggedIn(true);
    }
  };
  // Render login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />;
  }
  // Render appropriate page based on navigation
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'inventory':
        return <Inventory />;
      case 'sales':
        return <Sales />;
      case 'purchase':
        return <Purchase />;
      case 'suppliers':
        return <Suppliers />;
      case 'logistics':
        return <Logistics />;
      case 'maintenance':
        return <Maintenance />;
      case 'warranty':
        return <Warranty />;
      case 'calendar':
        return <Calendar />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };
  return <div className="flex h-screen w-full bg-gray-50 text-gray-900">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode} setIsLoggedIn={setIsLoggedIn} />
        <main className="flex-1 overflow-y-auto p-6">{renderPage()}</main>
      </div>
    </div>;
}