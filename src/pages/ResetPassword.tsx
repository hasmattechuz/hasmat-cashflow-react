import { Link } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import forgotPasswordBg from "@/assets/forgot-password-bg.jpg";
import { useResetPasswordForm } from '@/hooks/useResetPasswordForm';

const ResetPassword = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    showNewPassword,
    setShowNewPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    token,
    onSubmit,
  } = useResetPasswordForm();

  return (
    <div 
      className="min-h-screen bg-gold-background flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${forgotPasswordBg})`,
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
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Create New Password</CardTitle>
          <CardDescription className="text-gray-200 max-md:!mt-2">
            Enter your new password below
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="newPassword" className="text-white">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  {...register("newPassword")}
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Enter your new password"
                  className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 pr-10 ${errors.newPassword ? 'border-destructive' : 'border-white/20'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-300 hover:text-white"
                >
                  {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.newPassword && <p className="text-destructive text-xs mt-1">{errors.newPassword.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  {...register("confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your new password"
                  className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 pr-10 ${errors.confirmPassword ? 'border-destructive' : 'border-white/20'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-300 hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-destructive text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>
            
            <Button type="submit" variant="gold" className="w-full h-12" disabled={isSubmitting || !token}>
              {isSubmitting ? 'Resetting...' : 'Reset Password'}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <Link 
              to="/login" 
              className="inline-flex items-center text-sm text-white hover:text-gray-200 font-medium"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;