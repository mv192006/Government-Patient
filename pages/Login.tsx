
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import Typewriter from '../components/Typewriter';

const Login: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    login(name, email);
    navigate('/patient');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F1F5F9] px-4 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px]"></div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-0 glass-card rounded-[3rem] shadow-2xl overflow-hidden border border-white relative z-10">
        {/* Left Side: Branding/Visual */}
        <div className="hidden lg:flex flex-col justify-center p-16 bg-gradient-to-br from-indigo-600 to-blue-700 text-white relative">
          <div className="absolute top-12 left-12">
             <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
               <i className="fas fa-heart-pulse text-2xl"></i>
             </div>
          </div>
          
          <h2 className="text-5xl font-extrabold leading-tight mb-6">
            Your Health, <br/>
            <span className="text-blue-200">Simplified.</span>
          </h2>
          <p className="text-blue-100 text-lg leading-relaxed mb-12">
            The Digital Health Gateway for Solapur District. Access your records, book visits, and stay informed with ease.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <i className="fas fa-shield-halved text-blue-200"></i>
              </div>
              <div>
                <p className="font-bold">Secure Records</p>
                <p className="text-sm text-blue-100/60">Your private medical vault</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <i className="fas fa-bolt text-blue-200"></i>
              </div>
              <div>
                <p className="font-bold">Smart Alerts</p>
                <p className="text-sm text-blue-100/60">Live district health updates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-16 bg-white flex flex-col justify-center">
          <div className="mb-10">
            <h1 className="text-3xl font-black text-slate-900 mb-2">
              <Typewriter text="Namaste, Solapur!" speed={100} />
            </h1>
            <p className="text-slate-500 font-medium">Please sign in to your Patient Portal.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Patil"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-slate-900 font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Mobile or Email</label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your ID"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-slate-900 font-semibold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-black text-white font-bold py-5 rounded-2xl shadow-xl shadow-slate-200 transition-all transform hover:-translate-y-1 active:scale-[0.98] mt-4 flex items-center justify-center gap-3"
            >
              Access My Portal
              <i className="fas fa-arrow-right-long text-xs"></i>
            </button>
          </form>

          <div className="mt-12 flex items-center justify-center gap-8">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" className="h-10 opacity-40 grayscale" alt="India Emblem" />
             <div className="h-10 w-[1px] bg-slate-200"></div>
             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-tight">
               Official District <br/> Health Portal
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
