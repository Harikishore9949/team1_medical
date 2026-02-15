
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../dataService';
import { Prescription, Order } from '../types';

const PatientDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [view, setView] = useState<'dash' | 'prescriptions' | 'reminders'>('dash');

  useEffect(() => {
    const all = dataService.getPrescriptions();
    const mine = all.filter(p => p.patientId === user?.id || p.patientName === user?.email.split('@')[0]);
    setPrescriptions(mine);

    // Check for alerts every minute
    const interval = setInterval(() => {
      const now = new Date();
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      
      const newAlerts: string[] = [];
      mine.forEach(p => {
        p.medications.forEach(m => {
          const [h, min] = m.time.split(':').map(Number);
          const medTotalMin = h * 60 + min;
          const nowTotalMin = currentHours * 60 + currentMinutes;
          
          // If medication time is in exactly 30 minutes
          if (medTotalMin - nowTotalMin === 30) {
            newAlerts.push(`Reminder: Take ${m.name} (${m.dosage}) in 30 minutes!`);
          }
        });
      });
      if (newAlerts.length > 0) setAlerts(prev => [...prev, ...newAlerts]);
    }, 60000);

    return () => clearInterval(interval);
  }, [user]);

  const handleOrder = (p: Prescription) => {
    const newOrder: Order = {
      id: 'ORD' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      prescriptionId: p.id,
      patientId: user?.id || 'anon',
      patientName: user?.email.split('@')[0] || 'Patient',
      items: p.medications,
      date: new Date().toISOString().split('T')[0],
      status: 'NEW'
    };
    dataService.addOrder(newOrder);
    dataService.updatePrescriptionStatus(p.id, 'ORDERED');
    setPrescriptions(dataService.getPrescriptions().filter(pr => pr.patientId === user?.id || pr.patientName === user?.email.split('@')[0]));
    alert("Order sent to Pharmacy Central!");
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 border-b">
          <span className="text-xl font-black text-indigo-600 tracking-tighter italic">MEDSYNC.PATIENT</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button onClick={() => setView('dash')} className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${view === 'dash' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>
            Dashboard
          </button>
          <button onClick={() => setView('prescriptions')} className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${view === 'prescriptions' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>
            Prescriptions
          </button>
          <button onClick={() => setView('reminders')} className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${view === 'reminders' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>
            Medication Log
          </button>
        </nav>
        <div className="p-4 border-t">
          <button onClick={logout} className="w-full flex items-center gap-3 p-3 text-red-600 hover:bg-red-50 rounded-xl font-bold transition-colors">
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b h-16 flex items-center justify-between px-8">
          <h2 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Patient Session: {user?.email}</h2>
          <div className="flex items-center gap-4">
             {alerts.length > 0 && (
               <div className="animate-bounce">
                  <div className="bg-red-500 text-white text-[10px] px-1.5 rounded-full absolute translate-x-3 -translate-y-1">{alerts.length}</div>
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" /></svg>
               </div>
             )}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {/* Active Alerts Bar */}
          {alerts.length > 0 && (
            <div className="mb-6 space-y-2">
              {alerts.map((a, i) => (
                <div key={i} className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl flex justify-between items-center shadow-sm">
                  <p className="text-amber-800 font-bold text-sm">{a}</p>
                  <button onClick={() => setAlerts(prev => prev.filter((_, idx) => idx !== i))} className="text-amber-500 font-black hover:text-amber-700">×</button>
                </div>
              ))}
            </div>
          )}

          {view === 'dash' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-slate-50">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Meds</p>
                  <p className="text-4xl font-black text-slate-900 mt-2">{prescriptions.reduce((acc, p) => acc + p.medications.length, 0)}</p>
                </div>
                <div className="bg-indigo-600 p-6 rounded-2xl shadow-xl shadow-indigo-100 text-white">
                  <p className="text-xs font-black text-indigo-200 uppercase tracking-widest">Upcoming Dose</p>
                  <p className="text-4xl font-black mt-2">14:30</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-slate-50">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Status</p>
                  <p className="text-4xl font-black text-green-500 mt-2">Stable</p>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b flex justify-between items-center">
                  <h3 className="font-black text-slate-900 uppercase tracking-tighter">Your Prescriptions</h3>
                  <button onClick={() => setView('prescriptions')} className="text-indigo-600 text-sm font-bold">See All</button>
                </div>
                <div className="p-6 grid gap-4">
                  {prescriptions.slice(0, 3).map(p => (
                    <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div>
                        <p className="font-bold text-slate-900">Dr. {p.doctorName}</p>
                        <p className="text-xs text-slate-500">{p.date}</p>
                      </div>
                      <div className="flex gap-2">
                        {p.status === 'PENDING' ? (
                          <button onClick={() => handleOrder(p)} className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl shadow-md">Order to Pharmacy</button>
                        ) : (
                          <span className="px-4 py-2 bg-green-100 text-green-700 text-xs font-bold rounded-xl">{p.status}</span>
                        )}
                      </div>
                    </div>
                  ))}
                  {prescriptions.length === 0 && <p className="text-center py-10 text-slate-400 font-medium italic">No prescriptions found.</p>}
                </div>
              </div>
            </div>
          )}

          {view === 'prescriptions' && (
            <div className="space-y-6">
               <h3 className="text-2xl font-black text-slate-900">Medical Prescriptions</h3>
               <div className="grid gap-6">
                 {prescriptions.map(p => (
                   <div key={p.id} className="bg-white rounded-3xl border-2 border-slate-50 shadow-sm overflow-hidden p-6">
                      <div className="flex justify-between items-start mb-6">
                         <div>
                            <p className="text-xs font-black text-indigo-500 uppercase tracking-widest">ID: {p.id}</p>
                            <p className="text-xl font-black">Dr. {p.doctorName}</p>
                            <p className="text-sm text-slate-500">{p.date}</p>
                         </div>
                         <div className="text-right">
                           <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${p.status === 'PENDING' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                             {p.status}
                           </span>
                         </div>
                      </div>
                      <div className="space-y-2 mb-6">
                         {p.medications.map((m, i) => (
                           <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                              <span className="font-bold">{m.name}</span>
                              <span className="text-xs font-bold text-slate-400">{m.dosage} @ {m.time}</span>
                           </div>
                         ))}
                      </div>
                      {p.status === 'PENDING' && (
                        <button onClick={() => handleOrder(p)} className="w-full py-3 bg-slate-900 text-white font-black rounded-2xl hover:bg-black transition-all">
                          Place Pharmacy Order
                        </button>
                      )}
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
