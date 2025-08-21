import React, { useState } from 'react';
export function Login({
  onLogin,
  darkMode,
  toggleDarkMode
}) {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = e => {
    e.preventDefault();
    onLogin(credentials);
  };
  return <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-center mb-8">
            <h1 className="text-2xl font-bold flex items-center text-indigo-600">
              <div className="mr-2 bg-indigo-600 text-white p-1 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              ElectroParts
            </h1>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                Email
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" id="email" type="email" name="email" placeholder="you@example.com" value={credentials.email} onChange={handleChange} required />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                Password
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" id="password" type="password" name="password" placeholder="******************" value={credentials.password} onChange={handleChange} required />
            </div>
            <div className="flex items-center justify-between">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                Sign In
              </button>
              <button type="button" onClick={toggleDarkMode} className="text-gray-600 hover:text-gray-800">
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>;
}