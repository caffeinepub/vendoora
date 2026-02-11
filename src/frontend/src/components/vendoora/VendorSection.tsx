import SectionShell from './SectionShell';
import VendorCard from './VendorCard';
import { Vendor } from '../../data/vendooraMockData';
import { Badge } from '@/components/ui/badge';

interface VendorSectionProps {
  vendors: Vendor[];
  isVendorMode: boolean;
}

export default function VendorSection({ vendors, isVendorMode }: VendorSectionProps) {
  return (
    <section className="py-12 md:py-16">
      <SectionShell>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Featured Vendors
            </h2>
            <p className="text-muted-foreground">
              Trusted professionals for your event
            </p>
          </div>
          {isVendorMode && (
            <Badge variant="default" className="text-sm px-4 py-2">
              Vendor View Active
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
