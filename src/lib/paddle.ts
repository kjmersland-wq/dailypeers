/** Domain-review pass: no checkout keys, charges or active subscriptions. */
export const paddleCheckoutReady = false;
export const paddlePortalUrl: string | null = null;
export const paddleOrderSentence = "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.";
export const canProceed = (accepted: boolean, busy = false) => accepted && !busy;
export const mayRequestFirstPaymentRefund = (firstPayment: number, request: number) => request >= firstPayment && request <= firstPayment + 14 * 24 * 60 * 60 * 1000;
export const refundEndsAccess = (refunded: boolean) => refunded;
