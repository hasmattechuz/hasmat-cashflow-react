import { useState, useEffect } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useToast } from '@/hooks/use-toast'; 
import { loginURL } from '@/shared/services/reqUrl.service'; 
import { loginSchema, type LoginFormValues } from '@/schemas/auth.schema';

export const useLoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showOTPDialog, setShowOTPDialog] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const { type } = useParams<{ type?: string }>();
  const [searchParams] = useSearchParams();

  const effectiveType = type || "user";
  const verifyOTP = searchParams.get('verifyOTP') === 'true';

  useEffect(() => {
    if (verifyOTP) {
      const pendingEmail = localStorage.getItem('pendingVerificationEmail');
      if (pendingEmail) {
        setPendingEmail(pendingEmail);
        setShowOTPDialog(true);
        navigate('/login', { replace: true });
      }
    }
  }, [verifyOTP, navigate]);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userDetails = localStorage.getItem('userDetails');
    
    if (token && userDetails) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleOTPSuccess = (token: string, userDetails: any) => {
    localStorage.removeItem('pendingVerificationEmail');
    
    localStorage.setItem('authToken', token);
    localStorage.setItem('userDetails', JSON.stringify(userDetails));
    localStorage.setItem('userData', JSON.stringify(userDetails));
    
    navigate('/dashboard');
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
      const response = await axios.post(loginURL(), {
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        const { token, loginDetail } = response.data;
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('userDetails', JSON.stringify(loginDetail));
        localStorage.setItem('userData', JSON.stringify(loginDetail));
        
        toast({
          title: "Login Successful",
          description: "Welcome back to Cashflow Property Club!",
        });
        
        navigate('/dashboard'); 
      }
    } catch (error) {
      console.error("Login Error:", error);
      
      let errorMessage = "Invalid credentials. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorData = error.response.data;
        
        if (errorData.message === "USER_INACTIVE_VERIFY_CODE_SENT") {
          setPendingEmail(data.email);
          setShowOTPDialog(true);
          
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
          return;
        }
        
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

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    showPassword,
    setShowPassword,
    showOTPDialog,
    setShowOTPDialog,
    pendingEmail,
    setPendingEmail,
    effectiveType,
    handleOTPSuccess,
    onSubmit,
  };
};
