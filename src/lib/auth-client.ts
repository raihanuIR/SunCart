import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // Points to our application url for authentication calls
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});
