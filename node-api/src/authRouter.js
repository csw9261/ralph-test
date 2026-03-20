import bcrypt from "bcryptjs";
import { Router } from "express";
import jwt from "jsonwebtoken";

import { createUser, findByEmail, findById } from "./users.js";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-key";

const router = Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required" });
  }
  if (findByEmail(email)) {
    return res.status(409).json({ error: "email already exists" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = createUser(email, passwordHash);
  return res.status(201).json({ id: user.id, email: user.email });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required" });
  }
  const user = findByEmail(email);
  if (!user) {
    return res.status(401).json({ error: "invalid credentials" });
  }
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "invalid credentials" });
  }
  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: "1h" });
  return res.status(200).json({ token });
});

router.get("/me", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "unauthorized" });
  }
  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = findById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: "unauthorized" });
    }
    return res.status(200).json({ id: user.id, email: user.email });
  } catch {
    return res.status(401).json({ error: "unauthorized" });
  }
});

export default router;
