import SectionShell from './SectionShell';
import HorizontalScroller from './HorizontalScroller';
import ProductCard from './ProductCard';
import { Product } from '../../data/vendooraMockData';

interface MarketplaceSectionProps {
  products: Product[];
}

export default function MarketplaceSection({ products }: MarketplaceSectionProps) {
  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <SectionShell>
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Secondary Market
          </h2>
          <p className="text-muted-foreground">
            Pre-owned event equipment from verified vendors
          </p>
        </div>

        <HorizontalScroller>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </HorizontalScroller>
      </SectionShell>
    </section>
  );
}
