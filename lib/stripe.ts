import Stripe from "stripe";  //125.2k (gzipped: 34.5k)

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
