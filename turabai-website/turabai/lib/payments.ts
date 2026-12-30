/**
 * Payment integration boundary. Nothing here takes money.
 * A provider becomes active only after its adapter is written from the provider's current
 * merchant documentation, tested in sandbox, and `implemented` is set to true.
 */
export type Checkout = { orderId: string; amountMinor: number; currency: string; returnUrl: string };
export type Provider = { id: "jazzcash" | "easypaisa" | "stripe"; env: string[]; implemented: boolean; createCheckout?: (c: Checkout) => Promise<{ redirectUrl: string }> };
export const providers: Provider[] = [
  { id: "jazzcash", env: ["JAZZCASH_MERCHANT_ID", "JAZZCASH_PASSWORD", "JAZZCASH_INTEGRITY_SALT"], implemented: false },
  { id: "easypaisa", env: ["EASYPAISA_STORE_ID", "EASYPAISA_HASH_KEY"], implemented: false },
  { id: "stripe", env: ["STRIPE_SECRET_KEY"], implemented: false }, // only where Stripe supports your registered business country
];
export const isActive = (p: Provider) => p.implemented && p.env.every((k) => !!process.env[k]);
