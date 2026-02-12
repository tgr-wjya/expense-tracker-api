/**
 * My very first Express project with TypeScript
 * An Expense Tracker REST API
 *
 * @author Tegar Wijaya Kusuma
 * @date 20 November 2025
 */

import express from "express";
import { initDB } from "./db-copilot.js";

const app = express();
const PORT = 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hot Reload Working From Index-Copilot!" });
});

app.post("/expenses", async function(req, res) {
  const newExpense = req.body;

})

async function startServer() {
  await initDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
