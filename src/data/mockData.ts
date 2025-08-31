import { Service, LatestUpdate } from '../types';

export const mockServices: Service[] = [
  // Aadhaar Services (Blue)
  {
    id: '1',
    serial: 1,
    name: 'New Aadhaar Enrollment',
    department: 'UIDAI',
    category: 'Aadhaar',
    description: 'New Aadhaar card enrollment for first-time applicants',
    charges: 50,
    timeRequired: '15-20 minutes'
  },
  {
    id: '2',
    serial: 2,
    name: 'Aadhaar Update',
    department: 'UIDAI',
    category: 'Aadhaar',
    description: 'Update demographic or biometric information in Aadhaar',
    charges: 30,
    timeRequired: '10-15 minutes'
  },
  {
    id: '3',
    serial: 3,
    name: 'Aadhaar Print',
    department: 'UIDAI',
    category: 'Aadhaar',
    description: 'Print Aadhaar card from enrollment/update receipt',
    charges: 20,
    timeRequired: '5-10 minutes'
  },
  
  // Passport Services (Green)
  {
    id: '4',
    serial: 4,
    name: 'Fresh Passport',
    department: 'MEA',
    category: 'Passport',
    description: 'New passport application for first-time applicants',
    charges: 1500,
    timeRequired: '45-60 minutes'
  },
  {
    id: '5',
    serial: 5,
    name: 'Passport Renewal',
    department: 'MEA',
    category: 'Passport',
    description: 'Renewal of expired or expiring passport',
    charges: 1500,
    timeRequired: '30-45 minutes'
  },
  {
    id: '6',
    serial: 6,
    name: 'Tatkal Passport',
    department: 'MEA',
    category: 'Passport',
    description: 'Urgent passport processing within 7 days',
    charges: 3500,
    timeRequired: '60-90 minutes'
  },
  
  // Government Schemes (Orange)
  {
    id: '7',
    serial: 7,
    name: 'PM Kisan Registration',
    department: 'Agriculture',
    category: 'Govt Schemes',
    description: 'Registration for PM Kisan Samman Nidhi Yojana',
    charges: 100,
    timeRequired: '20-30 minutes'
  },
  {
    id: '8',
    serial: 8,
    name: 'Ayushman Bharat Card',
    department: 'Health',
    category: 'Govt Schemes',
    description: 'Health insurance card under Ayushman Bharat scheme',
    charges: 50,
    timeRequired: '15-25 minutes'
  },
  {
    id: '9',
    serial: 9,
    name: 'Jan Aushadhi Registration',
    department: 'Health',
    category: 'Govt Schemes',
    description: 'Registration for generic medicine scheme',
    charges: 25,
    timeRequired: '10-15 minutes'
  },
  
  // Additional Services
  {
    id: '10',
    serial: 10,
    name: 'PAN Card Application',
    department: 'Income Tax',
    category: 'Tax Services',
    description: 'New PAN card application and corrections',
    charges: 100,
    timeRequired: '25-30 minutes'
  },
  {
    id: '11',
    serial: 11,
    name: 'Voter ID Registration',
    department: 'Election Commission',
    category: 'Civil Services',
    description: 'New voter ID card registration',
    charges: 50,
    timeRequired: '20-25 minutes'
  },
  {
    id: '12',
    serial: 12,
    name: 'Driving License',
    department: 'Transport',
    category: 'Transport Services',
    description: 'Learning license and permanent DL applications',
    charges: 200,
    timeRequired: '40-50 minutes'
  }
];

export const mockUpdates: LatestUpdate[] = [
  {
    id: '1',
    title: 'New Aadhaar Update Process Launched',
    description: 'UIDAI has introduced a simplified online process for updating Aadhaar details. Users can now update their demographic information more easily.',
    image: 'https://images.pexels.com/photos/5668774/pexels-photo-5668774.jpeg?auto=compress&cs=tinysrgb&w=600',
    date: '2024-01-15'
  },
  {
    id: '2',
    title: 'Passport Processing Time Reduced',
    description: 'MEA announces reduced processing time for normal passport applications from 30 days to 15 days effective immediately.',
    image: 'https://images.pexels.com/photos/708440/pexels-photo-708440.jpeg?auto=compress&cs=tinysrgb&w=600',
    date: '2024-01-10'
  },
  {
    id: '3',
    title: 'PM Kisan Scheme Extension',
    description: 'Government extends PM Kisan Samman Nidhi scheme benefits with increased annual support for eligible farmers.',
    image: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=600',
    date: '2024-01-05'
  }
];

export const departments = ['All', 'UIDAI', 'MEA', 'Agriculture', 'Health', 'Income Tax', 'Election Commission', 'Transport'];
export const categories = ['All', 'Aadhaar', 'Passport', 'Govt Schemes', 'Tax Services', 'Civil Services', 'Transport Services'];