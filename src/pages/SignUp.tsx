import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useSignupForm } from '@/hooks/useSignupForm';

const SignUp = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
    rememberMe,
    onSubmit,
  } = useSignupForm();

  const watchedValues = watch();
  const isFormEmpty = !watchedValues.user_name?.trim() || !watchedValues.email?.trim() || !watchedValues.password?.trim();

  return (
    <div className="min-h-screen bg-gold-background flex items-center justify-center p-4 relative bg-white">
      <Card className="w-full max-w-md shadow-xl border-0 relative bg-secondary">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="user_name" className="text-white">Username</Label>
                <Input
                  id="user_name"
                  {...register("user_name")}
                  type="text"
                  placeholder="Enter your username"
                  className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 ${errors.user_name ? 'border-destructive' : 'border-white/20'}`}
                />
                {errors.user_name && <p className="text-destructive text-xs mt-1">{errors.user_name.message}</p>}
            </div>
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
                  placeholder="Create a password"
                  className={`border-gray-medium/20 pr-10 bg-white/10 text-white placeholder:text-gray-300 ${errors.password ? 'border-destructive' : 'border-white/20'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-300 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-destructive text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="rememberMe"
                checked={rememberMe}
                onCheckedChange={(checked) => setValue("rememberMe", checked === true, { shouldValidate: true })}
                className="mt-0.5"
              />
              <Label htmlFor="rememberMe" className="text-sm leading-5 text-gray-200">
                Remember me on this device
              </Label>
            </div>

            <Button type="submit" variant="gold" className="w-full h-12 mt-8" disabled={isSubmitting || isFormEmpty}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-200 max-md:text-sm">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-white hover:text-gray-200">
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUp;