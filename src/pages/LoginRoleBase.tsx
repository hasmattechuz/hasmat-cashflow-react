// src/pages/Login.tsx (Consolidated: Handles /login/investor & /login/subscriber)
import { useState } from "react";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import loginBg from "@/assets/login-bg.jpg";

// --- Zod Schema ---
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>(); // READS THE FLOW TYPE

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

  const onSubmit = (data: LoginFormValues) => {
    // Replace with actual API call (e.g., useAuth().login(data.email, data.password, type))
    console.log(`Logging in as ${type} with data:`, data);
    
    // Simulate successful login and navigate to dynamic properties page
    navigate(`/properties/${type}`);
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
                to={`/forgot-password/${type}`} // Navigate to dynamic forgot password
                className="text-sm text-white hover:text-gray-200 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="gold" className="w-full h-12 mt-6" disabled={isSubmitting}>
              Sign In
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-gray-200 max-md:text-sm">
              Don't have an account?{" "}
              <Link to={`/signup/${type}`} className="text-white hover:text-gray-200 font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;