import postgres from "postgres";
import { config } from "dotenv";

config({ path: ".env.local" });


async function setup() {
  // Connect to the default 'postgres' database to issue the CREATE DATABASE command
  // We extract the base URL without the database name at the end
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  // Swap out "devnexus" at the end of the URL with "postgres" (the default database)
  const defaultDbUrl = url.replace(/\/devnexus$/, "/postgres");

  const sql = postgres(defaultDbUrl, { prepare: false });

  try {
    console.log("Checking if 'devnexus' database exists...");
    const result = await sql`SELECT 1 FROM pg_database WHERE datname = 'devnexus'`;
    
    if (result.length === 0) {
      console.log("Database 'devnexus' does not exist. Creating...");
      // Postgres requires CREATE DATABASE to be run outside of a transaction block
      // We can use sql.unsafe for raw queries that can't be parameterized
      await sql.unsafe('CREATE DATABASE devnexus');
      console.log("Database 'devnexus' created successfully!");
    } else {
      console.log("Database 'devnexus' already exists.");
    }
  } catch (err) {
    console.error("Error creating database:", err);
  } finally {
    await sql.end();
  }
}

setup();
