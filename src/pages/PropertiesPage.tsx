import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Plus, Building, MapPin, Users } from 'lucide-react';

export default function PropertiesPage() {
  const { properties, addProperty } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zipCode: '',
    numberOfUnits: 1,
    unitDetails: [{ unitNumber: '1', rentAmount: 0 }]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProperty({
      ...formData,
      unitDetails: formData.unitDetails.map(unit => ({ ...unit, occupied: false })),
      managerId: '1'
    });
    setShowAddForm(false);
    setFormData({
      address: '',
      city: '',
      state: '',
      zipCode: '',
      numberOfUnits: 1,
      unitDetails: [{ unitNumber: '1', rentAmount: 0 }]
    });
  };

  const addUnit = () => {
    setFormData(prev => ({
      ...prev,
      numberOfUnits: prev.numberOfUnits + 1,
      unitDetails: [...prev.unitDetails, { unitNumber: `${prev.numberOfUnits + 1}`, rentAmount: 0 }]
    }));
  };

  const updateUnit = (index: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      unitDetails: prev.unitDetails.map((unit, i) => 
        i === index ? { ...unit, [field]: value } : unit
      )
    }));
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Properties</h1>
            <p className="text-muted-foreground">Manage your rental properties</p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Property
          </Button>
        </div>

        {showAddForm && (
          <Card>
            <CardHeader>
              <CardTitle>Add New Property</CardTitle>
              <CardDescription>Enter the details for your new rental property</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <Input
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                      placeholder="123 Main St"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <Input
                      value={formData.city}
                      onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                      placeholder="New York"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">State</label>
                    <Input
                      value={formData.state}
                      onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                      placeholder="NY"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Zip Code</label>
                    <Input
                      value={formData.zipCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, zipCode: e.target.value }))}
                      placeholder="10001"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium">Units</label>
                    <Button type="button" variant="outline" size="sm" onClick={addUnit}>
                      <Plus className="h-4 w-4 mr-1" />
                      Add Unit
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.unitDetails.map((unit, index) => (
                      <div key={index} className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Unit Number"
                          value={unit.unitNumber}
                          onChange={(e) => updateUnit(index, 'unitNumber', e.target.value)}
                          required
                        />
                        <Input
                          type="number"
                          placeholder="Rent Amount"
                          value={unit.rentAmount}
                          onChange={(e) => updateUnit(index, 'rentAmount', parseInt(e.target.value) || 0)}
                          required
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="submit">Add Property</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {properties.map((property) => {
            const occupiedUnits = property.unitDetails.filter(unit => unit.occupied).length;
            const occupancyRate = Math.round((occupiedUnits / property.numberOfUnits) * 100);
            
            return (
              <Card key={property.propertyId}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <Building className="h-8 w-8 text-accent" />
                      <div>
                        <CardTitle className="text-lg">{property.address}</CardTitle>
                        <CardDescription className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {property.city}, {property.state} {property.zipCode}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Occupancy</span>
                      </div>
                      <span className="font-medium">{occupiedUnits}/{property.numberOfUnits} ({occupancyRate}%)</span>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Units</h4>
                      <div className="space-y-1">
                        {property.unitDetails.map((unit, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>Unit {unit.unitNumber}</span>
                            <div className="flex items-center space-x-2">
                              <span>${unit.rentAmount}/mo</span>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                unit.occupied 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {unit.occupied ? 'Occupied' : 'Vacant'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}