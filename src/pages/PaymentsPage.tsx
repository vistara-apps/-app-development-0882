import React from 'react';
import AppShell from '../components/AppShell';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { CreditCard, DollarSign, TrendingUp, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function PaymentsPage() {
  const { payments } = useData();

  const totalRevenue = payments
    .filter(payment => payment.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);

  const thisMonthPayments = payments.filter(payment => {
    const paymentDate = new Date(payment.paymentDate);
    const now = new Date();
    return paymentDate.getMonth() === now.getMonth() && paymentDate.getFullYear() === now.getFullYear();
  });

  const thisMonthRevenue = thisMonthPayments
    .filter(payment => payment.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);

  const pendingPayments = payments.filter(payment => payment.status === 'pending').length;
  const completedPayments = payments.filter(payment => payment.status === 'completed').length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    {
      name: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-green-500'
    },
    {
      name: 'This Month',
      value: `$${thisMonthRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-blue-500'
    },
    {
      name: 'Completed',
      value: completedPayments,
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      name: 'Pending',
      value: pendingPayments,
      icon: Clock,
      color: 'text-yellow-500'
    }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Rent Collection & Payments</h1>
          <p className="text-muted-foreground">Automated rent collection, payment tracking, and financial overview</p>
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

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Recent rent payments and transaction details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payments.map((payment) => (
                <div key={payment.paymentId} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <CreditCard className="h-8 w-8 text-accent" />
                    <div>
                      <p className="font-medium">Lease #{payment.leaseId}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(payment.paymentDate).toLocaleDateString()} • {payment.paymentMethod.toUpperCase()}
                      </p>
                      {payment.late && (
                        <p className="text-xs text-red-500">Late payment • ${payment.lateFee} late fee</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="font-bold text-lg">${payment.amount.toLocaleString()}</p>
                      {payment.lateFee && (
                        <p className="text-sm text-red-500">+${payment.lateFee} late fee</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(payment.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        payment.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : payment.status === 'failed'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {payment.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Auto-Pay Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Auto-Pay Settings</CardTitle>
              <CardDescription>Manage automatic rent collection preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-collect rent</p>
                    <p className="text-sm text-muted-foreground">Automatically charge rent on due date</p>
                  </div>
                  <div className="w-12 h-6 bg-accent rounded-full flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full ml-1 shadow-sm"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Late fee automation</p>
                    <p className="text-sm text-muted-foreground">Apply late fees after grace period</p>
                  </div>
                  <div className="w-12 h-6 bg-accent rounded-full flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full ml-1 shadow-sm"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Payment reminders</p>
                    <p className="text-sm text-muted-foreground">Send reminder emails before due date</p>
                  </div>
                  <div className="w-12 h-6 bg-accent rounded-full flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full ml-1 shadow-sm"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Accepted payment options for tenants</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <CreditCard className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">ACH Bank Transfer</p>
                    <p className="text-sm text-muted-foreground">Low fees, 2-3 business days</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                    <CreditCard className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Debit/Credit Card</p>
                    <p className="text-sm text-muted-foreground">Instant processing, higher fees</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Digital Wallet</p>
                    <p className="text-sm text-muted-foreground">PayPal, Apple Pay, Google Pay</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}