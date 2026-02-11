import { useState } from 'react';
import HeaderBar from '../components/vendoora/HeaderBar';
import HeroSection from '../components/vendoora/HeroSection';
import VendorSection from '../components/vendoora/VendorSection';
import MarketplaceSection from '../components/vendoora/MarketplaceSection';
import AboutUsSection from '../components/vendoora/AboutUsSection';
import VibeReelsTray from '../components/vendoora/VibeReelsTray';
import WhatsAppChatFab from '../components/vendoora/WhatsAppChatFab';
import BudgetCalculatorModal from '../components/vendoora/BudgetCalculatorModal';
import VendorTermsModal from '../components/vendoora/VendorTermsModal';
import LegalModal from '../components/vendoora/LegalModal';
import { categories, vendors, products } from '../data/vendooraMockData';
import { Heart } from 'lucide-react';

interface VendooraLandingPageProps {
  onSwitchToVendor: () => void;
}

export default function VendooraLandingPage({ onSwitchToVendor }: VendooraLandingPageProps) {
  const [location, setLocation] = useState('Mumbai, Maharashtra');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBudgetCalculatorOpen, setIsBudgetCalculatorOpen] = useState(false);
  const [isVendorTermsOpen, setIsVendorTermsOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Mesh gradient decorative blobs */}
      <div className="mesh-gradient-pink top-0 right-0 translate-x-1/4 -translate-y-1/4" />
      <div className="mesh-gradient-peach bottom-1/4 left-0 -translate-x-1/3" />
      <div className="mesh-gradient-teal top-1/2 right-1/4" />
      
      <HeaderBar
        location={location}
        onLocationChange={setLocation}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onVendorModeToggle={onSwitchToVendor}
      />
      
      <main className="pt-24 relative z-10">
        <HeroSection 
          categories={categories}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <VibeReelsTray />
        
        <VendorSection 
          vendors={vendors}
          isVendorMode={false}
        />
        
        <MarketplaceSection products={products} />
        
        <AboutUsSection />
        
        <footer className="bg-card/50 backdrop-blur-sm border-t mt-16 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
              <div className="flex gap-6">
                <button
                  onClick={() => setIsVendorTermsOpen(true)}
                  className="hover:text-primary transition-colors"
                >
                  Vendor Terms & Conditions
                </button>
                <button
                  onClick={() => setIsLegalOpen(true)}
                  className="hover:text-primary transition-colors"
                >
                  Legal
                </button>
              </div>
              <div className="text-center">
                <p>© {new Date().getFullYear()} VENDOORA. All rights reserved.</p>
                <p className="mt-2 flex items-center justify-center gap-1">
                  Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
                  <a 
                    href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    caffeine.ai
                  </a>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
      
      <WhatsAppChatFab onCalculatorClick={() => setIsBudgetCalculatorOpen(true)} />
      
      <BudgetCalculatorModal 
        open={isBudgetCalculatorOpen}
        onOpenChange={setIsBudgetCalculatorOpen}
      />
      
      <VendorTermsModal
        open={isVendorTermsOpen}
        onOpenChange={setIsVendorTermsOpen}
      />
      
      <LegalModal
        open={isLegalOpen}
        onOpenChange={setIsLegalOpen}
      />
    </div>
  );
}
