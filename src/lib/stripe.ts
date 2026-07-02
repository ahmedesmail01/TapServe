/**
 * Stripe Payment Mock Utility
 * Simulates Stripe payment sheet initialization and transaction processing.
 */

export interface StripeInitPaymentParams {
  amount: number; // in cents
  customerId?: string;
  customerEphemeralKeySecret?: string;
  paymentIntentClientSecret?: string;
}

export const mockStripePayment = {
  /**
   * Simulates setting up a payment sheet.
   * Returns mock client secrets and a success indicator.
   */
  async initPaymentSheet(params: StripeInitPaymentParams): Promise<{ success: boolean; error?: string }> {
    return new Promise((resolve) => {
      // Simulate network request
      setTimeout(() => {
        if (params.amount <= 0) {
          resolve({ success: false, error: 'Invalid amount.' });
        } else {
          resolve({ success: true });
        }
      }, 800);
    });
  },

  /**
   * Simulates showing the payment sheet to the user and collecting credentials.
   * Resolves after 1.5s to simulate user typing card info and confirming.
   */
  async presentPaymentSheet(): Promise<{ success: boolean; error?: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Randomly simulate success or failure (95% success rate for test mode)
        const isSuccess = Math.random() < 0.95;
        if (isSuccess) {
          resolve({ success: true });
        } else {
          resolve({ success: false, error: 'Payment declined. Please try another card.' });
        }
      }, 1500);
    });
  }
};
