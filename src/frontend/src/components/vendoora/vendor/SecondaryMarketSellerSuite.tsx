import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { calculateAISuggestedPrice } from './aiPricing';

export default function SecondaryMarketSellerSuite() {
  const [itemName, setItemName] = useState('');
  const [condition, setCondition] = useState<'Mint' | 'Excellent' | 'Good' | 'Fair'>('Good');
  const [age, setAge] = useState(1);
  const [price, setPrice] = useState('');
  const [suggestedPrice, setSuggestedPrice] = useState(0);

  useEffect(() => {
    if (itemName && age > 0) {
      const suggested = calculateAISuggestedPrice(condition, age);
      setSuggestedPrice(suggested);
    }
  }, [condition, age, itemName]);

  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">Secondary Market Seller Suite</h2>
      
      <Card className="glass-heavy border-primary/20 max-w-2xl">
        <CardHeader>
          <CardTitle className="font-heading">List Used Event Gear</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="item-name">Item Name</Label>
            <Input
              id="item-name"
              placeholder="e.g., Premium White Sofa Set"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="glass-morphic"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="condition">Condition</Label>
              <Select value={condition} onValueChange={(value: any) => setCondition(value)}>
                <SelectTrigger id="condition" className="glass-morphic">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mint">Mint</SelectItem>
                  <SelectItem value="Excellent">Excellent</SelectItem>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age (years)</Label>
              <Input
                id="age"
                type="number"
                min="0"
                max="20"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="glass-morphic"
              />
            </div>
          </div>

          {suggestedPrice > 0 && (
            <div className="glass-morphic p-4 rounded-lg border border-primary/30">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">AI-Suggested Price</span>
              </div>
              <p className="text-3xl font-mono-numbers font-bold text-primary">
                ₹{suggestedPrice.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Based on condition and age
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="price">Your Price</Label>
            <Input
              id="price"
              type="number"
              placeholder="Enter your price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="glass-morphic"
            />
          </div>

          <Button className="w-full">
            List Item for Sale
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
