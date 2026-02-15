
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../dataService';
import { InventoryItem, Order } from '../types';

const PharmacistDashboard: React.FC = () => {
  const { logout } = useAuth();
  const [view, setView] = useState<'inventory' | 'orders'>('inventory');
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  useEffect(() => {
    setInventory(dataService.getInventory());
    setOrders(dataService.getOrders());
  }, []);

  const handleEditStock = (item: InventoryItem) => setEditingItem(item);
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      const updated = inventory.map(i => i.id === editingItem.id ? { ...editingItem, imageUrl: uploadedImage || editingItem.imageUrl } : i);
      dataService.saveInventory(updated);
      setInventory(updated);
      setEditingItem(null);
      setUploadedImage(null);
      alert("Inventory updated!");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <aside className="w-64 bg-emerald-950 text-emerald-100 flex flex-col">
        <div className="p-8 font-black text-2xl tracking-tighter italic text-emerald-400">PHARMA.HUB</div>
        <nav className="flex-1 p-4 space-y-1">
          <button onClick={() => setView('inventory')} className={`w-full text-left p-4 rounded-2xl font-bold transition-all ${view === 'inventory' ? 'bg-emerald-800 text-white' : 'hover:bg-emerald-900'}`}>Inventory Control</button>
          <button onClick={() => setView('orders')} className={`w-full text-left p-4 rounded-2xl font-bold transition-all ${view === 'orders' ? 'bg-emerald-800 text-white' : 'hover:bg-emerald-900'}`}>
            Incoming Orders
            {orders.filter(o => o.status === 'NEW').length > 0 && (
              <span className="ml-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{orders.filter(o => o.status === 'NEW').length}</span>
            )}
          </button>
        </nav>
        <button onClick={logout} className="m-6 p-3 border border-emerald-800 rounded-xl font-bold hover:bg-emerald-900 transition-all">Log Out</button>
      </aside>

      <main className="flex-1 p-10 overflow-y-auto">
        {view === 'inventory' && (
          <div className="space-y-10">
            <div className="flex justify-between items-center">
              <h1 className="text-4xl font-black text-slate-900">Drug Inventory</h1>
              <button onClick={() => setEditingItem({ id: 'NEW' + Date.now(), name: '', stock: 0, minThreshold: 5, unit: 'Units', lastRestocked: new Date().toISOString().split('T')[0] })} className="px-6 py-3 bg-emerald-600 text-white font-black rounded-2xl shadow-lg shadow-emerald-100 hover:scale-105 transition-all">
                + Add New Stock
              </button>
            </div>

            <div className="bg-white rounded-[2.5rem] border-2 border-slate-50 shadow-sm overflow-hidden">
               <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b">
                    <tr className="text-xs font-black text-slate-400 uppercase tracking-widest">
                      <th className="px-8 py-5">Product Details</th>
                      <th className="px-8 py-5">Current Stock</th>
                      <th className="px-8 py-5">Last Updated</th>
                      <th className="px-8 py-5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {inventory.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                                 {item.imageUrl ? <img src={item.imageUrl} className="w-full h-full object-cover rounded-xl" /> : <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>}
                              </div>
                              <div>
                                 <p className="font-black text-slate-900">{item.name}</p>
                                 <p className="text-xs text-slate-400 font-bold">{item.unit}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-2">
                             <span className="font-black text-2xl">{item.stock}</span>
                             {item.stock < item.minThreshold && <span className="bg-red-100 text-red-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Low</span>}
                           </div>
                        </td>
                        <td className="px-8 py-6 text-sm font-bold text-slate-500">{item.lastRestocked}</td>
                        <td className="px-8 py-6">
                           <button onClick={() => handleEditStock(item)} className="text-emerald-600 font-black text-sm hover:underline">Edit Entry</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        )}

        {view === 'orders' && (
          <div className="space-y-8">
             <h1 className="text-4xl font-black text-slate-900">Incoming Orders</h1>
             <div className="grid gap-6">
                {orders.length === 0 && <div className="p-20 text-center text-slate-400 italic">No prescription orders found.</div>}
                {orders.map(o => (
                  <div key={o.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border-2 border-slate-50 flex justify-between items-center">
                    <div>
                       <p className="text-xs font-black text-emerald-500 uppercase tracking-widest">ORDER: {o.id}</p>
                       <p className="text-2xl font-black text-slate-900">Patient: {o.patientName}</p>
                       <p className="text-sm text-slate-500 font-bold mb-4">{o.date}</p>
                       <div className="flex gap-2">
                          {o.items.map((i, idx) => (
                            <span key={idx} className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">{i.name} ({i.dosage})</span>
                          ))}
                       </div>
                    </div>
                    <div className="flex flex-col gap-2">
                       <button onClick={() => alert("Dispensing order...")} className="px-6 py-3 bg-slate-900 text-white font-black rounded-2xl hover:bg-black transition-all">Dispense Now</button>
                       <button className="px-6 py-3 bg-slate-100 text-slate-500 font-bold rounded-2xl">View Details</button>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* Edit Modal */}
        {editingItem && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
             <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
                <h2 className="text-3xl font-black mb-8">Stock Maintenance</h2>
                <form onSubmit={handleSaveEdit} className="space-y-6">
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest">Medicine Name</label>
                      <input required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest">Quantity</label>
                        <input type="number" required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none" value={editingItem.stock} onChange={e => setEditingItem({...editingItem, stock: parseInt(e.target.value)})} />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest">Min. Threshold</label>
                        <input type="number" required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none" value={editingItem.minThreshold} onChange={e => setEditingItem({...editingItem, minThreshold: parseInt(e.target.value)})} />
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest">Upload Tablet Sheet Image</label>
                      <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center bg-slate-50">
                         {uploadedImage ? (
                           <img src={uploadedImage} className="max-h-32 mx-auto rounded-xl" />
                         ) : (
                           <div className="space-y-2">
                             <svg className="mx-auto h-12 w-12 text-slate-300" stroke="currentColor" fill="none" viewBox="0 0 48 48"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                             <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="sheet-upload" />
                             <label htmlFor="sheet-upload" className="cursor-pointer text-indigo-600 font-bold text-sm">Choose Image</label>
                           </div>
                         )}
                      </div>
                   </div>
                   <div className="flex gap-4 pt-4">
                      <button type="submit" className="flex-1 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-100">Save Stock Entry</button>
                      <button type="button" onClick={() => { setEditingItem(null); setUploadedImage(null); }} className="px-6 py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl">Cancel</button>
                   </div>
                </form>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PharmacistDashboard;
