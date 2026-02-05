
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Appointment } from '../types';

const DoctorAppointments: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('shms_appointments');
    if (saved) {
      const all = JSON.parse(saved);
      // In this demo, doctors see all appointments for their hospital or just everything for demonstration
      setAppointments(all.filter((a: any) => a.doctorName.includes(user?.name.split(' ')[0])));
    } else {
      // Add some sample if empty
      const sample: Appointment[] = [
        { id: '1', patientId: 'p1', patientName: 'Rahul Mehta', doctorId: user!.id, doctorName: user!.name, hospital: user!.assignedHospital!, date: '2026-05-20', time: '10:00', status: 'Scheduled' },
        { id: '2', patientId: 'p2', patientName: 'Anita Sharma', doctorId: user!.id, doctorName: user!.name, hospital: user!.assignedHospital!, date: '2026-05-20', time: '11:30', status: 'Critical' },
      ];
      setAppointments(sample);
    }
  }, [user]);

  const updateStatus = (id: string, status: any) => {
    const updated = appointments.map(a => a.id === id ? { ...a, status } : a);
    setAppointments(updated);
    
    // Update global storage
    const allSaved = localStorage.getItem('shms_appointments');
    const existing = allSaved ? JSON.parse(allSaved) : [];
    const newGlobal = existing.map((a: any) => a.id === id ? { ...a, status } : a);
    localStorage.setItem('shms_appointments', JSON.stringify(newGlobal));
    setSelectedApt(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Today's Appointments</h1>
        <p className="text-slate-500">Scheduled consultations for today at {user?.assignedHospital}</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {appointments.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <i className="fas fa-calendar-check text-4xl text-slate-200 mb-4"></i>
            <p className="text-slate-500 font-medium">No appointments for today.</p>
          </div>
        ) : (
          appointments.map((apt) => (
            <div key={apt.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                  {apt.patientName[0]}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{apt.patientName}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-slate-500 flex items-center">
                      <i className="fas fa-clock mr-1.5 text-blue-400"></i> {apt.time}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${
                      apt.status === 'Critical' ? 'bg-red-100 text-red-700' :
                      apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSelectedApt(apt)}
                  className="px-4 py-2 bg-slate-50 text-slate-600 text-sm font-bold rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Update Status
                </button>
                <button className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedApt && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 overflow-hidden relative">
            <button onClick={() => setSelectedApt(null)} className="absolute top-6 right-6 text-slate-400">
              <i className="fas fa-xmark"></i>
            </button>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Patient Status: {selectedApt.patientName}</h2>
            
            <div className="space-y-3">
              {['Stable', 'Critical', 'Follow-up', 'Completed'].map((status) => (
                <button
                  key={status}
                  onClick={() => updateStatus(selectedApt.id, status)}
                  className={`
                    w-full py-3 px-4 rounded-xl text-left font-bold transition-all border-2
                    ${selectedApt.status === status ? 'bg-blue-50 border-blue-600 text-blue-700' : 'bg-slate-50 border-transparent text-slate-600 hover:bg-slate-100'}
                  `}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
