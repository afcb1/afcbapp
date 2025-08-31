export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  mobile: string;
  address: string;
  createdAt: string;
}

export interface Service {
  id: string;
  serial: number;
  name: string;
  department: string;
  category: string;
  description: string;
  charges: number;
  timeRequired: string;
}

export interface ServiceRequest {
  id: string;
  userId: string;
  serviceId: string;
  userName: string;
  serviceName: string;
  department: string;
  category: string;
  status: 'pending' | 'processing' | 'completed' | 'rejected';
  documents: File[];
  submittedAt: string;
  updatedAt: string;
}

export interface LatestUpdate {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}