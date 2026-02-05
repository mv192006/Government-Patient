
import React, { useState, useMemo } from 'react';

const PatientsList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);
  const [viewType, setViewType] = useState<'records' | 'message' | null>(null);

  const patients = useMemo(() => [
    { id: '1', name: 'Rahul Mehta', age: 45, gender: 'Male', lastVisit: '2026-05-10', condition: 'Hypertension' },
    { id: '2', name: 'Anita Sharma', age: 32, gender: 'Female', lastVisit: '2026-05-15', condition: 'Follow-up' },
    { id: '3', name: 'Sanjay Pawar', age: 60, gender: 'Male', lastVisit: '2026-05-02', condition: 'Diabetes' },
    { id: '4', name: 'Meena Kadam', age: 28, gender: 'Female', lastVisit: '2026-05-18', condition: 'Acute Fever' },
  ], []);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAction = (patient: any, type: 'records' | 'message') => {
    setSelectedPatient(patient);
    setViewType(type);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Community Health</h1>
          <p className="text-slate-500 font-medium">Manage and monitor patients under your care</p>
        </div>
        <div className="relative group">
          <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"></i>
          <input 
            type="text" 
            placeholder="Search by name or condition..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 w-full md:w-80 shadow-sm transition-all font-medium"
          />
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Patient Name</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Demographics</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Last Visit</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Primary Condition</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-medium italic">
                    No patients found matching your search.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 font-black border-2 border-white shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                          {p.name[0]}
                        </div>
                        <span className="text-sm font-black text-slate-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-xs font-bold text-slate-500">{p.age}y <span className="text-slate-300">/</span> {p.gender}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-black text-slate-600">{p.lastVisit}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-indigo-100/50">
                        {p.condition}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex justify-center space-x-3">
                        <button 
                          onClick={() => handleAction(p, 'records')}
                          className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                          title="View Records"
                        >
                          <i className="fas fa-folder-open text-xs"></i>
                        </button>
                        <button 
                          onClick={() => handleAction(p, 'message')}
                          className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                          title="Message Patient"
                        >
                          <i className="fas fa-comment-medical text-xs"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-lg w-full p-8 md:p-12 relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => { setSelectedPatient(null); setViewType(null); }}
              className="absolute top-8 right-8 w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
            
            {viewType === 'records' ? (
              <>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Patient Records</h2>
                <p className="text-slate-500 font-medium mb-8">Accessing vault for {selectedPatient.name}</p>
                
                <div className="space-y-4">
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:bg-white transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                        <i className="fas fa-file-pdf"></i>
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800">Latest Lab Report</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">May 10, 2026</p>
                      </div>
                    </div>
                    <i className="fas fa-download text-slate-300 group-hover:text-indigo-600 transition-colors"></i>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:bg-white transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                        <i className="fas fa-prescription"></i>
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800">Prescription History</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">April 12, 2026</p>
                      </div>
                    </div>
                    <i className="fas fa-download text-slate-300 group-hover:text-indigo-600 transition-colors"></i>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Message Patient</h2>
                <p className="text-slate-500 font-medium mb-8">Direct communication with {selectedPatient.name}</p>
                
                <textarea 
                  rows={4}
                  className="w-full p-6 bg-slate-50 border border-slate-200 rounded-3xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-medium transition-all mb-6 resize-none"
                  placeholder="Type your message or clinical instructions..."
                ></textarea>
                
                <button 
                  onClick={() => { setSelectedPatient(null); setViewType(null); }}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3"
                >
                  <i className="fas fa-paper-plane text-xs"></i>
                  Send Direct Message
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientsList;
