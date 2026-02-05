
import React, { useState, useEffect } from 'react';

interface Diagnosis {
  id: string;
  patient: string;
  diagnosis: string;
  date: string;
  severity: 'Low' | 'Medium' | 'High';
}

const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<Diagnosis[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<Diagnosis, 'id' | 'date'>>({
    patient: 'Rahul Mehta',
    diagnosis: '',
    severity: 'Low'
  });

  useEffect(() => {
    const saved = localStorage.getItem('shms_diagnoses');
    if (saved) {
      setReports(JSON.parse(saved));
    } else {
      const initial: Diagnosis[] = [
        { id: '1', patient: 'Rahul Mehta', diagnosis: 'Hypertension Stage 1', date: '2026-05-18', severity: 'Medium' },
        { id: '2', patient: 'Anita Sharma', diagnosis: 'Vitamin D Deficiency', date: '2026-05-17', severity: 'Low' },
        { id: '3', patient: 'Karan Singh', diagnosis: 'Acute Bronchitis', date: '2026-05-15', severity: 'High' },
      ];
      setReports(initial);
      localStorage.setItem('shms_diagnoses', JSON.stringify(initial));
    }
  }, []);

  const saveToStorage = (updated: Diagnosis[]) => {
    setReports(updated);
    localStorage.setItem('shms_diagnoses', JSON.stringify(updated));
  };

  const handleOpenModal = (report?: Diagnosis) => {
    if (report) {
      setEditingId(report.id);
      setFormData({
        patient: report.patient,
        diagnosis: report.diagnosis,
        severity: report.severity
      });
    } else {
      setEditingId(null);
      setFormData({ patient: 'Rahul Mehta', diagnosis: '', severity: 'Low' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      const updated = reports.map(r => 
        r.id === editingId ? { ...r, ...formData } : r
      );
      saveToStorage(updated);
    } else {
      const newReport: Diagnosis = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString().split('T')[0]
      };
      saveToStorage([newReport, ...reports]);
    }
    setIsModalOpen(false);
  };

  const handlePrint = (name: string) => {
    alert(`Preparing print-ready version for ${name}'s diagnosis report...`);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Diagnosis Reports</h1>
          <p className="text-slate-500 font-medium">Create and manage formal clinical findings</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center space-x-3 transition-all shadow-xl shadow-indigo-100 transform hover:-translate-y-1"
        >
          <i className="fas fa-file-circle-plus"></i>
          <span>New Diagnosis</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reports.map(report => (
          <div key={report.id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500 flex flex-col group">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                {new Date(report.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                report.severity === 'High' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                report.severity === 'Medium' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                'bg-emerald-50 text-emerald-600 border border-emerald-100'
              }`}>
                {report.severity}
              </span>
            </div>
            
            <h3 className="text-xl font-black text-slate-800 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
              {report.diagnosis}
            </h3>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                <i className="fas fa-user-circle text-sm"></i>
              </div>
              <p className="text-sm font-bold text-slate-500">
                Patient: <span className="text-slate-800 ml-1">{report.patient}</span>
              </p>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
              <button 
                onClick={() => handleOpenModal(report)}
                className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
              >
                Edit Entry
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={() => handlePrint(report.patient)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  <i className="fas fa-print text-xs"></i>
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                  <i className="fas fa-share-nodes text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New/Edit Diagnosis Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-xl w-full p-8 md:p-12 relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="absolute top-8 right-8 w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
            
            <h2 className="text-3xl font-black text-slate-900 mb-2">
              {editingId ? 'Edit Diagnosis' : 'New Diagnosis'}
            </h2>
            <p className="text-slate-500 font-medium mb-10">Record formal findings for the patient record.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Select Patient</label>
                <select 
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold transition-all appearance-none cursor-pointer"
                  value={formData.patient}
                  onChange={(e) => setFormData({...formData, patient: e.target.value})}
                >
                  <option>Rahul Mehta</option>
                  <option>Anita Sharma</option>
                  <option>Sanjay Pawar</option>
                  <option>Meena Kadam</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Condition / Diagnosis</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Type 2 Diabetes"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold transition-all"
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">Severity Level</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Low', 'Medium', 'High'] as const).map(lvl => (
                    <button 
                      type="button" 
                      key={lvl} 
                      onClick={() => setFormData({...formData, severity: lvl})}
                      className={`
                        py-3 px-1 border-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all
                        ${formData.severity === lvl 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                          : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-200 hover:text-indigo-600'}
                      `}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-slate-900 hover:bg-black text-white font-black py-5 rounded-[1.5rem] mt-4 shadow-xl shadow-slate-200 transition-all transform hover:-translate-y-1 active:scale-[0.98]"
              >
                {editingId ? 'Update Findings' : 'Save Findings'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
