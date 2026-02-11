export function calculateAISuggestedPrice(
  condition: 'Mint' | 'Excellent' | 'Good' | 'Fair',
  ageInYears: number
): number {
  // Base price for reference (assuming a typical event equipment item)
  const basePrice = 10000;
  
  // Condition multipliers
  const conditionMultipliers = {
    'Mint': 0.85,
    'Excellent': 0.70,
    'Good': 0.55,
    'Fair': 0.35,
  };
  
  // Age depreciation: 8% per year
  const ageDepreciation = Math.pow(0.92, ageInYears);
  
  // Calculate suggested price
  const suggestedPrice = basePrice * conditionMultipliers[condition] * ageDepreciation;
  
  // Round to nearest 100
  return Math.round(suggestedPrice / 100) * 100;
}
