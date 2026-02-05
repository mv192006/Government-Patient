
export enum UserRole {
  PATIENT = 'PATIENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  location?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  hospital: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Critical' | 'Stable' | 'Follow-up';
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  fileName: string;
  fileType: string;
  uploadDate: string;
  description: string;
  url?: string;
}

export interface HealthAlert {
  id: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  area: string;
  description: string;
  date: string;
}

export interface DistrictStat {
  name: string;
  cases: number;
  recovered: number;
}
