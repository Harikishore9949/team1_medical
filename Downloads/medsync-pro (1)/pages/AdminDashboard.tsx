
import React from 'react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard: React.FC = () => {
  const { logout } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-red-500 rounded"></div>
          <span className="font-bold text-lg">Admin Control</span>
        </div>
        <button onClick={logout} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Sign Out</button>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-10">Platform Overview</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm">Total Patients</p>
            <p className="text-3xl font-bold mt-2">1,204</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm">Active Doctors</p>
            <p className="text-3xl font-bold mt-2">86</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm">Partner Pharmacies</p>
            <p className="text-3xl font-bold mt-2">42</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm">System Health</p>
            <p className="text-3xl font-bold mt-2 text-green-500">99.9%</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-700">
            <h2 className="font-bold">Recent User Activity</h2>
          </div>
          <div className="divide-y divide-slate-700">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">U</div>
                  <div>
                    <p className="font-medium text-slate-200">user_{i}@example.com</p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">{i % 2 === 0 ? 'DOCTOR' : 'PATIENT'}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-xs font-bold border border-slate-600 rounded hover:bg-slate-600">Edit</button>
                  <button className="px-3 py-1 text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20 rounded hover:bg-red-500/20">Disable</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
