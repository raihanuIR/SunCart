import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

// Beginner-friendly check: fallback to local database to prevent Next.js from crashing 
// on hot-reload before the user pastes their MongoDB Atlas URI.
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/suncart_fallback";

if (!process.env.MONGODB_URI) {
  console.warn("⚠️ MONGODB_URI is not defined in .env. Falling back to local MongoDB connection.");
}

const client = new MongoClient(uri);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "MOCK_CLIENT_ID",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "MOCK_CLIENT_SECRET",
    },
  },
});
