import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2, ArrowRight } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { verifyEmailURL } from '@/shared/services/reqUrl.service';
import realEstateBg from "@/assets/real-estate-bg.jpg";

const VerifyEmail = () => {
  const { token } = useParams<{ token?: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isVerifying, setIsVerifying] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userType, setUserType] = useState<'investor' | 'subscriber'>('investor');

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setError("Invalid verification link");
        setIsVerifying(false);
        return;
      }

      try {
        const response = await fetch(verifyEmailURL(token), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (response.ok) {
          setIsVerified(true);
          if (data.userType) {
            setUserType(data.userType);
          }
          toast({
            title: "Email Verified!",
            description: "Your email has been successfully verified.",
          });
        } else {
          setError(data.message || "Verification failed");
          toast({
            title: "Verification Failed",
            description: data.message || "Email verification failed. Please try again.",
            variant: "destructive",
          });
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Network error occurred";
        setError(errorMessage);
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      } finally {
        setIsVerifying(false);
      }
    };

    verifyEmail();
  }, [token, toast]);

  const handleLoginRedirect = () => {
    navigate('/login');
  };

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
            {isVerifying ? (
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
            ) : isVerified ? (
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
            ) : (
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <XCircle className="w-8 h-8 text-white" />
              </div>
            )}
          </div>
          
          <CardTitle className="text-2xl font-bold text-white max-lg:text-xl">
            {isVerifying ? "Verifying Email..." : isVerified ? "Email Verified!" : "Verification Failed"}
          </CardTitle>
          
          <CardDescription className="text-gray-200 max-lg:!mt-2">
            {isVerifying 
              ? "Please wait while we verify your email address"
              : isVerified 
                ? "Your email has been successfully verified"
                : error || "We couldn't verify your email address"
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-8 max-md:p-4 max-md:space-y-4">
          {!isVerifying && (
            <div className={`border rounded-lg p-4 space-y-3 ${
              isVerified 
                ? 'bg-green-500/10 border-green-500/30' 
                : 'bg-red-500/10 border-red-500/30'
            }`}>
              <h3 className={`font-semibold text-center ${
                isVerified ? 'text-green-200' : 'text-red-200'
              }`}>
                {isVerified ? "Welcome to Cashflow Properties!" : "Verification Issue"}
              </h3>
              <p className="text-sm text-gray-200 text-center">
                {isVerified 
                  ? "Your account is now active. You can sign in and start using our platform."
                  : "The verification link may have expired or is invalid. Please request a new verification email."
                }
              </p>
            </div>
          )}
          
          {!isVerifying && (
            <div className="pt-4 max-lg:pt-1 max-md:pt-0 space-y-3">
              {isVerified ? (
                <Button variant="gold" className="w-full h-12" onClick={handleLoginRedirect}>
                  Sign In Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <div className="space-y-3">
                  <Button variant="outline" className="w-full h-12 bg-white/10 border-white/20 text-white hover:bg-white/20" onClick={() => navigate('/forgot-password')}>
                    Request New Verification Email
                  </Button>
                  <Button variant="gold" className="w-full h-12" onClick={() => navigate('/login')}>
                    Back to Sign In
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyEmail;
