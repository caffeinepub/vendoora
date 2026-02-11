import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Product } from '../../data/vendooraMockData';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="w-64 flex-shrink-0 overflow-hidden hover:shadow-soft transition-shadow duration-200 hover-holographic">
      <div className="relative h-48 bg-gradient-to-br from-muted to-muted/50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <Badge 
          className="absolute top-3 left-3 bg-warning text-white border-0"
        >
          {product.condition}
        </Badge>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold mb-1 line-clamp-2">{product.name}</h3>
        
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="h-3 w-3" />
          {product.location}
        </div>

        <div className="flex items-center justify-between mb-3">
          <p className="text-2xl font-bold text-primary">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
        </div>

        <Button className="w-full" variant="outline" size="sm">
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
