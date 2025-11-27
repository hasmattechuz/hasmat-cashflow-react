import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Building2, Calendar, Clock, User, CheckCircle } from "lucide-react";

const InterviewSetup = () => {
  const navigate = useNavigate();

  const handleScheduleInterview = () => {
    // Simulate scheduling process
    setTimeout(() => {
      navigate("/interview-success");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-light flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl border-0">
        <CardHeader className="text-center space-y-4 max-lg:space-y-2 max-md:p-4 max-md:pt-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
              <Building2 className="w-8 h-8 text-black" />
            </div>
          </div>
          <CardTitle className="text-2xl font-semibold text-black max-lg:text-xl">Schedule Your Interview</CardTitle>
          <CardDescription className="text-gray-medium max-lg:max-w-96 max-lg:mx-auto">
            Connect with our investment team members to discuss your goals and unlock advanced features
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 max-md:p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-lg:gap-3 max-md:gap-6">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto">
                <User className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-semibold text-black max-lg:text-sm">Expert Consultation</h3>
              <p className="text-sm text-gray-medium max-lg:!mt-1">
                Get personalized advice from real estate investment professionals
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto">
                <Calendar className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-semibold text-black max-lg:text-sm">Flexible Scheduling</h3>
              <p className="text-sm text-gray-medium max-lg:!mt-1">
                Choose a time that works best for your schedule
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-semibold text-black max-lg:text-sm">Platform Access</h3>
              <p className="text-sm text-gray-medium max-lg:!mt-1">
                Unlock full access to our property evaluation tools
              </p>
            </div>
          </div>

          <div className="bg-gold/5 border border-gold/20 rounded-lg p-6 space-y-4 max-lg:p-4 max-lg:space-y-3">
            <div className="flex items-center space-x-3 max-lg:space-x-2">
              <Clock className="w-5 h-5 text-gold max-lg:w-4 max-lg:h-4" />
              <h3 className="font-semibold text-black max-lg:text-base">Interview Details</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-medium">
              <p>• Duration: Approximately 15-minute one-on-one consultation</p>
              <p>• Format: Video call via secure platform</p>
              <p>• Topics: Investment goals, acquisition strategy, platform walkthrough</p>
              <p>• Outcome: A better understanding of CPC and how to get the most out of your membership</p>
            </div>
          </div>

          <div className="text-center space-y-6 max-lg:space-y-3 max-lg:!mt-6">
            <p className="text-gray-medium max-lg:!mb-3 max-lg:text-sm">
              Ready to take the next step in your real estate investment journey?
            </p>
            <Button
              variant="gold"
              size="lg"
              onClick={handleScheduleInterview}
              className="w-full sm:w-auto px-8 max-lg:!mb-3"
            >
              Book My Intro Call
            </Button>
            <p className="text-xs text-consent">
              By scheduling, you agree to our consultation terms and privacy policy
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InterviewSetup;