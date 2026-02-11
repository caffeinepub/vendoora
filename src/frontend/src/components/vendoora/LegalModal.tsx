import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface LegalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function LegalModal({ open, onOpenChange }: LegalModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] rounded-[2rem]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading font-bold">
            Legal Information
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <section>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Terms of Service
              </h3>
              <p>
                By using VENDOORA, you agree to our terms of service. We provide a platform connecting event service providers with customers. VENDOORA acts as a facilitator and is not directly responsible for the services provided by vendors.
              </p>
            </section>

            <section>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Privacy Policy
              </h3>
              <p>
                We respect your privacy and are committed to protecting your personal data. Information collected is used solely for providing and improving our services. We do not sell or share your data with third parties without consent.
              </p>
            </section>

            <section>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Liability
              </h3>
              <p>
                VENDOORA is not liable for any disputes between customers and vendors. All transactions and agreements are between the customer and the vendor. We recommend reviewing vendor profiles and ratings before booking.
              </p>
            </section>

            <section>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                Contact
              </h3>
              <p>
                For legal inquiries or concerns, please contact us through our support channels.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
