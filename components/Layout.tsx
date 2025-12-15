import React from 'react';
import { Truck, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-blue-600 p-2 rounded-lg text-white group-hover:bg-blue-700 transition-colors">
                <Truck size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">VT Transport</span>
            </Link>
          </div>

          <nav className="flex items-center gap-6">
            <Link 
              to="/" 
              className={`text-sm font-medium hover:text-blue-600 transition-colors ${isHome ? 'text-blue-600' : 'text-slate-600'}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/bookings" 
              className={`text-sm font-medium hover:text-blue-600 transition-colors ${location.pathname === '/bookings' ? 'text-blue-600' : 'text-slate-600'}`}
            >
              Bookings
            </Link>
            <Link 
              to="/admin" 
              className={`text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-1 ${location.pathname === '/admin' ? 'text-blue-600' : 'text-slate-600'}`}
            >
              <Settings size={16} /> Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; 2024 VT Transport. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;