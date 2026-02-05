
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import HealthAssistant from './HealthAssistant';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Overview', path: '/patient', icon: 'fa-house-chimney-window' },
    { label: 'Visits', path: '/patient/appointments', icon: 'fa-calendar-day' },
    { label: 'My Vault', path: '/patient/records', icon: 'fa-shield-heart' },
    { label: 'Alerts', path: '/patient/alerts', icon: 'fa-bullhorn' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F8FAFC]">
      <HealthAssistant />
      
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between p-5 bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
            <i className="fas fa-heart-pulse"></i>
          </div>
          <span className="font-extrabold text-slate-900 tracking-tight">Solapur Health</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600">
          <i className={`fas ${isSidebarOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-lg`}></i>
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-white border-r transform transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
        md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center p-2 mb-10">
            <div className="bg-indigo-600 p-3 rounded-2xl text-white mr-4 shadow-xl shadow-indigo-100">
              <i className="fas fa-hand-holding-medical text-xl"></i>
            </div>
            <div>
              <h1 className="font-black text-slate-900 text-lg leading-tight tracking-tight">SDHMS</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Solapur District</p>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-4 ml-4">Main Menu</p>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group
                    ${isActive 
                      ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-200 translate-x-1' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'}
                  `}
                >
                  <i className={`fas ${item.icon} text-sm ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'} transition-colors`}></i>
                  <span className="font-bold text-sm">{item.label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-glow"></div>}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto">
            <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
              <div className="flex items-center space-x-4 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-black text-lg">
                    {user?.name[0]?.toUpperCase() || 'P'}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-white rounded-full"></div>
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-black text-slate-900 truncate">{user?.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">PATIENT PORTAL</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-3 py-3.5 px-4 bg-white border border-slate-200 text-slate-600 rounded-2xl hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all text-xs font-black uppercase tracking-widest group"
              >
                <i className="fas fa-arrow-right-from-bracket group-hover:-translate-x-1 transition-transform"></i>
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden relative">
        <div className="p-6 md:p-12 max-w-7xl mx-auto min-h-full">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Layout;
