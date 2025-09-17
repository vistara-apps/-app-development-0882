export interface User {
  userId: string;
  name: string;
  email: string;
  role: 'landlord' | 'tenant';
  phoneNumber?: string;
  avatar?: string;
}

export interface Property {
  propertyId: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  numberOfUnits: number;
  unitDetails: Array<{
    unitNumber: string;
    rentAmount: number;
    occupied: boolean;
  }>;
  managerId: string;
}

export interface Lease {
  leaseId: string;
  propertyId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  rentAmount: number;
  autoPayEnabled: boolean;
  status: 'active' | 'expired' | 'pending';
}

export interface Payment {
  paymentId: string;
  leaseId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: 'ach' | 'card';
  status: 'pending' | 'completed' | 'failed';
  late?: boolean;
  lateFee?: number;
}

export interface MaintenanceRequest {
  requestId: string;
  leaseId: string;
  requestDescription: string;
  submittedDate: string;
  status: 'open' | 'in_progress' | 'completed';
  assignedTo?: string;
  completionDate?: string;
  photos?: string[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export interface TenantCommunication {
  communicationId: string;
  tenantId: string;
  message: string;
  timestamp: string;
  type: 'faq' | 'inquiry' | 'notification';
  senderType: 'user' | 'ai';
  resolved?: boolean;
}

export interface ScreeningReport {
  reportId: string;
  tenantId: string;
  creditScore?: number;
  backgroundCheck: 'pass' | 'fail' | 'pending';
  evictionHistory: 'clean' | 'found' | 'pending';
  incomeVerification: 'verified' | 'pending' | 'failed';
  status: 'pending' | 'completed' | 'approved' | 'rejected';
  generatedDate: string;
}