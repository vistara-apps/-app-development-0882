import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { UserCheck, Plus, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function ScreeningPage() {
  const { screeningReports, addScreeningReport } = useData();
  const [showNewForm, setShowNewForm] = useState(false);
  const [formData, setFormData] = useState({
    tenantId: '',
    tenantName: '',
    tenantEmail: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock screening process
    addScreeningReport({
      tenantId: Date.now().toString(),
      creditScore: Math.floor(Math.random() * 300) + 550, // Random score between 550-850
      backgroundCheck: Math.random() > 0.2 ? 'pass' : 'fail',
      evictionHistory: Math.random() > 0.1 ? 'clean' : 'found',
      incomeVerification: Math.random() > 0.15 ? 'verified' : 'failed',
      status: 'completed'
    });

    setShowNewForm(false);
    setFormData({ tenantId: '', tenantName: '', tenantEmail: '' });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <XCircle className="h-5 w-5 text-red-500" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-500';
    if (score >= 650) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getRecommendation = (report: any) => {
    const hasGoodCredit = report.creditScore >= 650;
    const passedBackground = report.backgroundCheck === 'pass';
    const cleanEviction = report.evictionHistory === 'clean';
    const verifiedIncome = report.incomeVerification === 'verified';

    const passedChecks = [hasGoodCredit, passedBackground, cleanEviction, verifiedIncome].filter(Boolean).length;
    
    if (passedChecks >= 3) return { status: 'approved', text: 'Recommended for approval' };
    if (passedChecks >= 2) return { status: 'review', text: 'Requires manual review' };
    return { status: 'rejected', text: 'Not recommended' };
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Tenant Screening</h1>
            <p className="text-muted-foreground">Automated credit checks, background verification, and eviction history</p>
          </div>
          <Button onClick={() => setShowNewForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Screening
          </Button>
        </div>

        {showNewForm && (
          <Card>
            <CardHeader>
              <CardTitle>New Tenant Screening</CardTitle>
              <CardDescription>Enter tenant information to begin automated screening process</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Tenant Name</label>
                    <Input
                      value={formData.tenantName}
                      onChange={(e) => setFormData(prev => ({ ...prev, tenantName: e.target.value }))}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <Input
                      type="email"
                      value={formData.tenantEmail}
                      onChange={(e) => setFormData(prev => ({ ...prev, tenantEmail: e.target.value }))}
                      placeholder="john.doe@email.com"
                      required
                    />
                  </div>
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Screening Includes:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Credit score and credit history report</li>
                    <li>• Criminal background check</li>
                    <li>• Eviction history search</li>
                    <li>• Income verification</li>
                  </ul>
                </div>

                <div className="flex gap-2">
                  <Button type="submit">Start Screening</Button>
                  <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {screeningReports.map((report) => {
            const recommendation = getRecommendation(report);
            
            return (
              <Card key={report.reportId}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <UserCheck className="h-8 w-8 text-accent" />
                      <div>
                        <CardTitle className="text-lg">Screening Report #{report.reportId}</CardTitle>
                        <CardDescription>Generated {new Date(report.generatedDate).toLocaleDateString()}</CardDescription>
                      </div>
                    </div>
                    {getStatusIcon(report.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Credit Score */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Credit Score</span>
                      <span className={`text-lg font-bold ${getScoreColor(report.creditScore || 0)}`}>
                        {report.creditScore || 'N/A'}
                      </span>
                    </div>

                    {/* Background Check */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Background Check</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        report.backgroundCheck === 'pass' 
                          ? 'bg-green-100 text-green-800' 
                          : report.backgroundCheck === 'fail'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.backgroundCheck}
                      </span>
                    </div>

                    {/* Eviction History */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Eviction History</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        report.evictionHistory === 'clean' 
                          ? 'bg-green-100 text-green-800' 
                          : report.evictionHistory === 'found'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.evictionHistory}
                      </span>
                    </div>

                    {/* Income Verification */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Income Verification</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        report.incomeVerification === 'verified' 
                          ? 'bg-green-100 text-green-800' 
                          : report.incomeVerification === 'failed'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.incomeVerification}
                      </span>
                    </div>

                    {/* Recommendation */}
                    <div className="pt-3 border-t">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">AI Recommendation</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          recommendation.status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : recommendation.status === 'review'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {recommendation.text}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {screeningReports.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <UserCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No screening reports yet</h3>
              <p className="text-muted-foreground mb-4">Start your first tenant screening to see automated reports here</p>
              <Button onClick={() => setShowNewForm(true)}>
                Start First Screening
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}