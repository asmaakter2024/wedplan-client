import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.DB_URI as string);
export const db = client.db("wedplan-system");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  /**
   * Reconnect before every auth request.
   *
   * The driver connects lazily: if that first attempt fails (cold start,
   * Atlas IP allowlist, network blip, server-selection timeout) it closes the
   * topology but leaves `client.topology` set, and the driver only reconnects
   * when it is null — so every later request in the same serverless instance
   * would fail with MongoTopologyClosedError / MongoServerSelectionError.
   * `client.connect()` builds a fresh topology when the old one is closed and
   * is a cheap no-op when the connection is already healthy.
   */
  hooks: {
    before: async () => {
      await client.connect();
    },
  },

  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        input: false,
        defaultValue: "customer",
      },
      businessName: {
        type: "string",
        input: false,
        defaultValue: "",
      },
      registrationRolePending: {
        type: "boolean",
        input: false,
        defaultValue: true,
      },
      subscriptionPlan: {
        type: ["free", "premium"],
        input: false,
        defaultValue: "free",
      },
      subscriptionExpiresAt: {
        type: "string",
        input: false,
        defaultValue: "",
      },
      subscriptionCancelAtPeriodEnd: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
      isBlocked: {
        type: "boolean",
        input: false,
        defaultValue: false,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders:
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {},
}); 
