// src/pages/ResetSuccess.tsx (Consolidated)
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useParams } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import realEstateBg from "@/assets/real-estate-bg.jpg";

const ResetSuccess = () => {
    const { type } = useParams<{ type: string }>(); // READS THE FLOW TYPE

  return (
    <div 
      className="min-h-screen bg-gold-background flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${realEstateBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Card className="w-full max-w-md shadow-xl border-0 bg-secondary">
        <CardHeader className="text-center space-y-4 max-md:p-4 max-md:space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-white max-lg:text-xl">Password Reset Successful!</CardTitle>
          <CardDescription className="text-gray-200 max-lg:!mt-2">
            Your password has been successfully updated
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 max-md:p-4 max-md:space-y-4">
          <div className="bg-white/10 border border-white/20 rounded-lg p-4 space-y-3">
            <h3 className="font-semibold text-white text-center">Congratulations!</h3>
            <p className="text-sm text-gray-200 text-center">
              You can now sign in with your new password and continue using Cashflow Properties.
            </p>
          </div>
          
          <div className="pt-4 max-lg:pt-1 max-md:pt-0">
            <Link to={`/login/${type}`}>
              <Button variant="gold" className="w-full h-12">
                Sign In Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetSuccess;