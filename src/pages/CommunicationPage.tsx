import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { MessageSquare, Bot, User, Send, Clock } from 'lucide-react';

const aiResponses = {
  'rent': 'Rent is due on the 1st of each month. You can pay online through your tenant portal using ACH or card. Auto-pay is available for convenience.',
  'maintenance': 'To submit a maintenance request, log into your tenant portal and click "New Request" in the maintenance section. Please include photos if possible.',
  'lease': 'Your lease information is available in your tenant portal. For specific questions about lease terms, please contact your landlord directly.',
  'contact': 'You can reach your landlord through this portal, by phone, or email. For emergencies, please call the emergency maintenance line.',
  'default': 'I can help you with questions about rent payments, maintenance requests, lease information, and contact details. What would you like to know?'
};

export default function CommunicationPage() {
  const { communications, addCommunication } = useData();
  const [message, setMessage] = useState('');
  const [selectedTenant] = useState('t1'); // Mock selected tenant

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    addCommunication({
      tenantId: selectedTenant,
      message: message.trim(),
      type: 'inquiry',
      senderType: 'user'
    });

    // Generate AI response
    const messageWords = message.toLowerCase();
    let response = aiResponses.default;
    
    if (messageWords.includes('rent') || messageWords.includes('payment')) {
      response = aiResponses.rent;
    } else if (messageWords.includes('maintenance') || messageWords.includes('repair')) {
      response = aiResponses.maintenance;
    } else if (messageWords.includes('lease') || messageWords.includes('contract')) {
      response = aiResponses.lease;
    } else if (messageWords.includes('contact') || messageWords.includes('phone') || messageWords.includes('email')) {
      response = aiResponses.contact;
    }

    // Add AI response after a short delay
    setTimeout(() => {
      addCommunication({
        tenantId: selectedTenant,
        message: response,
        type: 'faq',
        senderType: 'ai'
      });
    }, 1000);

    setMessage('');
  };

  const quickActions = [
    { text: 'How do I pay rent?', key: 'rent' },
    { text: 'Submit maintenance request', key: 'maintenance' },
    { text: 'View lease details', key: 'lease' },
    { text: 'Contact landlord', key: 'contact' }
  ];

  const handleQuickAction = (key: string) => {
    const actionTexts = {
      'rent': 'How do I pay my rent?',
      'maintenance': 'How do I submit a maintenance request?',
      'lease': 'Where can I view my lease details?',
      'contact': 'How can I contact my landlord?'
    };
    setMessage(actionTexts[key] || '');
  };

  const totalMessages = communications.length;
  const aiMessages = communications.filter(c => c.senderType === 'ai').length;
  const userMessages = communications.filter(c => c.senderType === 'user').length;
  const resolvedIssues = communications.filter(c => c.resolved).length;

  const stats = [
    {
      name: 'Total Messages',
      value: totalMessages,
      icon: MessageSquare,
      color: 'text-blue-500'
    },
    {
      name: 'AI Responses',
      value: aiMessages,
      icon: Bot,
      color: 'text-purple-500'
    },
    {
      name: 'User Messages',
      value: userMessages,
      icon: User,
      color: 'text-green-500'
    },
    {
      name: 'Resolved',
      value: resolvedIssues,
      icon: Clock,
      color: 'text-orange-500'
    }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Communication Hub</h1>
          <p className="text-muted-foreground">24/7 AI-powered tenant support and communication management</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot className="h-5 w-5 text-accent" />
                  <span>AI Assistant Chat</span>
                </CardTitle>
                <CardDescription>Ask questions about rent, maintenance, lease terms, and more</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {communications.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">
                      <Bot className="h-12 w-12 mx-auto mb-4 text-accent" />
                      <p>Hi! I'm your AI assistant. How can I help you today?</p>
                    </div>
                  )}
                  
                  {communications.map((comm) => (
                    <div key={comm.communicationId} className={`flex ${comm.senderType === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-lg ${
                        comm.senderType === 'user' 
                          ? 'bg-accent text-accent-foreground ml-4' 
                          : 'bg-muted text-muted-foreground mr-4'
                      }`}>
                        <div className="flex items-center space-x-2 mb-1">
                          {comm.senderType === 'user' ? (
                            <User className="h-4 w-4" />
                          ) : (
                            <Bot className="h-4 w-4" />
                          )}
                          <span className="text-xs opacity-70">
                            {new Date(comm.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm">{comm.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="border-t p-4">
                  <p className="text-sm text-muted-foreground mb-2">Quick actions:</p>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {quickActions.map((action) => (
                      <Button
                        key={action.key}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickAction(action.key)}
                        className="text-xs"
                      >
                        {action.text}
                      </Button>
                    ))}
                  </div>

                  {/* Message Input */}
                  <form onSubmit={handleSendMessage} className="flex space-x-2">
                    <Input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1"
                    />
                    <Button type="submit" size="icon" disabled={!message.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Features */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Capabilities</CardTitle>
                <CardDescription>What the AI assistant can help with</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Rent payment information</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Maintenance request guidance</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Lease information lookup</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Contact information</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Property rules and policies</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Community resources</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Response Time</CardTitle>
                <CardDescription>AI assistant performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Average Response</span>
                    <span className="text-sm font-medium">< 1 second</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Availability</span>
                    <span className="text-sm font-medium">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Accuracy Rate</span>
                    <span className="text-sm font-medium">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Escalation Rate</span>
                    <span className="text-sm font-medium">5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}