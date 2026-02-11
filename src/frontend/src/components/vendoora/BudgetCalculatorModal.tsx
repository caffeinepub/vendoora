import { useState } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import DonutChart from './DonutChart';
import { calculateBudget } from './budgetCalculatorModel';
import { categories } from '../../data/vendooraMockData';

interface BudgetCalculatorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type EventType = 'birthday' | 'wedding' | 'religious' | 'corporate';
type QualityTier = 'budget' | 'standard' | 'premium';

export default function BudgetCalculatorModal({ open, onOpenChange }: BudgetCalculatorModalProps) {
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState<EventType | null>(null);
  const [guestCount, setGuestCount] = useState(100);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [qualityTier, setQualityTier] = useState<QualityTier | null>(null);

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const resetForm = () => {
    setStep(1);
    setEventType(null);
    setGuestCount(100);
    setSelectedServices([]);
    setQualityTier(null);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(resetForm, 300);
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const estimate = eventType && qualityTier
    ? calculateBudget(eventType, guestCount, selectedServices, qualityTier)
    : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-morphic rounded-[2rem] p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-heading font-bold">Budget Calculator</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <Progress value={progress} className="h-2 mt-4" />
        </DialogHeader>

        <div className="px-6 pb-6">
          {/* Step 1: Event Type */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-heading font-semibold mb-2">What's the vibe?</h3>
                <p className="text-sm text-muted-foreground">Select your event type</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'birthday', label: 'Birthday/Private Party', emoji: '🎂' },
                  { id: 'wedding', label: 'Wedding/Engagement', emoji: '💍' },
                  { id: 'religious', label: 'Religious/Community', emoji: '🕉️' },
                  { id: 'corporate', label: 'Corporate/Other', emoji: '💼' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setEventType(type.id as EventType)}
                    className={`p-6 rounded-[2rem] border-2 transition-all ${
                      eventType === type.id
                        ? 'border-neonGreen bg-neonGreen/10 shadow-soft'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    <div className="text-4xl mb-2">{type.emoji}</div>
                    <div className="text-sm font-medium">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Guest Count */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-heading font-semibold mb-2">How many guests are joining?</h3>
                <p className="text-sm text-muted-foreground">Adjust the slider to set guest count</p>
              </div>

              <div className="space-y-8 py-8">
                <div className="text-center">
                  <div className="text-6xl font-heading font-bold text-primary mb-2">{guestCount}</div>
                  <div className="text-sm text-muted-foreground">Guests</div>
                </div>

                <div className="space-y-4">
                  <Slider
                    value={[guestCount]}
                    onValueChange={(value) => setGuestCount(value[0])}
                    min={1}
                    max={1000}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>1</span>
                    <span>250</span>
                    <span>500</span>
                    <span>750</span>
                    <span>1000</span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: 'Micro', value: 25, range: '1-50' },
                    { label: 'Small', value: 125, range: '50-200' },
                    { label: 'Medium', value: 350, range: '200-500' },
                    { label: 'Grand', value: 750, range: '500+' },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => setGuestCount(preset.value)}
                      className="p-3 rounded-[1rem] border border-border hover:border-primary transition-colors"
                    >
                      <div className="text-sm font-medium">{preset.label}</div>
                      <div className="text-xs text-muted-foreground">{preset.range}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Service Selection */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-heading font-semibold mb-2">What do you need from us?</h3>
                <p className="text-sm text-muted-foreground">Select all services you need</p>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => toggleService(category.id)}
                    className={`p-4 rounded-[1.5rem] border-2 transition-all ${
                      selectedServices.includes(category.id)
                        ? 'border-neonGreen bg-neonGreen/10 shadow-[0_0_20px_rgba(0,255,0,0.3)]'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    <img
                      src={category.iconPath}
                      alt={category.label}
                      className="w-12 h-12 mx-auto mb-2 object-contain"
                    />
                    <div className="text-xs font-medium text-center">{category.label}</div>
                  </button>
                ))}
              </div>

              <p className="text-xs text-center text-muted-foreground">
                {selectedServices.length} service{selectedServices.length !== 1 ? 's' : ''} selected
              </p>
            </div>
          )}

          {/* Step 4: Quality Tier */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-heading font-semibold mb-2">Choose your style:</h3>
                <p className="text-sm text-muted-foreground">Select quality tier</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'budget', label: 'Budget', desc: 'Essential services, best price' },
                  { id: 'standard', label: 'Standard', desc: 'Best-selling, high-quality vendors' },
                  { id: 'premium', label: 'Premium', desc: 'Top-tier decor and luxury catering' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setQualityTier(tier.id as QualityTier)}
                    className={`w-full p-6 rounded-[2rem] border-2 text-left transition-all ${
                      qualityTier === tier.id
                        ? 'border-neonGreen bg-neonGreen/10 shadow-soft'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    <div className="font-heading font-semibold text-lg mb-1">{tier.label}</div>
                    <div className="text-sm text-muted-foreground">{tier.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && estimate && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-heading font-semibold mb-2">Your Event Budget</h3>
                <p className="text-sm text-muted-foreground">Estimated cost breakdown</p>
              </div>

              <div className="bg-primary/5 rounded-[2rem] p-8 text-center">
                <div className="text-sm text-muted-foreground mb-2">Total Estimate</div>
                <div className="text-4xl font-heading font-bold text-primary mb-4">
                  ₹{estimate.min.toLocaleString('en-IN')} - ₹{estimate.max.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-success">
                  Event Managers would charge you ₹{Math.round(estimate.max * 0.3).toLocaleString('en-IN')} more. You save 30% by booking direct here!
                </div>
              </div>

              <div className="flex justify-center">
                <DonutChart data={estimate.breakdown} />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Cost Breakdown:</Label>
                {estimate.breakdown.map((item) => (
                  <div key={item.name} className="flex justify-between items-center p-3 rounded-[1rem] bg-muted/50">
                    <span className="text-sm">{item.name}</span>
                    <span className="text-sm font-medium">{item.percentage}%</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleClose}
                className="w-full h-14 rounded-full text-base bg-primary hover:bg-primary/90"
              >
                Book These Vendors Now
              </Button>
            </div>
          )}

          {/* Navigation */}
          {step < 5 && (
            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1 h-12 rounded-full"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                disabled={
                  (step === 1 && !eventType) ||
                  (step === 3 && selectedServices.length === 0) ||
                  (step === 4 && !qualityTier)
                }
                className="flex-1 h-12 rounded-full bg-primary hover:bg-primary/90"
              >
                Continue
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
