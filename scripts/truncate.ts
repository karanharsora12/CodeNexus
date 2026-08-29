import postgres from "postgres";
import { config } from "dotenv";

config({ path: ".env" });

const sql = postgres(process.env.DATABASE_URL!);

async function truncate() {
  console.log("Truncating all tables in the public schema...");
  try {
    await sql.unsafe(`
      DO $$ DECLARE
          r RECORD;
      BEGIN
          FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
              EXECUTE 'TRUNCATE TABLE ' || quote_ident(r.tablename) || ' CASCADE';
          END LOOP;
      END $$;
    `);
    console.log("Database truncated successfully. All data has been cleared, but the schema remains.");
  } catch (error) {
    console.error("Error truncating database:", error);
  } finally {
    process.exit(0);
  }
}

truncate();
