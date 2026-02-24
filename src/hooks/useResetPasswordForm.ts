import { useState } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from '@/hooks/use-toast';
import { resetPasswordURL } from '@/shared/services/reqUrl.service';
import { resetPasswordSchema, type ResetPasswordFormValues } from '@/schemas/auth.schema';

export const useResetPasswordForm = () => {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { token } = useParams<{ token: string }>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordFormValues) => {
    if (!token) {
      toast({ title: "Error", description: "Missing reset token.", variant: "destructive" });
      return;
    }

    try {
      const response = await axios.post(resetPasswordURL(token), {
        newPassword: data.newPassword,
      });

      if (response.status === 200) {
        toast({ title: "Success", description: "Password reset completed." });
        navigate("/reset-success"); 
      }
    } catch (error) {
      console.error("Reset Password Error:", error);
      
      let errorMessage = "The link is invalid or has expired.";
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      toast({ 
        title: "Reset Failed", 
        description: errorMessage, 
        variant: "destructive" 
      });
    }
  };

  return {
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
  };
};
