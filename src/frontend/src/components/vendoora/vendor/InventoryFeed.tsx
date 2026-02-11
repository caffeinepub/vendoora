import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Package } from 'lucide-react';

export default function InventoryFeed() {
  const [items] = useState([
    { id: 1, name: 'Premium White Sofas', units: 50, hourlyRate: 500, dailyRate: 3000 },
    { id: 2, name: 'Crystal Chandeliers', units: 20, hourlyRate: 800, dailyRate: 5000 },
    { id: 3, name: 'Round Dining Tables', units: 30, hourlyRate: 300, dailyRate: 2000 },
  ]);

  const [rates, setRates] = useState<Record<number, { hourly: number; daily: number }>>(
    items.reduce((acc, item) => ({
      ...acc,
      [item.id]: { hourly: item.hourlyRate, daily: item.dailyRate }
    }), {})
  );

  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">Inventory Management</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="glass-heavy border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg font-heading flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                {item.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{item.units} units available</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Hourly Rate</span>
                  <span className="text-lg font-mono-numbers font-bold text-primary">
                    ₹{rates[item.id]?.hourly || item.hourlyRate}
                  </span>
                </div>
                <Slider
                  value={[rates[item.id]?.hourly || item.hourlyRate]}
                  onValueChange={(value) => 
                    setRates(prev => ({
                      ...prev,
                      [item.id]: { ...prev[item.id], hourly: value[0] }
                    }))
                  }
                  min={100}
                  max={2000}
                  step={50}
                  className="w-full"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Daily Rate</span>
                  <span className="text-lg font-mono-numbers font-bold text-primary">
                    ₹{rates[item.id]?.daily || item.dailyRate}
                  </span>
                </div>
                <Slider
                  value={[rates[item.id]?.daily || item.dailyRate]}
                  onValueChange={(value) => 
                    setRates(prev => ({
                      ...prev,
                      [item.id]: { ...prev[item.id], daily: value[0] }
                    }))
                  }
                  min={1000}
                  max={10000}
                  step={100}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
