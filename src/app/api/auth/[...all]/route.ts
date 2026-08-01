import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// Mount the Better Auth handlers to GET and POST methods
export const { GET, POST } = toNextJsHandler(auth);
