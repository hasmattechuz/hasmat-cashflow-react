import { useState, useEffect, useRef } from "react";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from '@/hooks/use-toast';
import { verifyOTPURL, resendOTPURL } from '@/shared/services/reqUrl.service';

const otpSchema = z.object({
  otp: z.string().length(4, "OTP must be exactly 4 digits").regex(/^\d+$/, "OTP must contain only numbers"),
});

type OTPFormValues = z.infer<typeof otpSchema>;

interface OTPVerificationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  onSuccess: (token: string, userDetails: any) => void;
}

const OTPVerificationDialog = ({ isOpen, onClose, email, onSuccess }: OTPVerificationDialogProps) => {
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const { toast } = useToast();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OTPFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const otpValue = watch('otp');

  // Handle auto-focus and input management
  useEffect(() => {
    if (otpValue.length < 4 && inputRefs.current[otpValue.length]) {
      inputRefs.current[otpValue.length]?.focus();
    }
  }, [otpValue]);

  // Handle paste event
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    setValue('otp', pastedData, { shouldValidate: true });
  };

  // Handle individual input change
  const handleInputChange = (index: number, value: string) => {
    const newOTP = otpValue.split('');
    newOTP[index] = value;
    const finalOTP = newOTP.join('');
    setValue('otp', finalOTP, { shouldValidate: true });
    
    // Move to next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle key down for backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpValue[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Resend timer effect
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const onSubmit = async (data: OTPFormValues) => {
    try {
      const response = await axios.post(verifyOTPURL(), {
        email: email,
        otp: data.otp,
      });

      if (response.status === 200) {
        const { token, loginDetail } = response.data;
        localStorage.setItem('authToken', token);
        localStorage.setItem('userDetails', JSON.stringify(loginDetail));
        
        toast({
          title: "Verification Successful",
          description: "Your account has been verified successfully!",
        });
        
        onSuccess(token, loginDetail);
        onClose();
      }
    } catch (error) {
      console.error("OTP Verification Error:", error);
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message || "Invalid OTP. Please try again."
        : "An unexpected error occurred.";

      toast({
        title: "Verification Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleResendOTP = async () => {
    if (resendTimer > 0) return;
    
    setIsResending(true);
    try {
      const response = await axios.post(resendOTPURL(), {
        email: email,
      });

      if (response.status === 200) {
        const responseData = response.data;
        
        toast({
          title: "OTP Resent",
          description: responseData.otp 
            ? `Your new verification code is: ${responseData.otp}` 
            : responseData.message || "A new OTP has been sent to your email.",
        });

        // Start 60-second timer
        setResendTimer(60);
      }
    } catch (error) {
      console.error("Resend OTP Error:", error);
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message || "Failed to resend OTP. Please try again."
        : "An unexpected error occurred.";

      // Handle specific case where user is already active
      if (errorMessage === "USER_ALREADY_ACTIVE") {
        toast({
          title: "Account Already Active",
          description: "Your account is already verified. You can login directly.",
          variant: "destructive",
        });
        // Close the OTP dialog since user is already active
        onClose();
      } else if (errorMessage === "EMAIL_NOT_FOUND") {
        toast({
          title: "Email Not Found",
          description: "No account found with this email address.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Resend Failed",
          description: errorMessage,
          variant: "destructive",
        });
      }
    } finally {
      setIsResending(false);
    }
  };

  const renderOTPInputs = () => {
    const inputs = [];
    for (let i = 0; i < 4; i++) {
      inputs.push(
        <Input
          key={i}
          ref={(el) => (inputRefs.current[i] = el)}
          type="text"
          maxLength={1}
          value={otpValue[i] || ''}
          onChange={(e) => handleInputChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={i === 0 ? handlePaste : undefined}
          className="w-12 h-12 text-center text-lg font-semibold border-2 border-gray-300 focus:border-primary rounded-md"
        />
      );
    }
    return inputs;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Verify Your Email</DialogTitle>
          <DialogDescription className="text-center">
            We've sent a 4-digit verification code to your email
            <br />
            <span className="font-medium text-primary">{email}</span>
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-center gap-2">
              {renderOTPInputs()}
            </div>
            {errors.otp && (
              <p className="text-destructive text-xs text-center">{errors.otp.message}</p>
            )}
            
            <input
              type="hidden"
              {...register("otp")}
            />
          </div>

          <Button 
            type="submit" 
            variant="gold" 
            className="w-full h-12" 
            disabled={isSubmitting || otpValue.length !== 4}
          >
            {isSubmitting ? 'Verifying...' : 'Verify Email'}
          </Button>

          <div className="text-center">
            <Button
              type="button"
              variant="ghost"
              className="text-sm text-primary hover:text-primary/80"
              onClick={handleResendOTP}
              disabled={isResending || resendTimer > 0}
            >
              {isResending 
                ? 'Sending...' 
                : resendTimer > 0 
                  ? `Resend OTP in ${resendTimer}s` 
                  : "Didn't receive the code? Resend"
              }
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default OTPVerificationDialog;
