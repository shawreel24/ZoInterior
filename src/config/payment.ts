/**
 * Razorpay Payment Configuration for Site Visit & Consultation
 *
 * Replace `razorpayKeyId` with your live or test Razorpay Key ID
 * (e.g. "rzp_live_xxxxxxxxxxxxxx" or "rzp_test_xxxxxxxxxxxxxx").
 *
 * Fee Calculation:
 * - Base Consultation Fee: ₹3,000
 * - Razorpay Commission (2%): ₹60
 * - Total Payable: ₹3,060 (306000 paise)
 */

export const CONSULTATION_BASE_FEE_INR = 3000;
export const RAZORPAY_FEE_PERCENT = 0.02;
export const CONSULTATION_GATEWAY_FEE_INR = Math.round(
  CONSULTATION_BASE_FEE_INR * RAZORPAY_FEE_PERCENT
);
export const CONSULTATION_TOTAL_INR =
  CONSULTATION_BASE_FEE_INR + CONSULTATION_GATEWAY_FEE_INR;

export const PAYMENT_CONFIG = {
  /**
   * Razorpay Key ID (Test Mode).
   * Note: Never place your Razorpay Secret Key in client-side code.
   */
  razorpayKeyId: 'rzp_test_U91GOaxjCEBvPH',
  currency: 'INR',
};
