import { useState } from "react";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useToast } from '@/hooks/use-toast'; 
import { signupURL } from '@/shared/services/reqUrl.service'; 
import signupBg from "@/assets/signup-bg.jpg"; // Ensure this path is correct

// --- Zod Schema ---
const signupSchema = z.object({
  name: z.string().min(1, "Full Name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  countryCode: z.string().min(1, "Country code is required"),
  phone: z.string().min(10, "Phone must be at least 10 digits").max(15, "Phone is too long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const countryCodes = [
  { code: "+1", country: "US/CA" },
  { code: "+44", country: "UK" },
  { code: "+91", country: "IN" },
  { code: "+86", country: "CN" },
  { code: "+49", country: "DE" },
  { code: "+33", country: "FR" },
  { code: "+81", country: "JP" },
  { code: "+55", country: "BR" },
];

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { type } = useParams<{ type?: string }>();

  const effectiveType = type || "guest";
  const normalizedRole = effectiveType === "subscriber" ? "subscriber" : "investor"; // guest & investor treated the same

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      countryCode: "+1",
      phone: "",
      password: "",
      agreeToTerms: false,
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    try {
      const response = await axios.post(signupURL(), {
        email: data.email,
        password: data.password,
        name: data.name,
        phone: data.countryCode + data.phone,
        role: normalizedRole,
      });

      if (response.status === 201 || response.status === 200) {
        const responseData = response.data;
        
        if (responseData.requiresVerification) {
          // Handle case where user needs verification
          toast({
            title: responseData.message || "Registration Successful",
            description: responseData.otp 
              ? `Your verification code is: ${responseData.otp}` 
              : "Please check your email for the verification code.",
          });
          
          // Store email for OTP verification and redirect with trigger
          localStorage.setItem('pendingVerificationEmail', data.email);
          navigate(`/login/${effectiveType}?verifyOTP=true`);
        } else {
          // Handle regular successful signup
          toast({
            title: "Registration Successful",
            description: "Your account has been created successfully.",
          });
          navigate(`/login/${effectiveType}`);
        }
      }
    } catch (error) {
      console.error("Signup Error:", error);
      
      let errorMessage = "Registration failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorData = error.response.data;
        
        // Handle specific error cases
        if (errorData.message === "USER_EXISTS_OTP_RESENT") {
          toast({
            title: "Account Already Exists",
            description: errorData.message || "A new verification code has been sent to your email.",
          });
          
          // Store email for OTP verification and redirect
          localStorage.setItem('pendingVerificationEmail', data.email);
          navigate(`/login/${effectiveType}?verifyOTP=true`);
          return;
        }
        
        errorMessage = errorData.message || errorMessage;
      }
      
      toast({
        title: "Registration Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const countryCode = watch('countryCode');
  const agreeToTerms = watch('agreeToTerms');

  return (
    <div 
      className="min-h-screen bg-gold-background flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)), url(${signupBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Card className="w-full max-w-md shadow-xl border-0 relative bg-secondary">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src="/lovable-uploads/ae7e5785-6708-44b5-adfd-34162ce7eac0.png" alt="Cashflow Properties" className="h-20 w-auto object-contain max-xl:h-16" />
          </div>
          <CardTitle className="text-2xl font-bold text-white max-md:text-xl">Join Cashflow Property Club</CardTitle>
          <CardDescription className="text-gray-200 max-md:!mt-2">
            Access Curated Income Properties. Master the Numbers. Invest with Confidence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white">Full Name</Label>
                <Input
                  id="name"
                  {...register("name")}
                  type="text"
                  placeholder="Enter your full name"
                  className={`border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 ${errors.name ? 'border-destructive' : 'border-white/20'}`}
                />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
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
              <Label htmlFor="phone" className="text-white">Phone Number</Label>
              <div className="flex gap-2">
                <Select value={countryCode} onValueChange={(value) => setValue("countryCode", value, { shouldValidate: true })}>
                  <SelectTrigger className="w-24 border-gray-medium/20 bg-white/10 text-white border-white/20 focus:border-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countryCodes.map((country) => (
                      <SelectItem key={country.code} value={country.code}>
                        {country.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  id="phone"
                  {...register("phone")}
                  type="tel"
                  placeholder="Enter your phone number"
                  className={`flex-1 border-gray-medium/20 bg-white/10 text-white placeholder:text-gray-300 ${errors.phone ? 'border-destructive' : 'border-white/20'}`}
                />
              </div>
              {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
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
            <div className="flex items-start space-x-2 pt-2">
              <Checkbox
                id="terms"
                checked={agreeToTerms}
                onCheckedChange={(checked) => setValue("agreeToTerms", checked === true, { shouldValidate: true })}
                className="mt-0.5"
              />
              <Label htmlFor="terms" className="text-sm leading-5 text-gray-200">
                I agree to the{" "}
                <Link to="/terms" className="font-medium text-white hover:text-gray-200">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="font-medium text-white hover:text-gray-200">
                  Privacy Policy
                </Link>
              </Label>
            </div>
            {errors.agreeToTerms && <p className="text-destructive text-xs mt-1">{errors.agreeToTerms.message}</p>}

            <Button type="submit" variant="gold" className="w-full h-12 mt-6" disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
          <div className="mt-6 text-center">
            {type === 'investor' ? (
              <p className="text-gray-200 max-md:text-sm">
                Already have an account?{" "}
                <Link to="/login/investor" className="font-medium text-white hover:text-gray-200">
                  Sign in
                </Link>
              </p>
            ) : (
              <p className="text-gray-200 max-md:text-sm">
                Already have an account?{" "}
                <Link to="/login/lender" className="font-medium text-white hover:text-gray-200">
                  Sign in
                </Link>
              </p>
            )}
            <p className="text-xs mt-4 text-gray-300">
              Your information is kept secure and never shared without consent.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUp;