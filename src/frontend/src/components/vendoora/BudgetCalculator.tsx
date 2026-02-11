import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import SectionShell from './SectionShell';

export default function BudgetCalculator() {
  const [guests, setGuests] = useState('');
  const [venuePrice, setVenuePrice] = useState('');
  const [cateringPerHead, setCateringPerHead] = useState('');
  const [decorationPrice, setDecorationPrice] = useState('');
  const [total, setTotal] = useState<number | null>(null);

  const calculateBudget = () => {
    const guestsNum = parseInt(guests) || 0;
    const venueNum = parseInt(venuePrice) || 0;
    const cateringNum = parseInt(cateringPerHead) || 0;
    const decorationNum = parseInt(decorationPrice) || 0;

    const totalBudget = venueNum + (cateringNum * guestsNum) + decorationNum;
    setTotal(totalBudget);
  };

  return (
    <section className="py-12 md:py-16">
      <SectionShell>
        <Card className="max-w-2xl mx-auto shadow-soft">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Calculator className="h-6 w-6 text-primary" />
              Budget Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <Label htmlFor="guests">Number of Guests</Label>
                <Input
                  id="guests"
                  type="number"
                  placeholder="e.g., 100"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="venue">Venue Price (₹)</Label>
                <Input
                  id="venue"
                  type="number"
                  placeholder="e.g., 50000"
                  value={venuePrice}
                  onChange={(e) => setVenuePrice(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="catering">Catering per Head (₹)</Label>
                <Input
                  id="catering"
                  type="number"
                  placeholder="e.g., 500"
                  value={cateringPerHead}
                  onChange={(e) => setCateringPerHead(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="decoration">Decoration Price (₹)</Label>
                <Input
                  id="decoration"
                  type="number"
                  placeholder="e.g., 25000"
                  value={decorationPrice}
                  onChange={(e) => setDecorationPrice(e.target.value)}
                />
              </div>
            </div>

            <Button 
              onClick={calculateBudget} 
              className="w-full mb-4"
              size="lg"
            >
              Calculate Total Budget
            </Button>

            {total !== null && (
              <div className="bg-primary/10 rounded-lg p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">Estimated Total Budget</p>
                <p className="text-4xl font-bold text-primary">
                  ₹{total.toLocaleString('en-IN')}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </SectionShell>
    </section>
  );
}
