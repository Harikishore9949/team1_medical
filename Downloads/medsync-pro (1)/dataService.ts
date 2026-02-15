
import { Prescription, InventoryItem, Order } from './types';

const KEYS = {
  PRESCRIPTIONS: 'ms_prescriptions',
  INVENTORY: 'ms_inventory',
  ORDERS: 'ms_orders'
};

export const dataService = {
  // Prescriptions
  getPrescriptions: (): Prescription[] => JSON.parse(localStorage.getItem(KEYS.PRESCRIPTIONS) || '[]'),
  addPrescription: (p: Prescription) => {
    const all = dataService.getPrescriptions();
    localStorage.setItem(KEYS.PRESCRIPTIONS, JSON.stringify([...all, p]));
  },
  updatePrescriptionStatus: (id: string, status: Prescription['status']) => {
    const all = dataService.getPrescriptions();
    const updated = all.map(p => p.id === id ? { ...p, status } : p);
    localStorage.setItem(KEYS.PRESCRIPTIONS, JSON.stringify(updated));
  },

  // Inventory
  getInventory: (): InventoryItem[] => {
    const saved = localStorage.getItem(KEYS.INVENTORY);
    if (!saved) {
      const initial = [
        { id: '1', name: 'Amoxicillin', stock: 120, minThreshold: 20, unit: 'Units', lastRestocked: '2024-05-10' },
        { id: '2', name: 'Insulin', stock: 12, minThreshold: 15, unit: 'Vials', lastRestocked: '2024-04-15' }
      ];
      localStorage.setItem(KEYS.INVENTORY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(saved);
  },
  saveInventory: (items: InventoryItem[]) => localStorage.setItem(KEYS.INVENTORY, JSON.stringify(items)),

  // Orders
  getOrders: (): Order[] => JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]'),
  addOrder: (o: Order) => {
    const all = dataService.getOrders();
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([...all, o]));
  }
};
