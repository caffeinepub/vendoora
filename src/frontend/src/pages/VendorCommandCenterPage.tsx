import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import VendorAnalyticsRow from '../components/vendoora/vendor/VendorAnalyticsRow';
import InventoryFeed from '../components/vendoora/vendor/InventoryFeed';
import VibeReelsManager from '../components/vendoora/vendor/VibeReelsManager';
import SecondaryMarketSellerSuite from '../components/vendoora/vendor/SecondaryMarketSellerSuite';
import OrderLogisticsTracking from '../components/vendoora/vendor/OrderLogisticsTracking';
import { useState } from 'react';

interface VendorCommandCenterPageProps {
  onBackToUser: () => void;
}

export default function VendorCommandCenterPage({ onBackToUser }: VendorCommandCenterPageProps) {
  const [acceptingBookings, setAcceptingBookings] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <header className="glass-heavy border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            {/* Back to User Mode */}
            <Button
              onClick={onBackToUser}
              variant="ghost"
              className="glass-morphic gap-2 hover:glow-holographic"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to User Mode</span>
            </Button>

            {/* Accepting Bookings Toggle */}
            <div className={`flex items-center gap-3 glass-morphic px-4 py-2.5 rounded-full transition-all duration-300 ${acceptingBookings ? 'glow-neon-mint' : ''}`}>
              <Switch
                id="accepting-bookings"
                checked={acceptingBookings}
                onCheckedChange={setAcceptingBookings}
                className="data-[state=checked]:bg-success"
              />
              <Label htmlFor="accepting-bookings" className="cursor-pointer text-sm font-medium whitespace-nowrap">
                Accepting Bookings
              </Label>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Bento Analytics Row */}
        <VendorAnalyticsRow />

        {/* Inventory Feed */}
        <InventoryFeed />

        {/* Vibe Reels Manager */}
        <VibeReelsManager />

        {/* Secondary Market Seller Suite */}
        <SecondaryMarketSellerSuite />

        {/* Order & Logistics Tracking */}
        <OrderLogisticsTracking />
      </main>
    </div>
  );
}
