
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { HOSPITALS, DOCTORS } from '../constants';
import { Appointment } from '../types';

const PatientAppointments: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingData, setBookingData] = useState({
    hospital: HOSPITALS[0],
    doctor: DOCTORS[0].name,
    date: '',
    time: '10:00'
  });

  useEffect(() => {
    const saved = localStorage.getItem('shms_appointments');
    if (saved) {
      const all = JSON.parse(saved);
      setAppointments(all.filter((a: any) => a.patientId === user?.id));
    }
  }, [user]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.date) return alert('Please select a date');

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: user!.id,
      patientName: user!.name,
      doctorId: DOCTORS.find(d => d.name === bookingData.doctor)?.id || 'd1',
      doctorName: bookingData.doctor,
      hospital: bookingData.hospital,
      date: bookingData.date,
      time: bookingData.time,
      status: 'Scheduled'
    };

    const updated = [...appointments, newAppointment];
    setAppointments(updated);
    
    // Save to global storage
    const allSaved = localStorage.getItem('shms_appointments');
    const existing = allSaved ? JSON.parse(allSaved) : [];
    localStorage.setItem('shms_appointments', JSON.stringify([...existing, newAppointment]));

    setIsBooking(false);
    setBookingData({ ...bookingData, date: '' });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Appointments</h1>
          <p className="text-slate-500">Manage and schedule your consultations</p>
        </div>
        <button 
          onClick={() => setIsBooking(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-blue-200"
        >
          <i className="fas fa-plus"></i>
          <span>Schedule New</span>
        </button>
      </div>

      {isBooking && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 overflow-hidden relative">
            <button onClick={() => setIsBooking(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600">
              <i className="fas fa-circle-xmark text-2xl"></i>
            </button>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Book an Appointment</h2>
            
            <form onSubmit={handleBook} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Hospital</label>
                <select 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100"
                  value={bookingData.hospital}
                  onChange={(e) => setBookingData({...bookingData, hospital: e.target.value})}
                >
                  {HOSPITALS.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Doctor</label>
                <select 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100"
                  value={bookingData.doctor}
                  onChange={(e) => setBookingData({...bookingData, doctor: e.target.value})}
                >
                  {DOCTORS.map(d => <option key={d.id} value={d.name}>{d.name} ({d.specialization})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date</label>
                  <input 
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Time</label>
                  <select 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100"
                    value={bookingData.time}
                    onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                  >
                    {['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-blue-200 transition-all">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments.length === 0 ? (
          <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-slate-300">
            <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <i className="fas fa-calendar-xmark text-2xl"></i>
            </div>
            <p className="text-slate-500 font-medium">No appointments found.</p>
            <button onClick={() => setIsBooking(true)} className="text-blue-600 text-sm font-bold mt-2 hover:underline">Schedule your first visit</button>
          </div>
        ) : (
          appointments.map((apt) => (
            <div key={apt.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  apt.status === 'Scheduled' ? 'bg-blue-50 text-blue-600' :
                  apt.status === 'Completed' ? 'bg-green-50 text-green-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  {apt.status}
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <i className="fas fa-ellipsis-h"></i>
                </button>
              </div>
              
              <h3 className="font-bold text-slate-800 text-lg mb-1">{apt.doctorName}</h3>
              <p className="text-slate-500 text-sm mb-4">{apt.hospital}</p>
              
              <div className="flex items-center space-x-6 pt-4 border-t border-slate-50">
                <div className="flex items-center space-x-2">
                  <i className="fas fa-calendar text-blue-400 text-xs"></i>
                  <span className="text-xs font-bold text-slate-600">{apt.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="fas fa-clock text-blue-400 text-xs"></i>
                  <span className="text-xs font-bold text-slate-600">{apt.time}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PatientAppointments;
