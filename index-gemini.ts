/**
 * My very first Express project with TypeScript
 * An Expense Tracker REST API
 *
 * @author Tegar Wijaya Kusuma
 * @date 19 - 20 November 2025
 */

import express from "express";
import { db } from "./db-gemini.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hot Reload Working!" });
});

app.post("/expenses", async function (req, res) {
  await db.read();

  const newExpense = req.body;

  db.data.expenses.push(newExpense);
});

app.listen(PORT, function (err) {
  if (err) console.log(err);
  console.log(`Server listening on http://localhost:${PORT}`);
});
