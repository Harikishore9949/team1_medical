
export enum UserRole {
  PATIENT = 'PATIENT',
  DOCTOR = 'DOCTOR',
  PHARMACIST = 'PHARMACIST',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  token: string;
}

export interface Medication {
  name: string;
  dosage: string;
  time: string; // HH:mm format
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  medications: Medication[];
  date: string;
  status: 'PENDING' | 'ORDERED' | 'DISPENSED';
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  minThreshold: number;
  unit: string;
  lastRestocked: string;
  imageUrl?: string;
}

export interface Order {
  id: string;
  prescriptionId: string;
  patientId: string;
  patientName: string;
  items: Medication[];
  date: string;
  status: 'NEW' | 'PREPARING' | 'READY' | 'COMPLETED';
}
