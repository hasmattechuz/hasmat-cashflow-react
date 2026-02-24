// Set the base URL for your backend API from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

/**
 * Generates the Sign Up URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/auth/signup
 */
export const signupURL = () => `${API_BASE_URL}/auth/signup`;

/**
 * Generates the Login URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/auth/login
 */
export const loginURL = () => `${API_BASE_URL}/auth/login`;

/**
 * Generates the Forgot Password URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/auth/forget-password
 */
export const forgotPasswordURL = () => `${API_BASE_URL}/auth/forget-password`;

/**
 * Generates the Reset Password URL with a token.
 * Example: http://localhost:3000/api/auth/reset-password/sometoken123
 */
export const resetPasswordURL = (token: string) =>
  `${API_BASE_URL}/auth/reset-password/${token}`;

/**
 * Generates the Onboarding Submission URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/profile/onboard
 */
export const onboardingURL = () => `${API_BASE_URL}/profile/onboard`;

/**
 * Generates the OTP Verification URL.
 * Endpoint: http://localhost:3000/api/auth/verify-otp
 */
export const verifyOTPURL = () => `${API_BASE_URL}/auth/verify-otp`;

/**
 * Generates the Resend OTP URL.
 * Endpoint: http://localhost:3000/api/auth/resend-otp
 */
export const resendOTPURL = () => `${API_BASE_URL}/auth/resend-otp`;

/**
 * Generates the Email Verification URL with a token.
 * Example: http://localhost:3000/api/auth/verify-email/sometoken123
 */
export const verifyEmailURL = (token: string) =>
  `${API_BASE_URL}/auth/verify-email/${token}`;