
import React from 'react';
import { useAuth } from '../App';
import { Link } from 'react-router-dom';
import { DISTRICT_ALERTS } from '../constants';
import Typewriter from '../components/Typewriter';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const latestAlert = DISTRICT_ALERTS[0];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Suprabhat"; // Morning in Marathi/Hindi influence
    if (hour < 17) return "Shubh Dupar";
    return "Shubh Sandhya";
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Hero Welcome Section */}
      <section className="relative rounded-[3rem] p-10 md:p-16 bg-gradient-to-br from-slate-900 to-indigo-950 text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-indigo-500/10 rounded-full blur-[100px] -mr-[10%]"></div>
        <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[80px] -ml-[5%]"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-widest">{getGreeting()}, {user?.name.split(' ')[0]}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-[1.1]">
              <Typewriter text="How's your health journey going?" speed={60} />
            </h1>
            
            <p className="text-indigo-100/70 text-xl font-medium leading-relaxed max-w-lg mb-10">
              Your health vault is up to date. You have 0 pending prescriptions and 1 upcoming visit in {user?.location}.
            </p>
            
            <div className="flex flex-wrap gap-5">
              <Link to="/patient/appointments" className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black shadow-xl shadow-white/10 hover:bg-indigo-50 transition-all flex items-center gap-3">
                <i className="fas fa-calendar-check"></i>
                Book a Consultation
              </Link>
              <Link to="/patient/records" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-black hover:bg-white/20 transition-all flex items-center gap-3">
                <i className="fas fa-folder-open"></i>
                View My Vault
              </Link>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-end">
            <div className="w-64 h-64 bg-indigo-500/20 rounded-[4rem] rotate-12 flex items-center justify-center border border-white/10 animate-float">
               <div className="w-48 h-48 bg-white/10 rounded-[3rem] -rotate-6 flex items-center justify-center backdrop-blur-xl border border-white/20">
                  <i className="fas fa-staff-snake text-6xl text-white opacity-80"></i>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Stats Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recent Vitals</h2>
            <button className="text-indigo-600 font-bold text-sm hover:underline">Update Now</button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'BP', val: '120/80', unit: 'mmHg', color: 'indigo', icon: 'fa-droplet' },
              { label: 'Heart', val: '72', unit: 'BPM', color: 'rose', icon: 'fa-heart' },
              { label: 'SpO2', val: '98', unit: '%', color: 'emerald', icon: 'fa-lungs' },
              { label: 'Temp', val: '98.6', unit: '°F', color: 'amber', icon: 'fa-thermometer' },
            ].map((stat, i) => (
              <div key={i} className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-2">
                <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <i className={`fas ${stat.icon}`}></i>
                </div>
                <p className="text-3xl font-black text-slate-900 mb-1">{stat.val}</p>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-[10px] font-bold text-slate-300">{stat.unit}</p>
                </div>
              </div>
            ))}
          </div>

          {/* District Watch */}
          <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-rose-100 transition-colors"></div>
            <div className="flex items-start justify-between mb-8 relative z-10">
               <div>
                 <h3 className="text-2xl font-black text-slate-900 mb-2">Community Safety</h3>
                 <p className="text-slate-500 font-medium italic">Latest updates from District Health Authority</p>
               </div>
               <div className={`px-4 py-2 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] ${latestAlert.severity === 'High' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                 {latestAlert.severity} Alert
               </div>
            </div>
            
            <div className="flex gap-6 items-center relative z-10">
               <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-2xl text-slate-400 shrink-0 border border-slate-100">
                 <i className="fas fa-triangle-exclamation"></i>
               </div>
               <div>
                 <h4 className="font-black text-lg text-slate-800 mb-1">{latestAlert.title}</h4>
                 <p className="text-slate-600 line-clamp-2 mb-4 leading-relaxed">{latestAlert.description}</p>
                 <div className="flex items-center gap-4">
                   <span className="text-xs font-bold text-slate-400"><i className="fas fa-location-dot mr-1.5 text-indigo-400"></i> {latestAlert.area}</span>
                   <button className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">Read Guidelines</button>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Sidebar Support */}
        <div className="space-y-10">
           <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
             <h3 className="text-xl font-black mb-6">Medical Support</h3>
             <div className="space-y-4">
               {[
                 { label: 'Emergency Help', desc: 'Dial 108', icon: 'fa-phone', color: 'white/10' },
                 { label: 'Nearest Doctor', desc: 'Civil Hospital', icon: 'fa-user-md', color: 'white/10' },
                 { label: 'Blood Finder', desc: 'SMC Blood Bank', icon: 'fa-droplet', color: 'white/10' },
               ].map((item, i) => (
                 <button key={i} className="w-full bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md rounded-[1.5rem] p-5 text-left transition-all flex items-center gap-4 group">
                   <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
                     <i className={`fas ${item.icon}`}></i>
                   </div>
                   <div>
                     <p className="font-black text-sm">{item.label}</p>
                     <p className="text-xs text-indigo-100/60 font-medium">{item.desc}</p>
                   </div>
                 </button>
               ))}
             </div>
           </div>

           <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
             <h3 className="text-xl font-black text-slate-900 mb-8">District Insights</h3>
             <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                <p className="text-sm italic text-slate-500 leading-relaxed mb-6">
                  "Stay hydrated! Today's temperature in Solapur is reaching 42°C. Avoid direct sunlight between 12 PM - 4 PM."
                </p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-indigo-200">
                     SMC
                   </div>
                   <div>
                     <p className="text-xs font-black text-slate-900">Health Desk</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SMC Solapur</p>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default PatientDashboard;
