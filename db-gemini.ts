import { JSONFilePreset } from "lowdb/node";

// 1. Define the shape of our Database.
interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
}

interface Data {
  expenses: Expense[];
}

// 2. Initialize the DB with default data.
const defaultData: Data = { expenses: [] };

// 3. Create the DB instance.
// This creates a 'db.json' file automatically if it doesn't exist.
export const db = await JSONFilePreset<Data>("db.json", defaultData);
