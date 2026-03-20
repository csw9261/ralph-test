import { fileURLToPath } from "url";
import { dirname, join } from "path";

import express from "express";

import authRouter from "./authRouter.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/auth", authRouter);
  app.use(express.static(join(__dirname, "../../frontend")));
  return app;
}
