// src/shared/services/reqUrl.service.ts

// Set the base URL for your mock backend API
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Generates the Sign Up URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/auth/signUp
 */
export const signupURL = () => `${API_BASE_URL}/auth/signUp`;

/**
 * Generates the Login URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/auth/login
 */
export const loginURL = () => `${API_BASE_URL}/auth/login`;

/**
 * Generates the Forgot Password URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/auth/forgot-password
 */
// export const forgotPasswordURL = () => `${API_BASE_URL}/auth/forgot-password`;

/**
 * Generates the Reset Password URL with a token.
 * Example: http://localhost:3000/api/auth/reset-password/sometoken123
 */
// export const resetPasswordURL = (token: string) => `${API_BASE_URL}/auth/reset-password/${token}`;

// --- Onboarding/Profile Endpoints (Simplified) ---

/**
 * Generates the Onboarding Submission URL (Non-Role-Based).
 * Endpoint: http://localhost:3000/api/profile/onboard
 */
// export const onboardingURL = () => `${API_BASE_URL}/profile/onboard`;