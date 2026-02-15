
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const RegisterPage: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.PATIENT);
  const [formData, setFormData] = useState<any>({
    email: '',
    password: '',
    name: '',
  });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(formData, role);
    switch(role) {
      case UserRole.PATIENT: navigate('/patient'); break;
      case UserRole.DOCTOR: navigate('/doctor'); break;
      case UserRole.PHARMACIST: navigate('/pharmacist'); break;
      case UserRole.ADMIN: navigate('/admin'); break;
    }
  };

  const renderRoleFields = () => {
    switch(role) {
      case UserRole.PATIENT:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100">
            <div className="col-span-full font-bold text-indigo-900 text-sm mb-2">Patient Profile Details</div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Phone No.</label>
              <input type="text" name="phone" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Age</label>
              <input type="number" name="age" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Sex</label>
              <select name="sex" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Weight (kg)</label>
              <input type="number" name="weight" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div className="col-span-full">
              <label className="block text-xs font-bold text-slate-500 uppercase">Medical History</label>
              <textarea name="medicalHistory" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl h-24" placeholder="Chronic illnesses, allergies, etc."></textarea>
            </div>
          </div>
        );
      case UserRole.DOCTOR:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
             <div className="col-span-full font-bold text-blue-900 text-sm mb-2">Doctor Professional Credentials</div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Designation</label>
              <input type="text" name="designation" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" placeholder="e.g. Senior Surgeon" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Specialization</label>
              <input type="text" name="specialization" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" placeholder="e.g. Cardiology" required />
            </div>
            <div className="col-span-full">
              <label className="block text-xs font-bold text-slate-500 uppercase">Education</label>
              <input type="text" name="education" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" placeholder="MBBS, MD" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Experience (Yrs)</label>
              <input type="number" name="experience" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">License ID</label>
              <input type="text" name="licenseNumber" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div className="col-span-full">
              <label className="block text-xs font-bold text-slate-500 uppercase">Current Hospital</label>
              <input type="text" name="hospitalName" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
          </div>
        );
      case UserRole.PHARMACIST:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
            <div className="col-span-full font-bold text-emerald-900 text-sm mb-2">Pharmacy Shop Details</div>
            <div className="col-span-full">
              <label className="block text-xs font-bold text-slate-500 uppercase">Official Designation</label>
              <input type="text" name="designation" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Shop Name</label>
              <input type="text" name="shopName" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase">Shop License No.</label>
              <input type="text" name="shopLicense" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
            <div className="col-span-full">
              <label className="block text-xs font-bold text-slate-500 uppercase">Shop Address</label>
              <input type="text" name="shopAddress" onChange={handleInputChange} className="mt-1 w-full px-4 py-2 border rounded-xl" required />
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-slate-900 mb-2">Create Account</h1>
            <p className="text-slate-500 font-medium">Register for the MedSync Pro Healthcare Network</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex flex-col items-center gap-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Your Role</label>
              <div className="flex p-1 bg-slate-100 rounded-2xl w-full max-w-lg">
                {[UserRole.PATIENT, UserRole.DOCTOR, UserRole.PHARMACIST].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                      role === r ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-full">
                <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                <input type="text" name="name" onChange={handleInputChange} className="w-full px-4 py-3 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                <input type="email" name="email" onChange={handleInputChange} className="w-full px-4 py-3 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none" placeholder="john@example.com" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
                <input type="password" name="password" onChange={handleInputChange} className="w-full px-4 py-3 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none" placeholder="••••••••" required />
              </div>
            </div>

            <div className="pt-4">
              {renderRoleFields()}
            </div>

            <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl hover:bg-indigo-700 active:scale-95 transform transition-all">
              Register Secure Account
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/login" className="text-indigo-600 font-bold hover:underline">Already have an account? Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
