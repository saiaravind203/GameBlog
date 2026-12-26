import "dotenv/config";
import express from "express";
import path from "node:path";
import { createApiApp } from "./app.js";

const app = createApiApp();
const port = process.env.PORT || 8000;

app.use(express.static("dist"));
app.use(express.static("public"));
app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.resolve("dist/index.html"), (error) => {
    if (error) next(error);
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
