import { useState } from 'react';
import { ArrowLeft, Upload, Camera, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface VendorOnboardingPageProps {
  onBackToUser: () => void;
}

export default function VendorOnboardingPage({ onBackToUser }: VendorOnboardingPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // Handle file upload logic here
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-morphic border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackToUser}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to User Mode
            </Button>
            <h1 className="text-2xl font-heading font-bold text-primary">VENDOORA Vendor</h1>
            <div className="w-32" />
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-card border-b py-4">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Verification Progress</span>
              <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="space-y-8">
            {/* Step 1: Business Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-heading font-bold mb-2">Business Information</h2>
                  <p className="text-muted-foreground">Tell us about your business</p>
                </div>

                <div className="glass-morphic rounded-[2rem] p-8 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name *</Label>
                    <Input
                      id="businessName"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Enter your business name"
                      className="h-14 text-base rounded-[2rem]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Service Category *</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="h-14 text-base rounded-[2rem]">
                        <SelectValue placeholder="Select your category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="venues">Venues</SelectItem>
                        <SelectItem value="catering">Catering</SelectItem>
                        <SelectItem value="decor">Decor</SelectItem>
                        <SelectItem value="tent-house">Tent House</SelectItem>
                        <SelectItem value="cooling">Cooling</SelectItem>
                        <SelectItem value="sound-dj">Sound/DJ</SelectItem>
                        <SelectItem value="lighting">Lighting</SelectItem>
                        <SelectItem value="manpower">Manpower</SelectItem>
                        <SelectItem value="photo-video">Photo/Video</SelectItem>
                        <SelectItem value="mehendi">Mehendi</SelectItem>
                        <SelectItem value="disposables">Disposables</SelectItem>
                        <SelectItem value="transport">Transport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Business Description *</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe your services and what makes you unique"
                      className="min-h-32 text-base rounded-[2rem]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Contact Information */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-heading font-bold mb-2">Contact Information</h2>
                  <p className="text-muted-foreground">How can customers reach you?</p>
                </div>

                <div className="glass-morphic rounded-[2rem] p-8 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Contact Person Name *</Label>
                    <Input
                      id="contactName"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Enter contact person name"
                      className="h-14 text-base rounded-[2rem]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="h-14 text-base rounded-[2rem]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="h-14 text-base rounded-[2rem]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Business Address *</Label>
                    <Textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your complete business address"
                      className="min-h-24 text-base rounded-[2rem]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Upload Documents */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-heading font-bold mb-2">Upload Documents</h2>
                  <p className="text-muted-foreground">Help us verify your business</p>
                </div>

                <div className="glass-morphic rounded-[2rem] p-8 space-y-6">
                  <div
                    className={`border-2 border-dashed rounded-[2rem] p-12 text-center transition-colors ${
                      dragActive ? 'border-neonGreen bg-neonGreen/10' : 'border-border'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                        <Camera className="w-10 h-10 text-primary" />
                      </div>
                      <div>
                        <p className="text-lg font-medium mb-2">Drag and drop your photos here</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          Upload photos of your inventory, setup, or past events
                        </p>
                        <Button variant="outline" className="rounded-full">
                          <Upload className="w-4 h-4 mr-2" />
                          Browse Files
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Supported formats: JPG, PNG, PDF (Max 10MB each)
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="idProof">Government ID Proof *</Label>
                    <Input
                      id="idProof"
                      type="file"
                      accept="image/*,.pdf"
                      className="h-14 text-base rounded-[2rem]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Upload Aadhaar, PAN, or any government-issued ID
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Submit */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-heading font-bold mb-2">Review & Submit</h2>
                  <p className="text-muted-foreground">Verify your information before submitting</p>
                </div>

                <div className="glass-morphic rounded-[2rem] p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-neonGreen mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Business Information</p>
                        <p className="text-sm text-muted-foreground">{businessName || 'Not provided'}</p>
                        <p className="text-sm text-muted-foreground">{category || 'Not selected'}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-neonGreen mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Contact Information</p>
                        <p className="text-sm text-muted-foreground">{phone || 'Not provided'}</p>
                        <p className="text-sm text-muted-foreground">{email || 'Not provided'}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-neonGreen mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Documents Uploaded</p>
                        <p className="text-sm text-muted-foreground">Ready for verification</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-neonGreen/10 border border-neonGreen/30 rounded-[2rem] p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-neonGreen flex-shrink-0" />
                      <div>
                        <p className="font-medium text-neonGreen mb-1">Verification Status</p>
                        <p className="text-sm text-muted-foreground">
                          Your application will be reviewed within 24-48 hours. You'll receive a confirmation email once verified.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1 h-14 rounded-full text-base"
                >
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                className="flex-1 h-14 rounded-full text-base bg-primary hover:bg-primary/90"
              >
                {currentStep === totalSteps ? 'Submit Application' : 'Continue'}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
