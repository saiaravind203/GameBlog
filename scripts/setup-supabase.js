import "dotenv/config";
import { readFile } from "node:fs/promises";
import { getPool } from "../database/db.js";

const schema = await readFile(
  new URL("../supabase/schema.sql", import.meta.url),
  "utf8",
);
const pool = getPool();

try {
  await pool.query(schema);
  console.log("Supabase schema is ready.");
} finally {
  await pool.end();
}
