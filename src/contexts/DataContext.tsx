import React, { createContext, useContext, useState } from 'react';
import { Property, Lease, Payment, MaintenanceRequest, TenantCommunication, ScreeningReport } from '../types';

interface DataContextType {
  properties: Property[];
  leases: Lease[];
  payments: Payment[];
  maintenanceRequests: MaintenanceRequest[];
  communications: TenantCommunication[];
  screeningReports: ScreeningReport[];
  addProperty: (property: Omit<Property, 'propertyId'>) => void;
  addMaintenanceRequest: (request: Omit<MaintenanceRequest, 'requestId' | 'submittedDate'>) => void;
  updateMaintenanceRequest: (requestId: string, updates: Partial<MaintenanceRequest>) => void;
  addCommunication: (communication: Omit<TenantCommunication, 'communicationId' | 'timestamp'>) => void;
  addScreeningReport: (report: Omit<ScreeningReport, 'reportId' | 'generatedDate'>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

// Mock data
const mockProperties: Property[] = [
  {
    propertyId: '1',
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    numberOfUnits: 4,
    unitDetails: [
      { unitNumber: '1A', rentAmount: 2500, occupied: true },
      { unitNumber: '1B', rentAmount: 2500, occupied: true },
      { unitNumber: '2A', rentAmount: 2800, occupied: false },
      { unitNumber: '2B', rentAmount: 2800, occupied: true }
    ],
    managerId: '1'
  },
  {
    propertyId: '2',
    address: '456 Oak Ave',
    city: 'Brooklyn',
    state: 'NY',
    zipCode: '11201',
    numberOfUnits: 2,
    unitDetails: [
      { unitNumber: '1', rentAmount: 3200, occupied: true },
      { unitNumber: '2', rentAmount: 3200, occupied: false }
    ],
    managerId: '1'
  }
];

const mockLeases: Lease[] = [
  {
    leaseId: '1',
    propertyId: '1',
    tenantId: 't1',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    rentAmount: 2500,
    autoPayEnabled: true,
    status: 'active'
  }
];

const mockPayments: Payment[] = [
  {
    paymentId: '1',
    leaseId: '1',
    amount: 2500,
    paymentDate: '2024-12-01',
    paymentMethod: 'ach',
    status: 'completed'
  },
  {
    paymentId: '2',
    leaseId: '1',
    amount: 2500,
    paymentDate: '2024-11-01',
    paymentMethod: 'ach',
    status: 'completed'
  }
];

const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    requestId: '1',
    leaseId: '1',
    requestDescription: 'Kitchen faucet is leaking',
    submittedDate: '2024-12-10',
    status: 'open',
    priority: 'medium'
  },
  {
    requestId: '2',
    leaseId: '1',
    requestDescription: 'Heater not working properly',
    submittedDate: '2024-12-08',
    status: 'in_progress',
    assignedTo: 'HVAC Pro Services',
    priority: 'high'
  }
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [leases] = useState<Lease[]>(mockLeases);
  const [payments] = useState<Payment[]>(mockPayments);
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>(mockMaintenanceRequests);
  const [communications, setCommunications] = useState<TenantCommunication[]>([]);
  const [screeningReports, setScreeningReports] = useState<ScreeningReport[]>([]);

  const addProperty = (property: Omit<Property, 'propertyId'>) => {
    const newProperty: Property = {
      ...property,
      propertyId: Date.now().toString()
    };
    setProperties(prev => [...prev, newProperty]);
  };

  const addMaintenanceRequest = (request: Omit<MaintenanceRequest, 'requestId' | 'submittedDate'>) => {
    const newRequest: MaintenanceRequest = {
      ...request,
      requestId: Date.now().toString(),
      submittedDate: new Date().toISOString().split('T')[0]
    };
    setMaintenanceRequests(prev => [...prev, newRequest]);
  };

  const updateMaintenanceRequest = (requestId: string, updates: Partial<MaintenanceRequest>) => {
    setMaintenanceRequests(prev => 
      prev.map(request => 
        request.requestId === requestId 
          ? { ...request, ...updates }
          : request
      )
    );
  };

  const addCommunication = (communication: Omit<TenantCommunication, 'communicationId' | 'timestamp'>) => {
    const newCommunication: TenantCommunication = {
      ...communication,
      communicationId: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setCommunications(prev => [...prev, newCommunication]);
  };

  const addScreeningReport = (report: Omit<ScreeningReport, 'reportId' | 'generatedDate'>) => {
    const newReport: ScreeningReport = {
      ...report,
      reportId: Date.now().toString(),
      generatedDate: new Date().toISOString()
    };
    setScreeningReports(prev => [...prev, newReport]);
  };

  const value = {
    properties,
    leases,
    payments,
    maintenanceRequests,
    communications,
    screeningReports,
    addProperty,
    addMaintenanceRequest,
    updateMaintenanceRequest,
    addCommunication,
    addScreeningReport
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}