import React from 'react';
import AppShell from '../components/AppShell';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { 
  Building, 
  Users, 
  DollarSign, 
  Wrench,
  UserCheck,
  Home,
  CreditCard,
  MessageSquare,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';

const featureCards = [
  {
    title: 'Tenant Screening',
    description: 'Credit checks, background verification',
    icon: UserCheck,
    href: '/screening',
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  },
  {
    title: 'Rent Collection', 
    description: 'Automated payments & tracking',
    icon: CreditCard,
    href: '/payments',
    color: 'bg-green-500/10 text-green-500 border-green-500/20'
  },
  {
    title: 'Communication',
    description: 'AI-powered tenant support',
    icon: MessageSquare,
    href: '/communication',
    color: 'bg-purple-500/10 text-purple-500 border-purple-500/20'
  },
  {
    title: 'Maintenance Requests',
    description: 'Streamlined workflow management',
    icon: Wrench,
    href: '/maintenance',
    color: 'bg-orange-500/10 text-orange-500 border-orange-500/20'
  }
];

export default function Dashboard() {
  const { properties, leases, payments, maintenanceRequests } = useData();

  const totalProperties = properties.length;
  const totalUnits = properties.reduce((sum, prop) => sum + prop.numberOfUnits, 0);
  const occupiedUnits = properties.reduce((sum, prop) => 
    sum + prop.unitDetails.filter(unit => unit.occupied).length, 0
  );
  const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;
  
  const monthlyRent = payments
    .filter(payment => payment.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);
  
  const openRequests = maintenanceRequests.filter(req => req.status === 'open').length;

  const stats = [
    {
      name: 'Total Properties',
      value: totalProperties,
      icon: Building,
      color: 'text-blue-500'
    },
    {
      name: 'Occupancy Rate',
      value: `${occupancyRate}%`,
      icon: Home,
      color: 'text-green-500'
    },
    {
      name: 'Monthly Revenue',
      value: `$${monthlyRent.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-purple-500'
    },
    {
      name: 'Open Requests',
      value: openRequests,
      icon: Calendar,
      color: 'text-orange-500'
    }
  ];

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">SmartRentalAI</h1>
          <p className="text-muted-foreground mt-2">AI-Powered Property Management for Effortless Landlording</p>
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

        {/* Core Features Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.title} to={feature.href}>
                  <Card className={`transition-all duration-200 hover:scale-105 hover:shadow-lg border-2 ${feature.color} cursor-pointer`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-lg ${feature.color}`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{feature.title}</CardTitle>
                          <CardDescription className="text-sm">{feature.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {payments.slice(0, 3).map((payment) => (
                  <div key={payment.paymentId} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Lease #{payment.leaseId}</p>
                      <p className="text-sm text-muted-foreground">{payment.paymentDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${payment.amount.toLocaleString()}</p>
                      <p className={`text-xs ${
                        payment.status === 'completed' ? 'text-green-500' : 
                        payment.status === 'failed' ? 'text-red-500' : 'text-yellow-500'
                      }`}>
                        {payment.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {maintenanceRequests.slice(0, 3).map((request) => (
                  <div key={request.requestId} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">{request.requestDescription}</p>
                      <span className={`px-2 py-1 rounded text-xs ${
                        request.status === 'completed' ? 'bg-green-100 text-green-800' :
                        request.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {request.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{request.submittedDate}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}