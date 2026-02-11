type EventType = 'birthday' | 'wedding' | 'religious' | 'corporate';
type QualityTier = 'budget' | 'standard' | 'premium';

interface BudgetEstimate {
  min: number;
  max: number;
  breakdown: Array<{
    name: string;
    value: number;
    percentage: number;
  }>;
}

const BASE_COSTS = {
  birthday: { budget: 300, standard: 500, premium: 800 },
  wedding: { budget: 800, standard: 1200, premium: 2000 },
  religious: { budget: 400, standard: 600, premium: 1000 },
  corporate: { budget: 600, standard: 900, premium: 1500 },
};

const SERVICE_MULTIPLIERS: Record<string, number> = {
  '1': 1.5,  // Venues
  '2': 1.8,  // Catering
  '3': 1.2,  // Decor
  '4': 1.3,  // Tent House
  '5': 0.8,  // Cooling
  '6': 1.0,  // Sound/DJ
  '7': 0.9,  // Lighting
  '8': 0.7,  // Manpower
  '9': 1.4,  // Photo/Video
  '10': 0.6, // Mehendi
  '11': 0.5, // Disposables
  '12': 0.8, // Transport
};

export function calculateBudget(
  eventType: EventType,
  guestCount: number,
  selectedServices: string[],
  qualityTier: QualityTier
): BudgetEstimate {
  const baseCostPerGuest = BASE_COSTS[eventType][qualityTier];
  
  const serviceMultiplier = selectedServices.reduce(
    (sum, serviceId) => sum + (SERVICE_MULTIPLIERS[serviceId] || 1),
    0
  ) / Math.max(selectedServices.length, 1);

  const baseTotal = baseCostPerGuest * guestCount * serviceMultiplier;
  const min = Math.round(baseTotal * 0.85);
  const max = Math.round(baseTotal * 1.15);

  // Create breakdown
  const serviceNames: Record<string, string> = {
    '1': 'Venues',
    '2': 'Catering',
    '3': 'Decor',
    '4': 'Tent House',
    '5': 'Cooling',
    '6': 'Sound/DJ',
    '7': 'Lighting',
    '8': 'Manpower',
    '9': 'Photo/Video',
    '10': 'Mehendi',
    '11': 'Disposables',
    '12': 'Transport',
  };

  const breakdown = selectedServices.slice(0, 5).map((serviceId) => {
    const multiplier = SERVICE_MULTIPLIERS[serviceId] || 1;
    const value = Math.round((multiplier / serviceMultiplier) * baseTotal);
    const percentage = Math.round((value / baseTotal) * 100);
    return {
      name: serviceNames[serviceId] || 'Service',
      value,
      percentage,
    };
  });

  // Normalize percentages to sum to 100
  const totalPercentage = breakdown.reduce((sum, item) => sum + item.percentage, 0);
  if (totalPercentage !== 100 && breakdown.length > 0) {
    breakdown[0].percentage += 100 - totalPercentage;
  }

  return { min, max, breakdown };
}
