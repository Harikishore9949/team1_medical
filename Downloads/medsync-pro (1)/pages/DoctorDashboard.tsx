
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../dataService';
import { Prescription, Medication } from '../types';

const DoctorDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [patientId, setPatientId] = useState('');
  const [meds, setMeds] = useState<Medication[]>([{ name: '', dosage: '', time: '' }]);

  const handleAddPrescription = (e: React.FormEvent) => {
    e.preventDefault();
    const newPres: Prescription = {
      id: 'RX' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      patientId: patientId, // Can be ID or name for simplicity
      patientName: patientId, 
      doctorId: user?.id || 'doc',
      doctorName: user?.email.split('@')[0] || 'Doctor',
      date: new Date().toISOString().split('T')[0],
      medications: meds.filter(m => m.name !== ''),
      status: 'PENDING'
    };
    dataService.addPrescription(newPres);
    setShowModal(false);
    setMeds([{ name: '', dosage: '', time: '' }]);
    setPatientId('');
    alert("Prescription issued successfully!");
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col">
        <div className="p-6 text-white font-black text-2xl tracking-tighter">DR.PORTAL</div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full text-left p-3 bg-indigo-600 text-white rounded-xl font-bold">Overview</button>
          <button className="w-full text-left p-3 hover:text-white transition-colors">My Patients</button>
        </nav>
        <button onClick={logout} className="m-4 p-3 text-red-400 border border-slate-800 rounded-xl font-bold hover:bg-slate-800 transition-all">Logout</button>
      </aside>

      <main className="flex-1 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Doctor Workspace</h1>
          <button onClick={() => setShowModal(true)} className="px-6 py-3 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:scale-105 transition-all">
            Issue New Prescription
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
           <div className="bg-white p-8 rounded-3xl border-2 border-slate-50 shadow-sm">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Today's Appointments</p>
              <p className="text-4xl font-black mt-2">18</p>
           </div>
           <div className="bg-white p-8 rounded-3xl border-2 border-slate-50 shadow-sm">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Pending Clearances</p>
              <p className="text-4xl font-black mt-2 text-amber-500">4</p>
           </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-50 shadow-sm">
           <h3 className="font-black text-xl mb-6">Recent Prescriptions Issued</h3>
           <div className="space-y-4">
              {dataService.getPrescriptions().slice(-5).reverse().map(p => (
                <div key={p.id} className="flex justify-between items-center p-5 bg-slate-50 rounded-3xl border border-slate-100">
                  <div>
                    <p className="font-bold text-slate-900">Patient: {p.patientName}</p>
                    <p className="text-xs text-slate-500">{p.medications.length} items • {p.date}</p>
                  </div>
                  <span className="text-[10px] font-black bg-slate-200 px-3 py-1 rounded-full uppercase">{p.status}</span>
                </div>
              ))}
           </div>
        </div>

        {/* Prescription Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-lg rounded-[2rem] p-10 shadow-2xl animate-in zoom-in duration-200">
              <h2 className="text-2xl font-black mb-6">Issue Prescription</h2>
              <form onSubmit={handleAddPrescription} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Patient ID / Name</label>
                  <input required value={patientId} onChange={e => setPatientId(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none focus:border-indigo-500" placeholder="e.g. jdoe123" />
                </div>
                
                <div className="space-y-4">
                   <label className="block text-sm font-bold text-slate-700">Medications</label>
                   {meds.map((m, i) => (
                     <div key={i} className="flex gap-2">
                        <input required placeholder="Drug" className="flex-1 px-4 py-2 bg-slate-50 border rounded-xl outline-none" value={m.name} onChange={e => {
                          const n = [...meds]; n[i].name = e.target.value; setMeds(n);
                        }} />
                        <input required placeholder="Dose" className="w-20 px-4 py-2 bg-slate-50 border rounded-xl outline-none" value={m.dosage} onChange={e => {
                          const n = [...meds]; n[i].dosage = e.target.value; setMeds(n);
                        }} />
                        <input type="time" required className="w-32 px-4 py-2 bg-slate-50 border rounded-xl outline-none" value={m.time} onChange={e => {
                          const n = [...meds]; n[i].time = e.target.value; setMeds(n);
                        }} />
                     </div>
                   ))}
                   <button type="button" onClick={() => setMeds([...meds, {name: '', dosage: '', time: ''}])} className="text-xs font-bold text-indigo-600">+ Add another medicine</button>
                </div>

                <div className="flex gap-4 pt-4">
                   <button type="submit" className="flex-1 py-4 bg-indigo-600 text-white font-black rounded-2xl">Confirm & Issue</button>
                   <button type="button" onClick={() => setShowModal(false)} className="px-6 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorDashboard;
