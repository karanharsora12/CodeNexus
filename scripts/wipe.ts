import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL!);

async function wipe() {
  await sql.unsafe('DROP SCHEMA public CASCADE; CREATE SCHEMA public;');
  console.log('Wiped database.');
  process.exit(0);
}

wipe();
