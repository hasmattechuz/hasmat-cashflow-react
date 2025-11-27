// src/pages/UserTypeSelection.tsx
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp } from "lucide-react";
import realEstateBg from "@/assets/real-estate-bg.jpg";

const UserTypeSelection = () => {
  const navigate = useNavigate();

  const handleSelection = (userType: 'investor' | 'subscriber') => {
    // Navigating to the single, dynamic signup page
    navigate(`/signup/${userType}`);
  };

  return (
    <div 
      className="min-h-screen bg-gold-background flex items-center justify-center p-4 relative max-md:p-0"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${realEstateBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Card className="w-full max-w-4xl shadow-2xl border-0 bg-secondary/95 backdrop-blur-sm">
        <CardHeader className="text-center space-y-6 pb-8 max-md:pb-6">
          <div className="flex justify-center">
            <img 
              src="/lovable-uploads/ae7e5785-6708-44b5-adfd-34162ce7eac0.png" 
              alt="Cashflow Properties" 
              className="h-24 w-auto object-contain max-xl:h-16" 
            />
          </div>
          <div>
            <CardTitle className="text-xl md:text-2xl xl:text-4xl font-bold text-white mb-2 xl:mb-3">
              Welcome to Cashflow <br className="md:hidden" /> Property Club
            </CardTitle>
            <CardDescription className="text-base xl:text-lg text-gray-200">
              Choose your path to real estate success
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Investor Option */}
            <Card 
              className="border-2 border-gold hover:border-gold-light transition-all duration-300 cursor-pointer group bg-white/5 hover:bg-white/10"
              onClick={() => handleSelection('investor')}
            >
              <CardHeader className="text-center space-y-4 pb-4">
                <div className="flex justify-center">
                  <div className="p-4 rounded-full bg-gold/20 group-hover:bg-gold/30 transition-colors">
                    <TrendingUp className="w-12 h-12 text-gold" />
                  </div>
                </div>
                <CardTitle className="text-2xl text-white">Investors</CardTitle>
                <CardDescription className="text-gray-200 max-md:!mt-2">
                  Access curated income properties, master financial analysis, and invest with confidence
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-gray-300 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Exclusive property listings</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Advanced financial calculators</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Investment analysis tools</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Expert insights & guidance</span>
                  </li>
                </ul>
                <Button 
                  variant="gold" 
                  className="w-full mt-4"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelection('investor');
                  }}
                >
                  Continue as Investor
                </Button>
              </CardContent>
            </Card>

            {/* Subscriber Option */}
            <Card 
              className="border-2 border-gold hover:border-gold-light transition-all duration-300 cursor-pointer group bg-white/5 hover:bg-white/10"
              onClick={() => handleSelection('subscriber')}
            >
              <CardHeader className="text-center space-y-4 pb-4">
                <div className="flex justify-center">
                  <div className="p-4 rounded-full bg-gold/20 group-hover:bg-gold/30 transition-colors">
                    <Users className="w-12 h-12 text-gold" />
                  </div>
                </div>
                <CardTitle className="text-2xl text-white">Subscribers</CardTitle>
                <CardDescription className="text-gray-200 max-md:!mt-2">
                  Stay informed with market insights, educational content, and exclusive updates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-gray-300 text-sm">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Market trends & analysis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Educational videos & blogs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Newsletter with tips</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span>Community access</span>
                  </li>
                </ul>
                <Button 
                  variant="gold" 
                  className="w-full mt-4"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelection('subscriber');
                  }}
                >
                  Continue as Subscriber
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserTypeSelection;