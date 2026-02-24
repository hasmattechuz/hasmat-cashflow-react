import { Link } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import forgotPasswordBg from "@/assets/forgot-password-bg.jpg";
import { useForgotPasswordForm } from '@/hooks/useForgotPasswordForm';

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    submittedEmail,
    isSubmitted,
    effectiveType,
    onSubmit,
    handleBackToLogin,
    resetForm,
  } = useForgotPasswordForm();

  if (isSubmitted) {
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
          <CardHeader className="text-center space-y-4 max-md:p-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Check Your Email</CardTitle>
            <CardDescription className="text-gray-200 max-md:!mt-2">
              We've sent a password reset link to <span className="font-semibold text-white">{submittedEmail}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 max-md:p-4">
            <div className="bg-white/10 border border-white/20 rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-white" />
                <h3 className="font-semibold text-white">What's Next?</h3>
              </div>
              <div className="space-y-2 text-sm text-gray-200">
                <p>• Check your email inbox (and spam folder)</p>
                <p>• Click the reset link in the email</p>
                <p>• Create your new password</p>
                <p>• Sign in with your new password</p>
              </div>
            </div>
            
            <div className="text-center space-y-4">
              <p className="text-sm text-gray-200">
                Didn't receive the email? 
              </p>
              <Button 
                variant="gold-outline" 
                onClick={resetForm}
                className="w-full"
                disabled={isSubmitting}
              >
                Try Again / Resend Link
              </Button>
            </div>

            <div className="text-center">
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
  }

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
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Reset Password</CardTitle>
          <CardDescription className="text-gray-200 max-md:!mt-2">
            Enter your email address and we'll send you a link to reset your password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email Address</Label>
              <Input
                id="email"
                {...register("email")}
                type="email"
                placeholder="Enter your email address"
                className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 ${errors.email ? 'border-destructive' : 'border-white/20'}`}
              />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
            </div>
            
            <Button type="submit" variant="gold" className="w-full h-12" disabled={isSubmitting}>
              {isSubmitting ? 'Sending Link...' : 'Send Reset Link'}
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

export default ForgotPassword;