import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

export default function StarRating({ rating, maxRating = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxRating }, (_, i) => {
        const filled = i < Math.floor(rating);
        const partial = i === Math.floor(rating) && rating % 1 !== 0;
        
        return (
          <Star
            key={i}
            className={`h-4 w-4 ${
              filled
                ? 'fill-warning text-warning'
                : partial
                ? 'fill-warning/50 text-warning'
                : 'fill-muted text-muted'
            }`}
          />
        );
      })}
      <span className="ml-1 text-sm font-medium">{rating.toFixed(1)}</span>
    </div>
  );
}
