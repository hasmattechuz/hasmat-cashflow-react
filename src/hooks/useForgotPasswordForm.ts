import { useState } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from '@/hooks/use-toast';
import { forgotPasswordURL } from '@/shared/services/reqUrl.service';
import { emailSchema, type EmailFormValues } from '@/schemas/auth.schema';

export const useForgotPasswordForm = () => {
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { type } = useParams<{ type?: string }>();
  const effectiveType = type || "user";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: EmailFormValues) => {
    try {
      const response = await axios.post(forgotPasswordURL(), { email: data.email });

      if (response.status === 200) {
        setSubmittedEmail(data.email);
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Forgot Password Error:", error);
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message || "Failed to send reset link. Please check the email address."
        : "An unexpected error occurred. Please try again.";

      toast({
        title: "Request Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleBackToLogin = () => {
    reset();
    setIsSubmitted(false);
    setSubmittedEmail("");
    navigate(`/login/${effectiveType}`);
  };

  const resetForm = () => {
    reset();
    setIsSubmitted(false);
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    reset,
    submittedEmail,
    isSubmitted,
    effectiveType,
    onSubmit,
    handleBackToLogin,
    resetForm,
  };
};
