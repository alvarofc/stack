import { createAuthClient } from "better-auth/react";
import { stripeClient } from "@better-auth/stripe/client";
export const { signIn, signUp, useSession } = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: "http://localhost:8000",
  plugins: [
    stripeClient({
      subscription: true,
    }),
  ],
});
