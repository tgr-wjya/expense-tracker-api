/**
 * My very first Express project with TypeScript
 * An Expense Tracker REST API
 * db.ts (Copilot)
 *
 * @author Tegar Wijaya Kusuma
 * @date 20 November 2025
 */

import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { Database } from "./types.js";

// Database path.
const file = "db.json";

// Initialize adapter and database
const adapter = new JSONFile<Database>(file);
const db = new Low<Database>(adapter, { expenses: [] });

export async function initDB() {
  await db.read();
  db.data ||= { expenses: [] };
  await db.write();
}

export default db;
