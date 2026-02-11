import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface LocationPickerProps {
  location: string;
  onLocationChange: (location: string) => void;
}

const cities = [
  'Mumbai, Maharashtra',
  'Delhi, NCR',
  'Bangalore, Karnataka',
  'Hyderabad, Telangana',
  'Chennai, Tamil Nadu',
  'Kolkata, West Bengal',
  'Pune, Maharashtra',
  'Ahmedabad, Gujarat',
  'Jaipur, Rajasthan',
  'Lucknow, Uttar Pradesh',
];

export default function LocationPicker({ location, onLocationChange }: LocationPickerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="gap-2 text-sm font-normal">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="hidden sm:inline">{location}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="start">
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Select Location</h4>
            <Select value={location} onValueChange={(value) => {
              onLocationChange(value);
              setOpen(false);
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="pt-2 border-t">
            <Button 
              variant="outline" 
              className="w-full gap-2" 
              disabled
              title="GPS location is not available in this version"
            >
              <Navigation className="h-4 w-4" />
              Use current location (Not available)
            </Button>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              GPS location feature is not available. Please select manually.
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
