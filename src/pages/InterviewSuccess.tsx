import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Building2, CheckCircle, Calendar, Mail, Phone, LogOut } from "lucide-react";

const InterviewSuccess = () => {
  const navigate = useNavigate();
  
  // Dummy data for the interview
  const interviewData = {
    date: "March 15, 2024",
    time: "2:00 PM EST",
    meetingLink: "https://meet.cashflowproperties.com/room/abc123"
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(/src/assets/real-estate-bg.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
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

      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
        <Card className="w-full max-w-2xl shadow-xl border-0 bg-secondary">
        <CardHeader className="text-center space-y-4 max-md:p-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-black" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">You're All Set!</CardTitle>
          <CardDescription className="text-gray-200 max-md:!mt-2">
            Your consultation has been confirmed. We've sent the details to your email.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 max-md:p-4">
          <div className="bg-gold/10 border border-gold/30 rounded-lg p-6 max-md:p-4 space-y-4">
            <h3 className="font-semibold text-white flex items-center">
              <Calendar className="w-5 h-5 text-gold mr-2" />
              Interview Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-200">Date & Time</p>
                <p className="font-medium text-white">{interviewData.date} at {interviewData.time}</p>
              </div>
              <div>
                <p className="text-gray-200">Meeting Link</p>
                <p className="font-medium text-gold break-all">{interviewData.meetingLink}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-white">What's Next?</h3>
            <p className="text-sm text-gray-200">
              We've sent a calendar invite and full meeting details to your registered email and via text message.
            </p>
          </div>

          <div className="border-t border-white/20 pt-6 space-y-4 max-xl:space-y-2">
            <h3 className="font-semibold text-white">Need help with anything?</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-2 text-sm text-gray-200">
                <Mail className="w-4 h-4" />
                <span>support@cashflowproperties.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-200">
                <Phone className="w-4 h-4" />
                <span>(888) 783-3004</span>
              </div>
            </div>
          </div>
        </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InterviewSuccess;