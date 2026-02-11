export const BRAND_COLORS = {
  primary: 'bg-primary text-primary-foreground',
  primaryText: 'text-primary',
  primaryBg: 'bg-primary/10',
  secondary: 'bg-secondary text-secondary-foreground',
  accent: 'bg-accent text-accent-foreground',
  success: 'bg-success text-white',
  warning: 'bg-warning text-white',
  neonGreen: 'bg-neonGreen text-white',
} as const;

export const SPACING = {
  section: 'py-16 md:py-24',
  sectionSmall: 'py-12 md:py-16',
  card: 'p-6 md:p-8',
  gap: 'gap-6 md:gap-8',
} as const;

export const SHADOWS = {
  card: 'shadow-card hover:shadow-soft',
  soft: 'shadow-soft',
} as const;

export const GLASS = {
  morphic: 'glass-morphic',
} as const;
