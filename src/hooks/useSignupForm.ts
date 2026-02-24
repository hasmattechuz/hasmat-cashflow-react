import { useState } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useToast } from '@/hooks/use-toast'; 
import { signupURL } from '@/shared/services/reqUrl.service'; 
import { signupSchema, type SignupFormValues } from '@/schemas/auth.schema';

export const useSignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      user_name: "",
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    try {
      if (data.rememberMe) {
        localStorage.setItem('rememberMe', 'true');
        localStorage.setItem('userEmail', data.email);
      } else {
        localStorage.removeItem('rememberMe');
        localStorage.removeItem('userEmail');
      }

      const response = await axios.post(signupURL(), {
        email: data.email,
        password: data.password,
        user_name: data.user_name,
      });

      if (response.status === 201 || response.status === 200) {
        const responseData = response.data;
        
        if (responseData.requiresVerification) {
          localStorage.setItem('pendingVerificationEmail', data.email);
          toast({
            title: responseData.message || "Registration Successful",
            description: responseData.otp 
              ? `Your verification code is: ${responseData.otp}` 
              : "Please check your email for the verification code.",
          });
          navigate('/login?verifyOTP=true');
        } else {
          toast({
            title: "Registration Successful",
            description: "Your account has been created successfully.",
          });
          navigate('/login');
        }
      }
    } catch (error) {
      console.error("Signup Error:", error);
      
      let errorMessage = "Registration failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorData = error.response.data;
        
        if (errorData.message === "USER_EXISTS_OTP_RESENT") {
          toast({
            title: "Account Already Exists",
            description: errorData.message || "A new verification code has been sent to your email.",
          });
          
          localStorage.setItem('pendingVerificationEmail', data.email);
          navigate('/login?verifyOTP=true');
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

  const rememberMe = watch('rememberMe');

  return {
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
  };
};
