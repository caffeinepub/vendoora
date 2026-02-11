import { TrendingUp, MessageSquare, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function VendorAnalyticsRow() {
  // Mock data
  const monthlyEarnings = 125000;
  const activeInquiries = 8;
  const rating = 4.7;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Monthly Earnings Card */}
      <Card className="glass-heavy border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-heading flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Monthly Earnings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-mono-numbers font-bold text-primary mb-4">
            ₹{monthlyEarnings.toLocaleString('en-IN')}
          </p>
          {/* Simple holographic line graph */}
          <svg className="w-full h-16" viewBox="0 0 200 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="oklch(var(--electric-purple))" stopOpacity="0.8" />
                <stop offset="50%" stopColor="oklch(var(--primary))" stopOpacity="0.8" />
                <stop offset="100%" stopColor="oklch(var(--holographic-silver))" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <polyline
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3"
              points="0,50 25,45 50,35 75,40 100,25 125,30 150,20 175,15 200,10"
            />
          </svg>
        </CardContent>
      </Card>

      {/* Active Inquiries Card */}
      <Card className="glass-heavy border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-heading flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Active Inquiries
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <p className="text-4xl font-mono-numbers font-bold text-primary">
              {activeInquiries}
            </p>
            <Badge className="pulse-badge bg-primary/20 text-primary border-primary/40">
              New
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Rating Card */}
      <Card className="glass-heavy border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-heading flex items-center gap-2">
            <Star className="h-5 w-5 text-warning fill-warning" />
            Your Rating
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <p className="text-4xl font-mono-numbers font-bold text-primary">
              {rating}
            </p>
            {rating > 4.5 && (
              <Badge className="bg-success text-white border-0">
                Top Rated
              </Badge>
            )}
          </div>
          <div className="flex gap-1 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${
                  star <= Math.floor(rating)
                    ? 'text-warning fill-warning'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
