/**
 * My very first Express project with TypeScript
 * An Expense Tracker REST API
 *
 * @author Tegar Wijaya Kusuma
 * @date 20 November 2025
 */

const express = require("express");
const app = express();

const requestTime = function (req, res, next) {
  req.requestTime = Date.now();
  next();
};

app.use(requestTime);

app.get("/", (req, res) => {
  let responseText = "Hello, World!\n";
  responseText += `<small>Requested at: ${req.requestTime}</small>`;
  res.send(responseText);
});

app.listen(3000);
