
import React from 'react';
import { DISTRICT_ALERTS } from '../constants';

const AlertsPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Health Alerts & Bulletins</h1>
        <p className="text-slate-500">Real-time health monitoring updates for Solapur District</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
          <div className="text-2xl font-black text-red-600 mb-1">2</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Active High Alerts</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
          <div className="text-2xl font-black text-amber-600 mb-1">5</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Ongoing Programs</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
          <div className="text-2xl font-black text-blue-600 mb-1">84%</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Vaccination Rate</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center">
          <div className="text-2xl font-black text-green-600 mb-1">12</div>
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Active Hospitals</div>
        </div>
      </div>

      <div className="space-y-4">
        {DISTRICT_ALERTS.map((alert) => (
          <div key={alert.id} className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 hover:shadow-md transition-all">
            <div className={`
              w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center text-2xl
              ${alert.severity === 'High' ? 'bg-red-50 text-red-600' : 
                alert.severity === 'Medium' ? 'bg-amber-50 text-amber-600' : 
                'bg-blue-50 text-blue-600'}
            `}>
              <i className={`fas ${alert.severity === 'High' ? 'fa-biohazard' : alert.severity === 'Medium' ? 'fa-sun' : 'fa-syringe'}`}></i>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-bold text-slate-800">{alert.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    alert.severity === 'High' ? 'bg-red-100 text-red-700' : 
                    alert.severity === 'Medium' ? 'bg-amber-100 text-amber-700' : 
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {alert.severity} Priority
                  </span>
                </div>
                <span className="text-sm font-medium text-slate-400">{alert.date}</span>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">{alert.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                <div className="flex items-center text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                  <i className="fas fa-location-dot mr-2"></i>
                  {alert.area}
                </div>
                <button className="text-slate-500 hover:text-blue-600 transition-colors">
                  <i className="fas fa-share-nodes mr-2"></i>
                  Share Update
                </button>
                <button className="text-slate-500 hover:text-blue-600 transition-colors">
                  <i className="fas fa-circle-info mr-2"></i>
                  Read Guidelines
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPage;
