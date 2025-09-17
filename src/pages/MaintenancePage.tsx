import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Wrench, Plus, AlertCircle, Clock, CheckCircle, User } from 'lucide-react';

export default function MaintenancePage() {
  const { maintenanceRequests, addMaintenanceRequest, updateMaintenanceRequest } = useData();
  const [showNewForm, setShowNewForm] = useState(false);
  const [formData, setFormData] = useState({
    leaseId: '1',
    requestDescription: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMaintenanceRequest({
      ...formData,
      status: 'open'
    });
    setShowNewForm(false);
    setFormData({
      leaseId: '1',
      requestDescription: '',
      priority: 'medium'
    });
  };

  const handleStatusUpdate = (requestId: string, newStatus: 'open' | 'in_progress' | 'completed') => {
    const updates: any = { status: newStatus };
    if (newStatus === 'completed') {
      updates.completionDate = new Date().toISOString().split('T')[0];
    }
    if (newStatus === 'in_progress' && !maintenanceRequests.find(r => r.requestId === requestId)?.assignedTo) {
      updates.assignedTo = 'Maintenance Team';
    }
    updateMaintenanceRequest(requestId, updates);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in_progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'open':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const openRequests = maintenanceRequests.filter(req => req.status === 'open').length;
  const inProgressRequests = maintenanceRequests.filter(req => req.status === 'in_progress').length;
  const completedRequests = maintenanceRequests.filter(req => req.status === 'completed').length;

  const stats = [
    {
      name: 'Open Requests',
      value: openRequests,
      icon: AlertCircle,
      color: 'text-red-500'
    },
    {
      name: 'In Progress',
      value: inProgressRequests,
      icon: Clock,
      color: 'text-blue-500'
    },
    {
      name: 'Completed',
      value: completedRequests,
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      name: 'Total Requests',
      value: maintenanceRequests.length,
      icon: Wrench,
      color: 'text-purple-500'
    }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Maintenance Management</h1>
            <p className="text-muted-foreground">Streamlined maintenance request workflow and tracking</p>
          </div>
          <Button onClick={() => setShowNewForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.name}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.name}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {showNewForm && (
          <Card>
            <CardHeader>
              <CardTitle>New Maintenance Request</CardTitle>
              <CardDescription>Submit a new maintenance request for tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Property/Lease</label>
                  <select
                    value={formData.leaseId}
                    onChange={(e) => setFormData(prev => ({ ...prev, leaseId: e.target.value }))}
                    className="w-full h-10 px-3 py-2 text-sm border border-input bg-background rounded-md"
                  >
                    <option value="1">123 Main St - Unit 1A</option>
                    <option value="2">123 Main St - Unit 1B</option>
                    <option value="3">456 Oak Ave - Unit 1</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={formData.requestDescription}
                    onChange={(e) => setFormData(prev => ({ ...prev, requestDescription: e.target.value }))}
                    placeholder="Describe the maintenance issue..."
                    className="w-full min-h-[100px] px-3 py-2 text-sm border border-input bg-background rounded-md resize-vertical"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as any }))}
                    className="w-full h-10 px-3 py-2 text-sm border border-input bg-background rounded-md"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <Button type="submit">Submit Request</Button>
                  <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Maintenance Requests */}
        <div className="space-y-4">
          {maintenanceRequests.map((request) => (
            <Card key={request.requestId}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Wrench className="h-6 w-6 text-accent" />
                    <div>
                      <CardTitle className="text-lg">Request #{request.requestId}</CardTitle>
                      <CardDescription>
                        Lease #{request.leaseId} • {new Date(request.submittedDate).toLocaleDateString()}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(request.priority)}`}>
                      {request.priority}
                    </span>
                    {getStatusIcon(request.status)}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-foreground">{request.requestDescription}</p>
                  
                  {request.assignedTo && (
                    <div className="flex items-center space-x-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>Assigned to: {request.assignedTo}</span>
                    </div>
                  )}
                  
                  {request.completionDate && (
                    <div className="text-sm text-green-600">
                      Completed on {new Date(request.completionDate).toLocaleDateString()}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {request.status === 'open' && (
                      <Button 
                        size="sm" 
                        onClick={() => handleStatusUpdate(request.requestId, 'in_progress')}
                      >
                        Start Work
                      </Button>
                    )}
                    {request.status === 'in_progress' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleStatusUpdate(request.requestId, 'completed')}
                      >
                        Mark Complete
                      </Button>
                    )}
                    {request.status !== 'open' && request.status !== 'completed' && (
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleStatusUpdate(request.requestId, 'open')}
                      >
                        Reopen
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {maintenanceRequests.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Wrench className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No maintenance requests</h3>
              <p className="text-muted-foreground mb-4">Submit your first maintenance request to track issues and repairs</p>
              <Button onClick={() => setShowNewForm(true)}>
                Create First Request
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}