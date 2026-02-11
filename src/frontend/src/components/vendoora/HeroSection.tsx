import CategoryGrid from './CategoryGrid';
import SectionShell from './SectionShell';
import { Category } from '../../data/vendooraMockData';

interface HeroSectionProps {
  categories: Category[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function HeroSection({ categories }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-b from-primary/5 to-transparent pt-32 md:pt-36 pb-16 md:pb-20">
      <SectionShell>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 text-balance">
            <span className="font-heading font-extrabold">Plan Your Events, </span>
            <span className="font-serif-italic font-normal">Pocket-Friendly Prices.</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Find trusted vendors and quality products for your perfect event.
          </p>
        </div>

        <CategoryGrid categories={categories} />
      </SectionShell>
    </section>
  );
}
