import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { config } from "dotenv";

config({ path: ".env.local" });


import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is missing");
}

// Disable prefetch as it is not supported for "Transaction" pool mode in some serverless providers.
const client = postgres(connectionString, { prepare: false });

export const db = drizzle(client, { schema });
