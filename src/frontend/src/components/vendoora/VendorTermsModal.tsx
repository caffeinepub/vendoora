import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2 } from 'lucide-react';

interface VendorTermsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function VendorTermsModal({ open, onOpenChange }: VendorTermsModalProps) {
  const terms = [
    {
      title: 'Verification & Quality',
      content: 'All vendors must provide a valid ID and photos of their actual inventory (Chairs, Tents, Catering setups). \'Fake\' or \'Stock\' photos from the internet will lead to immediate account suspension.',
    },
    {
      title: 'The Price Promise',
      content: 'The price listed on the app must be honored. Vendors cannot demand \'extra\' cash upon arrival unless the user adds more items to the order.',
    },
    {
      title: 'Service Guarantee',
      content: 'Vendors must arrive at the venue at least 2 hours before the event start time.',
    },
    {
      title: 'Commission & Payments',
      content: 'VENDOORA will charge a 10% service fee on every booking. Payments will be released to the vendor within 24 hours after the event is successfully completed.',
    },
    {
      title: 'The \'OLX\' Rule',
      content: 'If selling used event gear (like old sofas or lights), the vendor must clearly state the condition (New/Refurbished/Used).',
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] rounded-[2rem]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading font-bold">
            Vendor Terms & Conditions
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6">
            {terms.map((term, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      {index + 1}. {term.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {term.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
