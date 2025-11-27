// src/pages/Onboarding.tsx (Consolidated: Handles /onboarding/investor & /onboarding/subscriber)
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate, useParams } from "react-router-dom";
import { LogOut, Check, ChevronRight } from "lucide-react";
// Assuming these asset paths are correct and available
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";
import apartment3 from "@/assets/apartment-3.jpg";

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    country: "",
    state: "",
    city: "",
    linkedinProfile: "",
    propertyTypes: [] as string[],
    investmentExperience: "",
    aboutYourself: "",
  });
  const navigate = useNavigate();
  // --- DYNAMIC FLOW DETECTION ---
  const { type } = useParams<{ type: string }>(); 
  const isSubscriberFlow = type === 'subscriber';
  // ------------------------------

  const totalSteps = 3;

  const propertyTypes = [
    "Multi-family", "Retail", "Office", "Industrial", "Self Storage"
  ];

  const countries = [
    "United States", "Canada", "United Kingdom", "Australia", "Germany", "France"
  ];

  const states = [
    "California", "New York", "Texas", "Florida", "Illinois", "Pennsylvania"
  ];

  // Dynamic step definitions
  const steps = [
    { id: 1, title: "Basic Information", description: "Tell us about your location" },
    { 
      id: 2, 
      title: isSubscriberFlow ? "Content Preferences" : "Investment Profile", 
      description: isSubscriberFlow ? "Tell us what you want to learn" : "Your investment preferences and experience" 
    },
    { 
      id: 3, 
      title: isSubscriberFlow ? "Welcome to CPC" : "Schedule Interview", 
      description: isSubscriberFlow ? "Final steps before dashboard access" : "Book a consultation with our experts" 
    }
  ];

  const handlePropertyTypeToggle = (item: string) => {
    setFormData(prev => {
      const isSelected = prev.propertyTypes.includes(item);
      return {
        ...prev,
        propertyTypes: isSelected 
          ? prev.propertyTypes.filter(t => t !== item) 
          : [...prev.propertyTypes, item],
      };
    });
  };

  const handleNext = () => {
    // --- VALIDATION CHECK ---
    if (!canProceed()) return; 

    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Final Step: Store onboarding data and navigate
      localStorage.setItem("onboardingData", JSON.stringify(formData));
      
      if (isSubscriberFlow) {
        // Subscriber skips interview setup and goes straight to dashboard/content
        navigate(`/videos/${type}`); 
      } else {
        // Investor goes to the Interview Setup page
        navigate(`/interview-setup/${type}`);
      }
    }
  };

  const handleLogout = () => {
    // Navigate back to the flow-specific login page
    navigate(`/login/${type}`); 
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl xl:text-2xl font-bold text-white mb-2">{steps[0].title}</h2>
              <p className="text-gray-200 mb-6 max-xl:text-sm">{steps[0].description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="country" className="text-white">Country</Label>
                <Select value={formData.country} onValueChange={(value) => setFormData({ ...formData, country: value })}>
                  <SelectTrigger className="bg-white/10 text-white border-white/20">
                    <SelectValue placeholder="Select your country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>{country}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="state" className="text-white">State</Label>
                <Select value={formData.state} onValueChange={(value) => setFormData({ ...formData, state: value })}>
                  <SelectTrigger className="bg-white/10 text-white border-white/20">
                    <SelectValue placeholder="Select your state" />
                  </SelectTrigger>
                  <SelectContent>
                    {states.map((state) => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="city" className="text-white">City</Label>
                <Input
                  id="city"
                  placeholder="Enter your city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="bg-white/10 text-white border-white/20 placeholder:text-gray-300"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="linkedin" className="text-white">LinkedIn Profile URL</Label>
                <Input
                  id="linkedin"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={formData.linkedinProfile}
                  onChange={(e) => setFormData({ ...formData, linkedinProfile: e.target.value })}
                  className="bg-white/10 text-white border-white/20 placeholder:text-gray-300"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl xl:text-2xl font-bold text-white mb-2">{steps[1].title}</h2>
              <p className="text-gray-200 mb-6 max-xl:text-sm">{steps[1].description}</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <Label className="text-base font-medium text-white max-xl:text-sm">
                  {isSubscriberFlow ? "Content Topics of Interest" : "Property Types of Interest"}
                </Label>
                <div className="flex flex-wrap gap-3">
                  {propertyTypes.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePropertyTypeToggle(item)}
                       className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                        formData.propertyTypes.includes(item)
                          ? 'bg-gold/20 border-gold text-gold font-medium'
                          : 'bg-white/10 border-white/30 text-white hover:border-gold/50'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Conditional Field: Only show Investment Experience for Investors */}
              {!isSubscriberFlow && (
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-white">Investment Experience</Label>
                  <Select value={formData.investmentExperience} onValueChange={(value) => setFormData({ ...formData, investmentExperience: value })}>
                    <SelectTrigger className="bg-white/10 text-white border-white/20">
                      <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                      <SelectItem value="intermediate">Intermediate (3-5 years)</SelectItem>
                      <SelectItem value="experienced">Experienced (6-10 years)</SelectItem>
                      <SelectItem value="expert">Expert (10+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="about" className="text-white">About Yourself</Label>
                <Textarea
                  id="about"
                  placeholder={isSubscriberFlow ? "Tell us about your learning goals..." : "Tell us about your investment goals and background..."}
                  value={formData.aboutYourself}
                  onChange={(e) => setFormData({ ...formData, aboutYourself: e.target.value })}
                  className="min-h-32 bg-white/10 text-white border-white/20 placeholder:text-gray-300"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl xl:text-2xl font-bold text-white mb-2">{steps[2].title}</h2>
              <p className="text-gray-200 mb-6 max-xl:text-sm">
                {isSubscriberFlow 
                    ? "Thank you for completing the setup! Click below to access your dashboard and start learning."
                    : "Book your onboarding Zoom call with one of our team members. We'll send the meeting link via email and text. While we prefer a face-to-face Zoom call, if Zoom isn't accessible, we'll call the number you provided at the scheduled time."
                }
              </p>
            </div>
            
            {/* Interview details are only shown for Investors */}
            {!isSubscriberFlow && (
              <div className="space-y-6">
                <div className="bg-white/10 border border-white/20 rounded-lg p-6 max-md:p-4">
                  <h3 className="text-lg font-semibold text-white mb-3">What to Expect:</h3>
                  <ul className="space-y-2 text-gray-200 max-xl:text-sm">
                    <li className="flex items-start">
                      <span className="mr-2 mt-0.5 flex-shrink-0">•</span>
                      <span>A brief one-on-one (approx. 15 minutes)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 mt-0.5 flex-shrink-0">•</span>
                      <span>Personalized investment strategy review</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 mt-0.5 flex-shrink-0">•</span>
                      <span>Market insights and opportunities</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 mt-0.5 flex-shrink-0">•</span>
                      <span>Q&A with a CPC team member</span>
                    </li>
                  </ul>
                </div>
              
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 max-md:p-4">
                  <h3 className="text-lg font-semibold text-white mb-3">Interview Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm max-md:[&_p]:text-xs  max-md:[&_span]:block max-md:[&_span]:mb-0.5">
                    <div><span className="font-medium text-white">Duration:</span><p className="text-gray-200">Approximately 15-minute one-on-one consultation</p></div>
                    <div><span className="font-medium text-white">Format:</span><p className="text-gray-200">Video call</p></div>
                    <div><span className="font-medium text-white">Topics:</span><p className="text-gray-200">Investment goals, acquisition strategy, platform walkthrough</p></div>
                    <div><span className="font-medium text-white">Outcome:</span><p className="text-gray-200">A better understanding of CPC and how to get the most out of your membership</p></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.country && formData.state && formData.city && formData.linkedinProfile;
      case 2:
        const hasPropertyTypes = formData.propertyTypes.length > 0;
        const hasAboutYourself = !!formData.aboutYourself;

        // Investor requires experience and property types
        if (!isSubscriberFlow) {
            return hasPropertyTypes && hasAboutYourself && formData.investmentExperience;
        } 
        // Subscriber requires property types (content) and about yourself
        return hasPropertyTypes && hasAboutYourself;

      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Navigation */}
      <nav className="bg-secondary border-b px-6 py-4 border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/lovable-uploads/ae7e5785-6708-44b5-adfd-34162ce7eac0.png" alt="Cashflow Properties" className="h-12 w-auto" />
          </div>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="text-white hover:text-gray-200"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </nav>

      <div className="flex min-h-[calc(100vh-81px)] max-lg:flex-wrap">
        {/* Left Stepper */}
        <div className="w-80 bg-secondary border-r p-8 border-white/10 max-xl:w-60 max-xl:px-3 max-md:w-full max-md:items-center max-md:flex">
          <div className="relative pl-4 max-xl:pl-2">
            {steps.map((stepItem, index) => (
              <div key={stepItem.id} className="relative flex items-start mb-12 last:mb-0">
                {/* Vertical connecting line - perfectly centered */}
                {index < steps.length - 1 && (
                  <div 
                    className={`absolute w-0.5 ${
                      step > stepItem.id ? 'bg-gold' : 'bg-white/30'
                    }`}
                    style={{
                      left: '15px', 
                      top: '32px',  
                      height: 'calc(100% + 32px)' 
                    }}
                  />
                )}
                
                {/* Circle - positioned absolutely for perfect alignment */}
                <div 
                  className={`absolute w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium ${
                    step > stepItem.id 
                      ? 'bg-gold border-gold text-black' 
                       : step === stepItem.id 
                        ? 'bg-secondary border-gold text-gold' 
                        : 'bg-secondary border-white/30 text-white/60'
                  }`}
                  style={{ left: '0px', top: '0px' }}
                >
                  {step > stepItem.id ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    stepItem.id
                  )}
                </div>
                
                {/* Text content - positioned with left margin for circle */}
                <div className="ml-12 pt-1 max-xl:ml-10 max-xl:pt-1.5">
                  <p className={`text-sm font-medium ${
                    step >= stepItem.id ? 'text-white' : 'text-white/60'
                  }`}>
                    {stepItem.title}
                  </p>
                  <p className={`text-xs ${
                    step >= stepItem.id ? 'text-gray-200' : 'text-white/40'
                  }`}>
                    {stepItem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Centered Form */}
        <div 
          className="flex-1 flex items-center justify-center px-8 py-12 relative max-lg:px-4 max-md:pt-4 max-md:pb-16"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${
              step === 1 ? apartment1 : step === 2 ? apartment2 : apartment3
            })`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="w-full max-w-2xl">
            <Card className="border-0 shadow-xl bg-secondary">
              <CardContent className="p-8 max-xl:p-6 max-md:px-4">
                {renderStep()}
                
                <div className="flex justify-between mt-8 pt-6 border-t border-white/20">
                  {step > 1 && (
                    <Button
                      variant="ghost"
                      onClick={() => setStep(step - 1)}
                      className="px-6 text-white hover:bg-white/10 border-0"
                    >
                      ← Back
                    </Button>
                  )}
                  <Button
                    variant="gold"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`px-6 max-lg:px-4 max-lg:gap-0 ${step === 1 ? 'ml-auto' : ''}`}
                  >
                    {isSubscriberFlow && step === totalSteps ? "Access Dashboard" : (step === totalSteps ? "Book My Intro Call" : "Next")}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Consent line - positioned to avoid form overlap */}
      <div className="fixed bottom-4 right-4 z-10 max-md:relative max-md:bottom-0 max-md:right-0 max-md:px-4 max-md:py-2">
        <p className="text-sm text-gray-200">
          Your information is kept secure and never shared without consent.
        </p>
      </div>
    </div>
  );
};

export default Onboarding;