import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

export default function OrderLogisticsTracking() {
  const [otp, setOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  // Mock upcoming event (2 hours from now for demo)
  const nextEventTime = new Date(Date.now() + 1.5 * 60 * 60 * 1000);
  const [timeRemaining, setTimeRemaining] = useState('');
  const [isWithinTwoHours, setIsWithinTwoHours] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = nextEventTime.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeRemaining('Event started');
        setIsWithinTwoHours(true);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeRemaining(`${hours}h ${minutes}m`);
        setIsWithinTwoHours(diff <= 2 * 60 * 60 * 1000);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setOtpVerified(true);
      setTimeout(() => {
        setOtpVerified(false);
        setOtp('');
      }, 3000);
    }
  };

  // Mock events
  const upcomingEvents = [
    { id: 1, name: 'Wedding Reception - Sharma Family', venue: 'Grand Palace Hotel', time: nextEventTime },
    { id: 2, name: 'Corporate Event - Tech Summit', venue: 'Convention Center', time: new Date(Date.now() + 5 * 60 * 60 * 1000) },
    { id: 3, name: 'Birthday Party - Rohan', venue: 'Garden Villa', time: new Date(Date.now() + 24 * 60 * 60 * 1000) },
  ];

  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">Order & Logistics Tracking</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline View */}
        <Card className="glass-heavy border-primary/20">
          <CardHeader>
            <CardTitle className="font-heading">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={event.id} className="relative pl-8 pb-6 last:pb-0">
                {/* Timeline line */}
                {index < upcomingEvents.length - 1 && (
                  <div className="absolute left-2 top-6 bottom-0 w-0.5 bg-border" />
                )}
                
                {/* Timeline dot */}
                <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 ${
                  index === 0 && isWithinTwoHours 
                    ? 'bg-destructive border-destructive' 
                    : 'bg-primary border-primary'
                }`} />
                
                <div className="glass-morphic p-4 rounded-lg">
                  <h4 className="font-semibold mb-1">{event.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{event.venue}</p>
                  
                  {index === 0 && (
                    <div className={`flex items-center gap-2 text-sm font-medium ${
                      isWithinTwoHours ? 'text-destructive' : 'text-primary'
                    }`}>
                      {isWithinTwoHours ? (
                        <AlertCircle className="h-4 w-4" />
                      ) : (
                        <Clock className="h-4 w-4" />
                      )}
                      {timeRemaining}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* OTP Verification */}
        <Card className="glass-heavy border-primary/20">
          <CardHeader>
            <CardTitle className="font-heading">Service Completion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter the customer's OTP to confirm service completion and release funds.
            </p>
            
            <div className="space-y-4">
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <Button 
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6 || otpVerified}
                className="w-full"
              >
                {otpVerified ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Verified Successfully
                  </>
                ) : (
                  'Verify & Complete Service'
                )}
              </Button>

              {otpVerified && (
                <div className="glass-morphic p-4 rounded-lg border border-success/30 bg-success/10">
                  <p className="text-sm text-success font-medium">
                    ✓ Service marked as complete. Funds will be released within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
