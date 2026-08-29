import postgres from "postgres";
import { config } from "dotenv";
config({ path: ".env" });

const sql = postgres(process.env.DATABASE_URL!);

async function wipe() {
  await sql.unsafe("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  console.log("Wiped database.");
  process.exit(0);
}

wipe();
