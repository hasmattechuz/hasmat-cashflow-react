import { useState, useEffect } from "react";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useToast } from '@/hooks/use-toast'; 
import { loginURL } from '@/shared/services/reqUrl.service'; 
import OTPVerificationDialog from '@/components/OTPVerificationDialog';
import loginBg from "@/assets/login-bg.jpg";

// --- Zod Schema ---
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showOTPDialog, setShowOTPDialog] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const { type } = useParams<{ type?: string }>();
  const [searchParams] = useSearchParams();

  const effectiveType = type || "guest";
  const verifyOTP = searchParams.get('verifyOTP') === 'true';

  // Check for OTP verification trigger on component mount
  useEffect(() => {
    if (verifyOTP) {
      const pendingEmail = localStorage.getItem('pendingVerificationEmail');
      if (pendingEmail) {
        setPendingEmail(pendingEmail);
        setShowOTPDialog(true);
        // Clear the URL parameter
        navigate(`/login/${effectiveType}`, { replace: true });
      }
    }
  }, [verifyOTP, effectiveType, navigate]);

  // Check if user is already logged in and active
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userDetails = localStorage.getItem('userDetails');
    
    if (token && userDetails) {
      // User is already logged in, redirect to dashboard
      navigate(`/properties/${effectiveType}`, { replace: true });
    }
  }, [effectiveType, navigate]);

  // Handle OTP verification success
  const handleOTPSuccess = (token: string, userDetails: any) => {
    // Clear pending email from localStorage
    localStorage.removeItem('pendingVerificationEmail');
    
    // Store auth data and user role
    localStorage.setItem('authToken', token);
    localStorage.setItem('userDetails', JSON.stringify(userDetails));
    localStorage.setItem('userRole', userDetails.role || effectiveType);
    
    // Navigate to dashboard
    navigate(`/properties/${effectiveType}`);
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      // API call to the unified login endpoint
      const response = await axios.post(loginURL(), {
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        // Successful login: Extract token and user details
        const { token, loginDetail } = response.data;
        
        // **In a real app, save token and user data to context/local storage here**
        localStorage.setItem('authToken', token);
        localStorage.setItem('userDetails', JSON.stringify(loginDetail));
        const roleToStore = loginDetail.role || effectiveType;
        localStorage.setItem('userRole', roleToStore);
        
        toast({
          title: "Login Successful",
          description: "Welcome back to Cashflow Property Club!",
        });
        
        // Navigate to the role-based dashboard page
        navigate(`/properties/${effectiveType}`); 
      }
    } catch (error) {
      console.error("Login Error:", error);
      
      let errorMessage = "Invalid credentials. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorData = error.response.data;
        
        // Check if the error is due to inactive user
        if (errorData.message === "USER_INACTIVE_VERIFY_CODE_SENT") {
          // Show OTP dialog for inactive user
          setPendingEmail(data.email);
          setShowOTPDialog(true);
          
          // Show OTP in development mode (remove this in production)
          if (errorData.otp) {
            toast({
              title: "Account Not Verified",
              description: `Your verification code is: ${errorData.otp}`,
            });
          } else {
            toast({
              title: "Account Not Verified",
              description: "Please check your email for the verification code.",
            });
          }
          return; // Don't show the error toast
        }
        
        // Handle other specific errors
        if (errorData.message === "USER_ALREADY_ACTIVE") {
          errorMessage = "Your account is already active. Please login normally.";
        } else {
          errorMessage = errorData.message || errorMessage;
        }
      }
      
      toast({
        title: "Login Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  return (
    <div 
      className="min-h-screen bg-white flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${loginBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Card className="w-full max-w-md shadow-xl border-0 bg-secondary">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src="/lovable-uploads/ae7e5785-6708-44b5-adfd-34162ce7eac0.png" alt="Cashflow Properties" className="h-20 w-auto object-contain max-xl:h-16" />
          </div>
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Welcome Back</CardTitle>
          <CardDescription className="text-gray-200 max-md:!mt-2">
            Sign in to your Cashflow Properties account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                {...register("email")}
                type="email"
                placeholder="Enter your email"
                className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 ${errors.email ? 'border-destructive' : 'border-white/20'}`}
              />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 pr-10 ${errors.password ? 'border-destructive' : 'border-white/20'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-300 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-destructive text-xs mt-1">{errors.password.message}</p>}
            </div>
            
            <div className="flex items-center justify-between">
              <Link 
                to={`/forgot-password/${effectiveType}`} 
                className="text-sm text-white hover:text-gray-200 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="gold" className="w-full h-12 mt-6" disabled={isSubmitting}>
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-gray-200 max-md:text-sm">
              Don't have an account?{" "}
              <Link to={`/signup/${effectiveType}`} className="text-white hover:text-gray-200 font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
      
      {/* OTP Verification Dialog */}
      <OTPVerificationDialog
        isOpen={showOTPDialog}
        onClose={() => setShowOTPDialog(false)}
        email={pendingEmail}
        onSuccess={handleOTPSuccess}
      />
    </div>
  );
};

export default Login;