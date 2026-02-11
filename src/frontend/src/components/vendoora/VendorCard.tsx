import { MapPin, BadgeCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StarRating from './StarRating';
import { Vendor } from '../../data/vendooraMockData';

interface VendorCardProps {
  vendor: Vendor;
}

export default function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-soft transition-shadow duration-200 hover-holographic">
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5">
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        {vendor.verified && (
          <Badge className="absolute top-3 right-3 bg-success text-white gap-1 border-0">
            <BadgeCheck className="h-3 w-3" />
            Verified
          </Badge>
        )}
      </div>
      
      <CardContent className="p-5">
        <div className="mb-3">
          <h3 className="font-semibold text-lg mb-1">{vendor.name}</h3>
          <p className="text-sm text-muted-foreground">{vendor.category}</p>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={vendor.rating} />
          <span className="text-sm text-muted-foreground">
            ({vendor.reviewCount} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mb-4 pb-4 border-b">
          <div>
            <p className="text-xs text-muted-foreground">Starting Price</p>
            <p className="text-lg font-bold text-primary">₹{vendor.startingPrice.toLocaleString('en-IN')}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Distance</p>
            <div className="flex items-center gap-1 text-sm font-medium">
              <MapPin className="h-3 w-3 text-primary" />
              {vendor.distance} KM
            </div>
          </div>
        </div>

        <Button className="w-full" variant="default">
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
