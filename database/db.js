import pg from "pg";

const { Pool } = pg;
let pool;

export function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL must be set to connect to Supabase Postgres.",
    );
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 2,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
  }

  return pool;
}

function toPostgresPlaceholders(sql) {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`);
}

export async function getDBConnection() {
  const database = getPool();

  return {
    async get(sql, params = []) {
      const result = await database.query(toPostgresPlaceholders(sql), params);
      return result.rows[0];
    },

    async all(sql, params = []) {
      const result = await database.query(toPostgresPlaceholders(sql), params);
      return result.rows;
    },

    async run(sql, params = []) {
      const result = await database.query(toPostgresPlaceholders(sql), params);
      return {
        lastID: result.rows[0]?.id ?? null,
        changes: result.rowCount,
      };
    },

    // Keep the existing controller interface. The shared pool is closed when
    // the process exits, not after each request.
    async close() {},
  };
}
