import { Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import LocationPicker from './LocationPicker';

interface HeaderBarProps {
  location: string;
  onLocationChange: (location: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onVendorModeToggle: () => void;
}

export default function HeaderBar({
  location,
  onLocationChange,
  searchQuery,
  onSearchChange,
  onVendorModeToggle,
}: HeaderBarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-morphic shadow-sm">
      <div className="container mx-auto px-4 py-6 md:py-7">
        <div className="flex items-center justify-between gap-4 md:gap-6">
          {/* Left Cluster: VENDOORA Wordmark + Account Icon */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-gradient-royal-purple">
              VENDOORA
            </h1>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-10 w-10 md:h-11 md:w-11"
              aria-label="Account"
            >
              <User className="h-5 w-5 md:h-5 md:w-5" />
            </Button>
          </div>

          {/* Center Section: Location + Search */}
          <div className="hidden md:flex flex-1 items-center gap-3 max-w-3xl mx-auto">
            <LocationPicker location={location} onLocationChange={onLocationChange} />
            
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Find Services or Products"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-11 h-12 rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Vendor Mode Toggle - Right */}
          <div 
            className="flex items-center gap-2 glass-morphic px-4 py-2.5 rounded-full flex-shrink-0 transition-all duration-300"
            data-active="false"
          >
            <Switch
              id="vendor-mode"
              onCheckedChange={(checked) => {
                const container = document.querySelector('[data-active]');
                if (container) {
                  container.setAttribute('data-active', checked.toString());
                }
                onVendorModeToggle();
              }}
              className="data-[state=checked]:bg-success data-[state=checked]:shadow-[0_0_20px_oklch(var(--success)/0.6)]"
            />
            <Label htmlFor="vendor-mode" className="cursor-pointer text-sm font-medium whitespace-nowrap hidden sm:inline">
              Switch to Vendor
            </Label>
          </div>
        </div>

        {/* Mobile Search - Below on small screens */}
        <div className="md:hidden mt-4 flex items-center gap-3">
          <LocationPicker location={location} onLocationChange={onLocationChange} />
          
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Find Services or Products"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-11 h-11 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
