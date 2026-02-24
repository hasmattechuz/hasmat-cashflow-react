import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import OTPVerificationDialog from '@/components/OTPVerificationDialog';
import { useLoginForm } from '@/hooks/useLoginForm';

const Login = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
    showOTPDialog,
    setShowOTPDialog,
    pendingEmail,
    effectiveType,
    handleOTPSuccess,
    onSubmit,
  } = useLoginForm();

  return (
    <div 
      className="min-h-screen bg-white flex items-center justify-center p-4 relative"
    >
      <Card className="w-full max-w-md shadow-xl border-0 bg-secondary">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Sign In</CardTitle>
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
              <Link to="/signup" className="text-white hover:text-gray-200 font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
      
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