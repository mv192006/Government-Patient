
import React from 'react';
import { useAuth } from '../App';
import { DISTRICT_STATS, DISTRICT_ALERTS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Doctor Dashboard</h1>
          <div className="flex items-center space-x-3 mt-1">
            <span className="text-blue-600 font-bold">{user?.specialization}</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500">{user?.assignedHospital}</span>
          </div>
        </div>
        <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="px-4 py-2 bg-green-50 rounded-xl">
            <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Daily Goal</p>
            <p className="text-lg font-black text-green-700">12 / 20</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl">
            <i className="fas fa-stethoscope"></i>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Today\'s Patients', val: '14', icon: 'fa-user-group', color: 'blue' },
          { label: 'Critical Cases', val: '03', icon: 'fa-heart-pulse', color: 'red' },
          { label: 'Pending Reports', val: '08', icon: 'fa-file-signature', color: 'amber' },
          { label: 'Wait Time (Avg)', val: '15m', icon: 'fa-hourglass-half', color: 'teal' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl bg-${stat.color}-50 text-${stat.color}-600 flex items-center justify-center`}>
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Live Status</span>
            </div>
            <p className="text-2xl font-black text-slate-800">{stat.val}</p>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* District Health Trends */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-slate-800">District Health Trends</h2>
              <p className="text-sm text-slate-500">Case breakdown by disease in Solapur District</p>
            </div>
            <select className="bg-slate-50 border-none text-xs font-bold p-2 rounded-lg outline-none">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DISTRICT_STATS} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="cases" radius={[6, 6, 0, 0]} barSize={40}>
                  {DISTRICT_STATS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Latest District Alerts */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Recent Alerts</h2>
          <div className="space-y-6">
            {DISTRICT_ALERTS.slice(0, 3).map((alert) => (
              <div key={alert.id} className="relative pl-6 border-l-2 border-slate-100">
                <div className={`absolute -left-[5px] top-0 w-2 h-2 rounded-full ${
                  alert.severity === 'High' ? 'bg-red-500' : 'bg-amber-500'
                }`}></div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{alert.date}</p>
                <h4 className="font-bold text-slate-800 text-sm mb-1">{alert.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{alert.description}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-slate-50 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-colors text-sm">
            View All District Alerts
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
